# Launch plan: moving krml.com from WordPress to GitHub Pages

Status: **plan only for DNS and Pages; nothing in sections 1.1–4 has been done** (content work
in sections 1.3 and 5, and the `_headers` file for section 2, are in the repo). Every step that changes a GitHub setting,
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
- [ ] **Homepage hero contrast:** all hero text passes WCAG AA now that every text has a see-through box (measured
      2026-12-31, before play and while playing, from 1920 to 320px). The play button edge and the sound bars still fail over the
      photo, which the owner chose to show without shade. Lowest contrast at the brightest spot behind each part, and how much of
      that area is too bright. Small text needs 4.5, large text and controls 3. The automated accessibility check can't measure
      these over the photo, so it passes and won't warn about them.

      | Part | 1920 | 1440 | 1280 | 1024 | 768 | 390 | 320 |
      |---|---|---|---|---|---|---|---|
      | "Listen Live" label | ok | ok | ok | ok | ok | ok | ok |
      | Headline | ok | ok | ok | ok | ok | ok | ok |
      | "On Air Now" label | ok | ok | ok | ok | ok | ok | ok |
      | Play button edge | 1.35 (3%) | 2.43 (2%) | 1.05 (12%) | 2.48 (<1%) | 1.31 (16%) | 1.45 (2%) | 1.98 (<1%) |
      | Sound bars, before play | 2.98 (<1%) | 2.32 (<1%) | 2.22 (<1%) | 1.58 (15%) | 1.86 (1%) | 1.06 (14%) | 1.13 (2%) |

      While playing, the sound bars fade in and out. At their faintest they are between 1.03 (24%) at 390px and 1.96 (9%) at
      1920px, and up to 30% of the area is too bright (1280px). The red dot beside "On Air Now" is between 2.31 (1280px) and 4.68 (390px).
      The bars and the dot are decoration: the button, its name and the text say the same thing.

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
- [ ] **A web address that opens on a phone** (needed for the test above): set up the preview host in section 2. The old
      Vercel address (krml-website.vercel.app) answered 404 on 2026-12-29, but Vercel may still be connected to the repo and
      the repo's page on GitHub still links to it. An organization owner can remove both.

## 2. Preview host: Cloudflare Pages, previews only
Checked against Cloudflare's and GitHub's own documentation on 2026-12-29. Not set up yet. GitHub Pages only serves `main`, so
this gives every other branch an address that opens on a phone. krml.com, its DNS and GitHub Pages are not involved.

### 2.1 Is it still the right product?
- **Yes, for previews.** Cloudflare now sends new sites to a newer product, Workers, but Pages is still offered and its
  documentation is kept up to date. Workers would need a settings file and Cloudflare's command-line tool on every build. Pages needs
  neither. If Cloudflare ever closes Pages, only the previews move. The live site doesn't depend on them.
- **Free plan:** 500 builds a month, one at a time, 20,000 files, 25 MB per file. The site has about 200 files. No charge for
  visits to static files.
- **Business use:** the Self-Serve Subscription Agreement has no ban on business use. It does ban collecting credit card details on a
  free site (this one doesn't, Fourthwall does that) and lets Cloudflare end a free service.

### 2.2 What keeps previews out of search and statistics
- Cloudflare adds `X-Robots-Tag: noindex` to every branch preview by itself, but not to the project's main address
  (`<project>.pages.dev`, a copy of `main`). The `_headers` file in this repo covers both.
- Its rules name `*.pages.dev` only, so they can't reach krml.com. GitHub Pages doesn't use the file.
- **`_headers` must be on `main` before the project is created**, because Cloudflare publishes `main` right away.
- Don't block previews in `robots.txt`: a search engine has to open the page to see the noindex, and that file is shared with krml.com.
- Umami counts only on krml.com and www.krml.com. Leave Cloudflare's own Web Analytics off.

### 2.3 What works on a preview address
Tested 2026-12-29 with Cloudflare's local version of Pages, in Chrome, at a pages.dev address. Not yet on a real phone.

| Part | On a preview |
|---|---|
| Live player, song title | Work, with the real station |
| Service worker, offline page | Work. Each preview address keeps its own copy |
| Events | Same live sheet as krml.com |
| Bay Notes (Kit) form | Loads. Sending it was not tested |
| Contact forms | The page sends them. Tested with a stand-in for the script, which has no check on the address |
| Old path links, 404 page | Work |
| Umami | Loads and sends nothing |

**Know before sharing a preview:**
- Forms are real: a message reaches the KRML inboxes and a signup joins the real Bay Notes list. Mark tests TEST.
- Pressing play connects to the real station, and Kit may count the visit in its form statistics.
- A replaced photo with the same file name can stay old for someone who saw the earlier one. Use a private window.
- Shared links show no picture until launch, because share pictures are loaded from krml.com. "Add to calendar" links also go to krml.com.
- Preview addresses are public. So is this repo, so nothing private is exposed, but don't treat a preview as secret.

### 2.4 Who does what
- **The account belongs to KRML**, under a krml.com mailbox that stays with the station, never a personal address. At least two KRML
  people are Super Administrators, with two-factor sign-in, and the recovery codes stay with KRML.
- **Someone at the station who can sign for KRML accepts Cloudflare's terms.** They require authority to bind the company.
- **An owner of the KRML-Radio organization installs the GitHub app.** Being an admin of the repo isn't enough, because
  the app asks for repository administration.
- **What the app can do:** its permissions include writing code, pull requests and repository settings, not just reading. Limit it to this one repo.
  `main` still needs a pull request and the four checks, but an app with administration rights could change that rule.

### 2.5 Setup
1. Merge `_headers` into `main` (first push).
2. Create the account at https://dash.cloudflare.com/sign-up with the KRML mailbox. Choose the Free plan. Don't add krml.com as a
   site and don't change nameservers. Confirm the email, turn on two-factor sign-in, and add the second person under
   **Manage account → Members**.
3. Organization owner: open https://github.com/apps/cloudflare-workers-and-pages → **Install** (or **Configure**) → **KRML-Radio** →
   **Only select repositories** → `krml-website` → **Install**.
4. Cloudflare: **Workers & Pages → Create application**. At the bottom, choose the link to continue to Pages (**Get started** or
   **Continue to Pages**) → **Import an existing Git repository** → GitHub → KRML-Radio → `krml-website` → **Begin setup**.
5. Project name `krml-website`, production branch `main`, no framework, build command empty, output directory `/`. **Save and Deploy**.
   "Production" here only means the pages.dev copy of `main`.
6. **Settings → Build → Branch control**: preview branches → **Custom branches**, include `*`, exclude `events-backup` (it changes on
   its own at night and isn't a site).
7. Don't add a custom domain, and don't make Cloudflare's check a required one on GitHub.
8. Push a branch (second push). Its address is the branch name with dashes, such as `feat-ui-design-2.krml-website.pages.dev`. Cloudflare
   shows the exact one. No pull request is needed.
9. Check both addresses: `curl -sI https://<address>/ | grep -i x-robots-tag` must say `noindex`.

After that, each push to a branch updates its preview. Work that is only on someone's computer never shows there.
**To stop:** delete the project in Cloudflare and uninstall the app under the organization's **Settings → GitHub Apps**. krml.com is not affected.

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
- All five forms, marked TEST, once the krml.com email records are fixed (section 3). Contact arrives at krml@krml.com, session
  pitch, news tip and session inquiry at craig@krml.com, and partner at salesteam@krml.com, each with its own fixed subject. On
  2026-12-29 the contact form was sent with its new subject, and whether it was read is still to be confirmed. The other four
  were last sent on 2026-12-21, before the subjects changed.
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
