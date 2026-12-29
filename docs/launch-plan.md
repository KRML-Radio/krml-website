# Launch plan: moving krml.com from WordPress to GitHub Pages

Status: **plan only for DNS and Pages; nothing in sections 1.1–4 has been done** (content work
in sections 1.3 and 5 is in the repo). Every step that changes a GitHub setting,
creates an account or touches DNS needs a go-ahead first. Written 2026-12-18.

## 1. Before the switch

### 1.1 GitHub Pages for this repo
1. Merge the launch work into `main` through a pull request. Since 2026-12-21 branch protection
   needs all four CI checks to pass and the branch to be up to date, but no approving review; with
   auto-merge on, a pull request merges by itself once the checks pass.
2. Repo **Settings → Pages**: *Build and deployment* → Source **Deploy from a branch**, branch
   `main`, folder `/ (root)`. No build step: the files are served as they are.
3. The site then appears at `https://krml-radio.github.io/krml-website/`. Because every page uses
   root paths (`/data.js`, `/img/…`), that project URL will look broken; it is only a smoke test.
   The real check is the preview host (section 2) or krml.com itself after the switch.
4. Do **not** enter the custom domain yet (step 4.3); doing it early makes GitHub expect DNS that
   isn't there.

### 1.2 Verify krml.com for the KRML-Radio organization
Verifying the domain stops anyone else from pointing a GitHub Pages site at krml.com or its
subdomains. Source: GitHub Docs, *Verifying your custom domain for GitHub Pages*
(https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

1. GitHub → KRML-Radio organization **Settings → Pages → Add a domain** → `krml.com`.
2. GitHub shows a TXT record: host `_github-pages-challenge-KRML-Radio`, value a one-time code.
3. Namecheap → Domain List → krml.com → **Advanced DNS** → Add New Record → **TXT Record**,
   Host `_github-pages-challenge-KRML-Radio` (Namecheap adds `.krml.com` itself), Value = the code,
   TTL Automatic.
4. Check it is live: `dig _github-pages-challenge-KRML-Radio.krml.com +short TXT`
5. Back on GitHub, **Verify**. Leave the TXT record in place afterwards.

This record doesn't affect the live WordPress site or email, so it can be done any time.

### 1.3 Just before the switch (same day)
WordPress keeps publishing until the switch, so bring the latest posts and pages over last:
1. Run the import again, then check it:
   ```
   python3 scripts/import_wordpress.py
   python3 -m http.server 8000 &   # in another terminal
   python3 scripts/verify_wordpress_import.py --serve http://127.0.0.1:8000
   ```
   It adds new posts, updates changed ones and reports posts deleted on WordPress (they stay here).
   If it lists "Dashes to review", add a fix for each one to `scripts/wordpress/dash-fixes.json`
   (read the sentence: comma, period, parentheses or a colon in a title), run the import again, and
   check with `python3 .github/scripts/check_dashes.py`.
2. Compare the FCC page with the live one, then do the same for the accessibility statement:
   ```
   python3 scripts/compare_wordpress_page.py https://krml.com/fcc-applications/ fcc-applications/index.html
   python3 scripts/compare_wordpress_page.py https://krml.com/accessibility-statement/ accessibility-statement/index.html
   ```
   Any difference in the FCC notice must be copied over exactly before switching. The accessibility
   statement has one expected difference: the contact email is eng@krml.com here and jasmine@krml.com on
   WordPress. The script reports it and exits 1; anything else it lists must be copied over.
3. Finish the list in 1.4, and compare the show times in `data.js` with https://krml.com/krml-calendar/ once more.
4. Open a pull request with the result and let it merge.
5. After the switch WordPress no longer answers at krml.com. If it stays reachable elsewhere, the
   import takes `--wp-url <its new address>`.

### 1.4 Confirm with the station before launch
Not changed on the site yet. Correct or remove whatever turns out not to be true.
- [ ] **Partners:** Post Ranch Inn and Carmel Valley Ranch aren't on krml.com's partners page. Are they partners?
      Also their perks, the 15% Sunset Center discount and the "KRML Partner" labels on Events.
- [ ] **Membership:** "About half our members are former Monterey Bay residents", the member playlists and the
      yearly gathering.
- [ ] **How Sessions work:** "since 2022", "one or two a month" and members seeing them 48 hours early.
- [ ] **Shop:** "Organic cotton, heavy ceramic, hand-finished", "Ships from Monterey Bay", "We don't restock", "DJ designed",
      and members getting drops 48 hours early with a discount on limited editions. Hidden by `shopClaims` in
      `KRML_CONFIRMED`.
- [x] **Homepage hero photo** (`img/hero-mcway-falls.jpg`): McWay Falls, Big Sur, California, by Piotr Musiol,
      https://unsplash.com/photos/PWDAU3wIUco. Unsplash License (https://unsplash.com/license): free for commercial use, no
      credit required.
- [ ] **Homepage hero contrast:** these parts still fail WCAG AA over the photo, which the owner chose to show without shade
      (measured 2026-12-27). Lowest contrast at the brightest spot behind each part, and how much of that area is too
      bright. Small text needs 4.5, large text and controls 3. The automated accessibility check can't measure text
      over the photo, so it passes and won't warn about these. Everything inside the see-through boxes passes.

      | Part | 1920 | 1440 | 1024 | 768 | 390 |
      |---|---|---|---|---|---|
      | "Listen Live" label | ok | ok | ok | ok | 1.96 (2%) |
      | Headline | 1.10 (3%) | 1.10 (2%) | 1.09 (3%) | 1.36 (3%) | 1.42 (<1%) |
      | "On Air Now" label | 2.52 (2%) | 2.34 (7%) | 1.83 (6%) | 3.84 (<1%) | 3.93 (<1%) |
      | Play button edge | 1.19 (3%) | 1.00 (12%) | 1.12 (4%) | 1.04 (14%) | 1.15 (2%) |
      | Sound bars | 2.86 (<1%) | ok | 2.94 (<1%) | 1.31 (3%) | 1.13 (16%) |

- [ ] **Homepage shop card contrast:** the text over the Bixby Creek Bridge photo, which the owner also chose to show without
      shade (measured 2026-12-27, same way as the hero). The headline needs 3, the smaller line 4.5. The misses are small bright
      spots between the bridge's arches. The automated accessibility check can't measure this text either.

      | Text | 1920 | 1440 | 1024 | 768 | 390 |
      |---|---|---|---|---|---|
      | Headline | 2.33 (<1%) | 2.33 (<1%) | 2.92 (<1%) | 2.84 (<1%) | ok |
      | "Tees, hoodies, mugs..." | ok | ok | ok | 2.95 (<1%) | 4.04 (<1%) |

      Between these sizes the smaller line drops to 2.52 (2%) at 1023px. At 320px the headline is 2.95 and the smaller line 3.62
      (both <1%).

- [ ] **krml@krml.com:** The station chose this inbox for the contact form (/contact/) on 2026-12-29. Who reads it, and how often?
      Until someone does, messages from that form may go unanswered.
- [ ] **Smaller promises:** hotel page "updated daily", submissions read "within 24 hours", partner replies "within
      2 business days".
- [ ] **"Innovation on the Edge":** planned as coming soon, but not on krml.com. Hidden by `innovationOnTheEdge` in
      `KRML_CONFIRMED`.
- [ ] **Mobile app:** krml.com mentions "our new App". Is it out, and where do people get it? Hidden by
      `otherWaysToListen` in `KRML_CONFIRMED` (top of `data.js`).
- [ ] **Alexa / Sonos:** krml.com mentions Alexa, Google and Siri, but not Sonos or TuneIn. What should people say or
      open? Hidden by the same switch.
- [ ] **The five Sessions** (Sara Watkins, Del McCoury Band, Del McCoury solo, The Bird and The Bee, Monterey
      Symphony): did they happen, and where are the videos? None has one. Hidden by `sessions` in `KRML_CONFIRMED`.
- [ ] **Artists** (Sara Watkins, Del McCoury Band, The Bird and The Bee, Monterey Symphony): are these the artists KRML
      wants to feature, and are the short texts right? Hidden by `artists` in `KRML_CONFIRMED`.
- [ ] **Member quotes:** two of the six mention a session or show that isn't confirmed. Can they stay as they are? All six
      are hidden on /membership/ until then.

### 1.5 Test on real phones
- [ ] **Player on a real iPhone and an Android phone**, with the live station, before launch: play, pause, song title, music
      continuing between pages, and two minutes with the screen locked.
- [ ] **A web address that opens on a phone** (needed for the test above). Find out who owns the `krml-website` Vercel project,
      then either reconnect it to `KRML-Radio/krml-website` (`main`) or take the old May 2026 version down. Check that the
      plan allows business use first.

## 2. Preview host for pull requests (optional, recommended)
GitHub Pages only serves `main`. To look at a pull request before merging, connect a preview
host to the repo. The site has no build step, so either host just serves the files.

| | Cloudflare Pages | Netlify |
|---|---|---|
| Free plan | Unlimited sites, requests and bandwidth; build limit per month (irrelevant with no build) | Free plan with monthly usage allowance (bandwidth/credits); paid beyond it |
| PR previews | Yes, a URL per branch/PR, posted on the PR | Yes, "Deploy Previews", posted on the PR |
| Setup | Install the Cloudflare GitHub app on KRML-Radio, pick this repo, build command empty, output `/` | Install the Netlify GitHub app, pick this repo, build command empty, publish `/` |
| Extras | Fast global CDN; could also host production later | Form handling, split testing (not needed) |
| Watch out | Preview URLs are public unless Cloudflare Access is added | Public preview URLs by default; usage over the free allowance pauses sites |

**Recommendation: Cloudflare Pages.** No bandwidth ceiling on the free plan, and nothing the site
needs is missing. Check both pricing pages on the day, as plans change. KRML creates the
account; installing the host's GitHub app on the organization is a GitHub setting (ask first).
Previews only; production stays on GitHub Pages.

## 3. DNS today (looked up 2026-12-18, Namecheap BasicDNS: dns1/dns2.registrar-servers.com)

| Record | Host | Value | At the switch |
|---|---|---|---|
| A | @ | 63.250.43.146 | **replace** |
| A | @ | 63.250.43.147 | **replace** |
| CNAME | www | krml.com. | **replace** |
| MX | @ | 1 aspmx.l.google.com, 5 alt1.aspmx.l.google.com, 5 alt2.aspmx.l.google.com, 10 aspmx2.googlemail.com, 10 aspmx3.googlemail.com | **leave unchanged** |
| TXT | @ | `v=spf1 include:spf.easywp.com ~all` | **leave unchanged** |
| TXT | @ | `brevo-code:919ac5f912609bcc5cde4996a5d02fee` | **leave unchanged** |
| TXT | _dmarc | `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` | **leave unchanged** |

Only the A records and the www CNAME change. Email (Google Workspace MX), SPF, DMARC and the Brevo
verification are untouched, so mail keeps working throughout.

Side note, not part of this switch: the SPF record allows EasyWP but not Google
(`include:_spf.google.com`) even though mail is on Google Workspace. Review separately with
whoever runs email, and note EasyWP mail sending stops mattering once WordPress is retired.

## 4. The switch

Values from GitHub Docs, *Managing a custom domain for your GitHub Pages site*
(https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site):

**Apex `krml.com`: four A records**
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```
**Apex `krml.com`: four AAAA records (IPv6, add together with the A records)**
```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```
**`www`: CNAME → `krml-radio.github.io`** (the organization's default domain, without the repo name).
Don't add wildcard records (`*.krml.com`); GitHub warns they allow domain takeovers.

### 4.1 Timing
- Pick a quiet time: a weekday morning, not during a live event push or a Bay Notes send.
- **24 hours before:** in Namecheap, set the TTL of the two A records and the www CNAME to the
  lowest value offered (1 min / 5 min) so the change and any rollback spread quickly.
- Keep the WordPress hosting (EasyWP) paid and running for at least 30 days after the switch.

### 4.2 DNS changes in Namecheap (Advanced DNS)
1. Delete the A records `@ → 63.250.43.146` and `@ → 63.250.43.147`.
2. Add four A records, Host `@`, values above.
3. Add four AAAA records, Host `@`, values above.
4. Edit CNAME `www` → `krml-radio.github.io.`
5. Don't touch MX, TXT or _dmarc records. Namecheap sometimes adds a "URL Redirect" or parking
   record for `@`. Remove it if it appears (GitHub: remove default records first).

### 4.3 GitHub
1. Repo **Settings → Pages → Custom domain**: `krml.com` → Save. GitHub runs a DNS check.
2. Once the certificate is issued, tick **Enforce HTTPS**. This can take a while after DNS
   propagates; GitHub notes DNS changes can take up to 24 hours.
3. `www.krml.com` then redirects to `krml.com` automatically.

### 4.4 Propagation and verification
```
dig krml.com +short A          # the four 185.199.x.153 addresses
dig krml.com +short AAAA       # the four 2606:50c0:… addresses
dig www.krml.com +short        # krml-radio.github.io. then the same IPs
dig krml.com +short MX         # unchanged Google MX records
curl -sI https://krml.com/ | head -5           # served by GitHub ("server: GitHub.com")
curl -sI https://krml.com/live-radio/          # 200, redirect page to /#listen
```
Then by hand, on a phone and a laptop:
- Homepage, /go/ (events load or show "coming soon"), /listen/, /membership/ Join → Fourthwall,
  /newsletter/ (Kit form appears), /grand-opener/, /privacy/, /fcc-applications/,
  /accessibility-statement/, /blog/, two old post addresses, an unknown URL (404 page).
- Press play on a phone and a computer: sound starts, LIVE and a song name appear, and stop is silent at
  once. Do it on the homepage, /listen/ and a blog post, on an iPhone (Safari) and an Android phone too.
- Keep it playing: press play, open five pages (Shows & Schedule and a blog post too), go back and forward, pause on
  a later page, play again and refresh. Then lock the phone for a minute. Must be done on a real iPhone.
  (Playing through five pages, the screen lock and switching apps passed on an iPhone on 2026-12-23. Repeat on krml.com.)
- Two tabs: play in one, open another, and pause, play and change the volume from it. Close the tab with the sound: the
  other goes on, or shows "Tap to keep listening". Do it in Safari on a Mac and an iPhone too.
- Two forms, marked TEST: the news tip arrives at craig@krml.com and the one on /contact/ at krml@krml.com.
- Old links: /live-radio/, /shows/, /our-team/, /discover/#djs, /krml-calendar/, /privacy-policy/, /culture/carmel/archives,
  /stay/post-ranch and /category/community-newsletters/paws-on-the-bay/ all land on the right page.
- Send a test email to a krml.com address to confirm mail still arrives.
- Umami: visit a few pages without an ad blocker, press a Join button, and check that the visits and a
  `join_click` show up in the Umami dashboard. It counts only on krml.com and www.krml.com, so it shows
  nothing before the switch.
- Google Search Console: submit `https://krml.com/sitemap.xml`.

### 4.5 Rollback
If something is wrong and can't be fixed quickly:
1. Namecheap: delete the four A and four AAAA records, re-add `@ → 63.250.43.146` and
   `@ → 63.250.43.147`, set CNAME `www → krml.com.`
2. GitHub Pages: remove the custom domain (keeps GitHub from claiming it while DNS points away).
3. With the short TTL, most visitors are back on WordPress within minutes to an hour.
   Email was never touched, so there is nothing to roll back for mail.

## 5. Old WordPress URLs

Redirect pages (meta refresh + canonical + noindex) exist in this repo for:

| Old URL | New page |
|---|---|
| /live-radio/ | /#listen |
| /privacy-policy/ | /privacy/ |
| /shows/ | /listen/ |
| /our-team/ | /listen/#djs |
| /discover/ (this site, before 2026-12-27) | /listen/, keeping #djs |
| /krml-calendar/ | /go/ |
| /archives/, /archive/ | /culture/ |
| /author/craigvachon/, /author/scotmckay/ | /blog/ |

`/`, `/partners/` and `/contact/` exist at the same path on the new site. /contact/ has its own form (decision 0008).

Generated by `scripts/import_wordpress.py` (see 1.3):

| Old URL | New page |
|---|---|
| /<post-slug>/ (all 48 posts) | the same address, as a static page |
| /category/community-newsletters/<category>/ (14) | /blog/?category=<category> |
| /category/community-newsletters/, /category/uncategorized/ | /blog/ (Uncategorized posts are listed under their other category, or unfiltered) |

Copied from WordPress (wording kept exactly):
- /fcc-applications/ (FCC public notice)
- /accessibility-statement/ (the contact email is eng@krml.com, not the WordPress one)

**Still no match on the new site (show the 404 page):**
- /rooms-suites/, /gallery/, /history/, /overflow/, /test-2/, /accessibility-statement-1/ and the
  Elementor template /elementor-hf/before-footer/: leftovers; letting them 404 is fine.
