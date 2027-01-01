#!/usr/bin/env python3
"""Nightly copies of the event pictures, next to the events backup.

Reads the events CSV that backup_events.py just checked, and for every upcoming
Published or Cancelled event with "Image rights OK" ticked saves a small WebP copy
of its "Image link" in DIR/event-images/, plus DIR/event-images.json, which matches
each link in the sheet to its copy. data.js shows the copy. A picture with a plain or
see-through border (a logo, mostly) also gets its border color in that list.

A picture already copied is not downloaded again. Copies no such event uses any more
are deleted. A picture that can't be copied is skipped and listed in the summary; it
never fails the run.

Links are untrusted: https only, public addresses only (checked on every redirect, and
the connection goes to the address that was checked), with limits on time, file size
and pixels, and only real JPG, PNG or WebP files. Copies carry no hidden data.

Needs Pillow (version pinned in the workflow).
Usage: event_pictures.py EVENTS.csv DIR [SUMMARY.md]
"""
import csv
import hashlib
import http.client
import io
import ipaddress
import json
import os
import re
import signal
import socket
import ssl
import sys
import time
import warnings
from datetime import datetime, timedelta
from urllib.parse import parse_qs, urljoin, urlsplit
from zoneinfo import ZoneInfo

from PIL import Image, ImageCms, ImageOps

from backup_events import parse_date

PACIFIC = ZoneInfo("America/Los_Angeles")
MAX_WIDTH = 1200
MAX_HEIGHT = 2400                  # very tall pictures only
TARGET_BYTES = 200 * 1024
MAX_BYTES = 15 * 1024 * 1024
MAX_PIXELS = 60_000_000            # a 50-megapixel phone photo fits
MAX_REDIRECTS = 5
PICTURE_SECONDS = 45               # one picture, download and resize together
TOTAL_SECONDS = 8 * 60             # all pictures; the rest wait for the next night
DRIVE_HOSTS = {"drive.google.com", "docs.google.com", "drive.usercontent.google.com"}
COPY_NAME = re.compile(r"[0-9a-f]{24}\.webp")


class Skip(Exception):
    """This picture can't be copied. The message is the reason shown to staff."""


class OutOfTime(BaseException):
    """Raised by the timer. Not an Exception, so nothing on the way swallows it."""


# ---------- Links ----------

def picture_address(link):
    """The address of the picture itself. Same rules as eventPictureAddress() in data.js."""
    link = link.strip()
    if not re.fullmatch(r"https://[^\s\"'<>]+", link, re.I):
        raise Skip("the link doesn't start with https://")
    try:
        url = urlsplit(link)
        host = (url.hostname or "").lower()
    except ValueError:
        raise Skip("the link isn't a web address")
    if host not in DRIVE_HOSTS:
        return link
    query = parse_qs(url.query)
    found = re.search(r"/file/(?:u/\d+/)?d/([\w-]{10,})", url.path, re.A)
    drive_id = found[1] if found else None
    if not drive_id and re.search(r"/(open|uc|thumbnail|download)$", url.path):
        drive_id = query.get("id", [""])[0]
    if not drive_id or not re.fullmatch(r"[\w-]{10,}", drive_id, re.A):
        raise Skip("the Google Drive link isn't for one file")
    key = query.get("resourcekey", [""])[0]
    return (f"https://drive.google.com/thumbnail?id={drive_id}&sz=w{MAX_WIDTH}"
            + (f"&resourcekey={key}" if re.fullmatch(r"[\w-]+", key, re.A) else ""))


def is_public(address):
    ip = ipaddress.ip_address(address)
    if ip.version == 6:
        # Ordinary internet addresses only, and none that can hold an IPv4 address inside
        return (ip in ipaddress.ip_network("2000::/3") and ip.is_global
                and ip.sixtofour is None and ip.teredo is None)
    return ip.is_global and not ip.is_multicast


def find_address(host):
    """The public address to connect to. Refuses a name with any private or local address."""
    try:
        found = [info[4][0] for info in socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)]
    except (OSError, UnicodeError):
        raise Skip("the website in the link can't be found")
    if not found or not all(is_public(a) for a in found):
        raise Skip("the link leads to a private or local address")
    return sorted(found, key=lambda a: ":" in a)[0]  # IPv4 first: the runners have no IPv6


class CheckedConnection(http.client.HTTPSConnection):
    """Connects to the address that was checked, so the name can't change in between."""

    def connect(self):
        sock = socket.create_connection((find_address(self.host), 443), self.timeout)
        self.sock = self._context.wrap_socket(sock, server_hostname=self.host)


def download(address):
    for _ in range(MAX_REDIRECTS + 1):
        try:
            url = urlsplit(address)
            port = url.port
        except ValueError:
            raise Skip("the link isn't a web address")
        if url.scheme != "https" or not url.hostname:
            raise Skip("the link leads to a page without https")
        if port not in (None, 443) or url.username is not None:
            raise Skip("the link has a port or a sign-in in it")
        if url.hostname == "accounts.google.com":
            raise Skip('the Google Drive file is private. Share it with "Anyone with the link"')
        path = re.sub(r"[^!-~]", lambda m: "".join(f"%{b:02X}" for b in m[0].encode()), url.path or "/")
        query = re.sub(r"[^!-~]", lambda m: "".join(f"%{b:02X}" for b in m[0].encode()), url.query)
        conn = CheckedConnection(url.hostname, 443, timeout=15, context=ssl.create_default_context())
        try:
            conn.request("GET", path + ("?" + query if query else ""),
                         headers={"User-Agent": "krml-events-backup", "Accept": "image/webp,image/png,image/jpeg",
                                  "Accept-Encoding": "identity"})
            res = conn.getresponse()
            if res.status in (301, 302, 303, 307, 308):
                address = urljoin(address, res.getheader("Location") or "")
                continue
            if res.status != 200:
                raise Skip(f"the link doesn't work (error {res.status})")
            if (res.getheader("Content-Length") or "0").isdigit() and int(res.getheader("Content-Length") or 0) > MAX_BYTES:
                raise Skip("the file is over 15 MB")
            data = res.read(MAX_BYTES + 1)
            if len(data) > MAX_BYTES:
                raise Skip("the file is over 15 MB")
            return data
        except (OSError, http.client.HTTPException, UnicodeError, ValueError):
            raise Skip("the picture couldn't be downloaded")
        finally:
            conn.close()
    raise Skip("the link forwards too many times")


# ---------- Pictures ----------

def small_copy(data):
    """Upright WebP, at most 1200px wide, with no hidden data."""
    if not (data[:3] == b"\xff\xd8\xff" or data[:8] == b"\x89PNG\r\n\x1a\n"
            or (data[:4] == b"RIFF" and data[8:12] == b"WEBP")):
        raise Skip("the file isn't a JPG, PNG or WebP picture")
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            image = Image.open(io.BytesIO(data), formats=["JPEG", "PNG", "WEBP"])
            if image.width * image.height > MAX_PIXELS:
                raise Skip("the picture has too many pixels (over 60 megapixels)")
            image.load()
            profile = image.info.get("icc_profile")
            image = ImageOps.exif_transpose(image)  # phone photos lie on their side with a note to turn them
            see_through = image.mode in ("RGBA", "LA", "PA") or "transparency" in image.info
            mode = "RGBA" if see_through else "RGB"
            if profile and image.mode in ("RGB", "RGBA", "CMYK"):
                try:  # the color profile is removed too, so turn the colors into ordinary web colors first
                    image = ImageCms.profileToProfile(image, io.BytesIO(profile), ImageCms.createProfile("sRGB"),
                                                      outputMode=mode)
                except (ImageCms.PyCMSError, OSError, ValueError):
                    pass
            image = image.convert(mode)
            image.thumbnail((MAX_WIDTH, MAX_HEIGHT), Image.Resampling.LANCZOS)  # never enlarges
            clean = Image.new(mode, image.size)  # only the pixels: no location, camera or other data
            clean.paste(image)
            best = None
            for width, quality in ((1200, 82), (1200, 72), (1200, 60), (1000, 60), (800, 55)):
                if clean.width > width:
                    clean = clean.resize((width, max(1, round(clean.height * width / clean.width))),
                                         Image.Resampling.LANCZOS)
                out = io.BytesIO()
                clean.save(out, "WEBP", quality=quality, method=6)
                best = out.getvalue()
                if len(best) <= TARGET_BYTES:
                    break
            return best
    except Image.DecompressionBombError:
        raise Skip("the picture has too many pixels (over 60 megapixels)")
    except (OSError, ValueError, SyntaxError, EOFError, TypeError, KeyError, IndexError, OverflowError,
            MemoryError):
        raise Skip("the file is damaged or isn't a real picture")


def border_color(image):
    """"#rrggbb" when the picture has a see-through or single-color border, otherwise None.

    Looks at a thin strip along each side. Most of every strip must be plain, not all of it, because
    the text of a logo often touches an edge. Behind a see-through border: white, or charcoal when the
    logo itself is light."""
    image = image.convert("RGBA")
    w, h = image.size
    strip = max(1, round(min(w, h) * 0.01))
    sides = [list(image.crop(box).getdata()) for box in
             ((0, 0, w, strip), (0, h - strip, w, h), (0, 0, strip, h), (w - strip, 0, w, h))]

    def plain(test):
        shares = [sum(map(test, side)) / len(side) for side in sides]
        return min(shares) >= 0.5 and sum(shares) / 4 >= 0.8

    if plain(lambda p: p[3] < 32):
        small = image.copy()
        small.thumbnail((200, 200))
        solid = [(r * 299 + g * 587 + b * 114) / 1000 for r, g, b, a in small.getdata() if a > 200]
        return "#1f1f1f" if solid and sum(solid) / len(solid) > 170 else "#ffffff"
    pixels = [p for side in sides for p in side]
    color = tuple(sorted(p[i] for p in pixels)[len(pixels) // 2] for i in range(3))
    if plain(lambda p: p[3] > 223 and max(abs(p[i] - color[i]) for i in range(3)) <= 10):
        return "#%02x%02x%02x" % color
    return None


# ---------- Events ----------

def parse_time(value):
    """Same formats as parseSheetTime() in data.js. Returns (hour, minute) or None."""
    s = re.sub(r"\s+", " ", value.strip().lower().replace(".", ""))
    if s in ("noon", "midnight"):
        return (12 if s == "noon" else 0, 0)
    m = re.fullmatch(r"(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(am|pm|a|p)?", s)
    if not m or not (m[2] or m[3]):
        return None
    h, mi = int(m[1]), int(m[2] or 0)
    if m[3]:
        if not 1 <= h <= 12:
            return None
        h = h % 12 + (12 if m[3][0] == "p" else 0)
    return (h, mi) if h <= 23 and mi <= 59 else None


def is_over(day, start, end, now):
    """Same rule as getEventCutoff() in data.js: the end, or the start, or the end of an all-day event's day."""
    at = lambda d, t: datetime(d.year, d.month, d.day, *t, tzinfo=PACIFIC)
    if not start:
        return now > at(day + timedelta(days=1), (0, 0))
    if not end:
        return now > at(day, start)
    return now > at(day if end > start else day + timedelta(days=1), end)


def wanted_pictures(text, now):
    """{link in the sheet: event name} for every event that should have a picture."""
    rows = [r for r in csv.reader(io.StringIO(text)) if any(c.strip() for c in r)]
    head = [re.sub(r"\s*\(.*\)\s*$", "", h.strip().lower()) for h in rows[0]] if rows else []
    wanted = {}
    for row in rows[1:]:
        rec = dict(zip(head, (c.strip() for c in row)))
        day = parse_date(rec.get("start date", ""))
        link = rec.get("image link", "")
        if (link and day and rec.get("image rights ok", "").upper() == "TRUE"
                and rec.get("status", "").lower() in ("published", "cancelled", "canceled")
                and not is_over(day, parse_time(rec.get("start time", "")), parse_time(rec.get("end time", "")), now)):
            wanted.setdefault(link, rec.get("title", ""))
    return wanted


def read_list(path):
    try:
        with open(path, encoding="utf-8") as f:
            images = json.load(f)["images"]
        return {k: v for k, v in images.items() if isinstance(v, str) and COPY_NAME.fullmatch(v)}
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return {}


def write_file(path, data):
    with open(path + ".new", "wb") as f:
        f.write(data)
    os.replace(path + ".new", path)


def update(text, folder, now):
    """Brings the copies and the list up to date. Returns (made, kept, deleted, skipped)."""
    pictures, list_path = os.path.join(folder, "event-images"), os.path.join(folder, "event-images.json")
    os.makedirs(pictures, exist_ok=True)
    before, images, made, skipped = read_list(list_path), {}, [], []
    started = time.monotonic()

    def out_of_time(*_):
        raise OutOfTime

    signal.signal(signal.SIGALRM, out_of_time)
    for link, title in wanted_pictures(text, now).items():
        name = before.get(link)
        if name and os.path.isfile(os.path.join(pictures, name)):
            images[link] = name
            continue
        try:
            if time.monotonic() - started > TOTAL_SECONDS:
                raise Skip("no time left tonight, it will be tried again tomorrow")
            signal.alarm(PICTURE_SECONDS)
            try:
                copy = small_copy(download(picture_address(link)))
            finally:
                signal.alarm(0)
            name = hashlib.sha256(link.encode()).hexdigest()[:24] + ".webp"
            write_file(os.path.join(pictures, name), copy)
            images[link] = name
            made.append((title, len(copy)))
        except Skip as why:
            skipped.append((title, str(why)))
        except OutOfTime:
            skipped.append((title, "the website took too long"))
        except Exception as exc:  # one bad picture never stops the others
            skipped.append((title, f"something went wrong ({type(exc).__name__})"))

    borders = {}
    for link, name in images.items():
        try:
            with Image.open(os.path.join(pictures, name), formats=["WEBP"]) as copy:
                color = border_color(copy)
        except Exception:  # without it the picture is shown like any other
            color = None
        if color:
            borders[link] = color

    write_file(list_path, (json.dumps({"images": images, "borders": borders}, indent=2, sort_keys=True, ensure_ascii=False) + "\n").encode())
    deleted = 0
    for name in os.listdir(pictures):
        if name not in images.values():
            os.remove(os.path.join(pictures, name))
            deleted += 1
    return made, len(images) - len(made), deleted, skipped


def main():
    with open(sys.argv[1], encoding="utf-8", newline="") as f:
        text = f.read()
    made, kept, deleted, skipped = update(text, sys.argv[2], datetime.now(PACIFIC))
    plain = lambda s: re.sub(r"([\\`*_{}\[\]<>()#|!@&~])", r"\\\1", re.sub(r"\s+", " ", s))  # sheet text, not markup
    lines = ["## Event pictures", "",
             f"New copies: {len(made)}. Already saved: {kept}. Deleted: {deleted}. Skipped: {len(skipped)}.", ""]
    lines += [f"- Copied: {plain(title)} ({round(size / 1024)} KB)" for title, size in made]
    lines += [f"- **Skipped:** {plain(title)}: {why}" for title, why in skipped]
    print("\n".join(lines))
    if len(sys.argv) > 3:
        with open(sys.argv[3], "a", encoding="utf-8") as f:
            f.write("\n".join(lines) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
