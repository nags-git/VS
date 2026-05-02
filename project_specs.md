# Veteran Strong — Credit Monitoring & Identity Protection

> Updated after a full review of all references: 8 Veteran Strong design comps, 13 reference screens (Score Tracker, Score Simulator, Alert Center, Identity Restoration, Identity Insurance, My Account), 27 Credit Karma reference screens, and the **Equifax Consumer Engagement Suite (CES) Product API User Guide v1.1**. The endpoints and feature codes below are taken directly from that guide.

---

## 1. What the app does and who uses it

A premium **Credit Monitoring & Identity Protection** experience for **Veteran Strong** members, delivered "at no cost" as part of the Fox Nation–powered Veteran Strong benefits suite. It lives behind the member portal alongside Agero, NewDay Home, TurboTax, and the rest of the benefit catalog. Brand partners surfaced in the experience: **Equifax** (data + monitoring) and **Experian** (identity restoration + insurance, per the reference deck).

**Primary user:** A **US Veteran, age 65+**, who is already a Veteran Strong member. Likely on a desktop or large tablet, possibly with reading glasses, generally not a daily app user. Comfortable with online banking but not power-users of fintech apps. Wants the experience to feel **calm, clear, and trustworthy** — like a printed letter from a bank, not a dashboard.

This drives every design decision below. **Clarity beats density. Plain language beats jargon. Big targets beat clever interactions.**

**Jobs to be done:**
- Activate the benefit and pass identity verification.
- See a Dashboard summary of credit health, alerts, and identity status.
- Track their **VantageScore 3.0** and 12-month trend.
- See a **member-friendly credit report** summary with full report available behind a button.
- Triage **monitoring alerts** (new inquiry, score change, balance change, address change, blocked inquiry, telco/utility hits).
- Follow an **Optimal Path** roadmap (set a score goal, see tradeline-level recommendations).
- Run **Score Simulator** scenarios ("pay down cards", "new mortgage", "late payment") to see directional impact.
- Monitor **identity exposure** (dark web, SSN, identifiers) and engage **Identity Restoration** specialists if compromised.
- Manage **alert preferences, delivery channels, privacy + data controls** (GPC / DNT / Do-Not-Sell honored).

---

## 2. Tech stack

Aligned with the existing `claude-code` repo conventions (the Veteran Strong Gantt is plain HTML deployed to Vercel):

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | **Plain HTML + CSS + vanilla JS, multi-page** | One file per page, no build step. Same pattern as `veterans_strong_gantt.html`. Easy to read and deploy. |
| Styling | Single shared `assets/css/styles.css` with CSS custom properties for the design system | Brand tokens in one place; no utility-class drift. |
| Fonts | **Stratum No2** (display + numeric) + **Graphik** (UI / body), self-hosted via `@font-face` from `assets/fonts/` | Both are licensed in the brand kit (`Graphik_Collection.zip`, `StratumNo2.zip`). Stratum's mono-condensed numerals are visible in every score number across the comps. |
| Icons | Inline SVG, no icon font, no third-party CDN | Matches the line-style icons in the comps. |
| Charts | Vanilla SVG: 12-month line + sparkline + score-band rail + utilization trend | Hand-rolled keeps it on-brand and zero-dep. |
| Data (v1) | Static `assets/data/mock.json` consumed by `fetch()` | Build the full UI without standing up auth/API. |
| Auth (v1) | None — login/sign-up are UI-only; a "demo" path enters the dashboard | Real auth lands when the host portal wires it. |
| Hosting | **Vercel** (`vercel --prod` from project root, same flow as the Gantt) | Already trusted in this repo. |
| Future API | **Equifax Consumer Engagement Suite (CES)** | Endpoints + scopes confirmed below. |
| Future Identity vendor | **Experian** (per the reference deck — Identity Restoration & Insurance) | Vendor name is brand-visible in copy; integration is out of scope for v1. |

**Local run:** open `index.html` directly or `npx serve .`. **Deploy:** `vercel --prod --yes`.

---

## 3. Pages and user flows

### Page chrome (every authenticated page)

Pulled directly from the VS comps (this is **not** the same chrome as the marketing site):

- **Top nav (pill bar):** `DASHBOARD · CREDIT · DEBTS · REPORT · PROTECTION` — current page underlined. Centered: `vs` symbol + `VETERAN STRONG` two-line wordmark. Right side: `MEMBER` outline pill (links to `/account.html`) + `SIGN UP` filled olive pill. Settings (alert preferences, privacy controls) lives inside `/account.html` as `#notifications` and `#privacy` sections rather than a separate top-nav item. Alerts are no longer a top-nav item — the alerts feed lives directly on the dashboard at `#alerts-feed-section`.
- **Footer band:** "Stay Connected — Get our Veteran Strong Journal" left; oversized ghosted `VETERAN STRONG` wordmark right.

No breadcrumbs in the credit experience (different from the benefits pages).

### Public (unauthenticated)

1. **`/login.html` — Log in**
   Mirrors `Log in.pdf` exactly: split layout, left column has VS wordmark + Log-in-with-email/phone tab pills + email/password fields + olive `LOG IN` button + "Sign up here" link; right column is a dark panel with a slow-fade carousel of benefit cards ("AT NO COST" pill on each), with the **Equifax / Credit Monitoring & Identity Protection** card as the active slide. "Powered by Fox Nation" lockup at the bottom.

### Authenticated (member-only — UI-only flag in v1)

2. **`/dashboard.html` — Credit dashboard** *(comp pg 1, now also the alerts inbox)*
   - Dark hero card: *"Protect your credit and stay informed."* + olive `REVIEW ALERTS` CTA → `#alerts-feed-section` (in-page anchor).
   - 4-stat row in **compact tiles** (`.vs-stat--compact` — ~140 px tall, 36 px numerals, no "View details" hint line; the whole tile is still a clickable link): VantageScore 3.0 (724) → `/credit.html` · Active Alerts (6) → `#alerts-feed-section` (in-page) · Accounts Monitored (18) → `/report.html#accounts` · Blocked Events (1) → `/protection.html`.
   - Full-width **Score history** card with the 12-month flashback line chart (hover tooltip).
   - **Recent alerts** section (merged from the previous `/alerts.html`, which is now a redirect):
     - Heading + intro line.
     - 3 filter tile-tabs (`role="tablist"`): Total alerts / Needs review / Blocked. Clicking re-renders the feed in place; active tab gets the inset olive border.
     - Feed of `alert-row` cards rendered from `mock.json → alerts.feed` (severity chip + body + source + per-alert `cta`).
     - Empty-state card if a filter has no items.
   - 4-tile shortcut rail: Debts · Credit report · Identity protection · Score simulator. (Monitoring alerts shortcut removed — alerts are inline above.)

3. **`/activate.html` — Activate credit monitoring** *(comp pg 2 — first-run only)*
   - Title: *"Activate credit monitoring — Members must pass identity verification before consumer credit data is displayed in the portal."*
   - Left card: **Member status** — 4-step checklist with `DONE` chips (Identity verified · Consumer enrolled · Features assigned · Fulfillment ready).
   - Right card: **Feature activation** — table of CES feature codes with `ACTIVE` chips: `ONE_B_REPORT`, `ONE_B_SCORE`, `ONE_B_CREDIT_MONITORING`, `ONE_B_REAL_TIME_CREDIT_MONITORING`, `SCORE_FLASHBACK`, `OPTIMAL_PATH`, `DARK_WEB_MONITORING`, `FULL_SERVICE_RESTORATION`.
   - Footer row: **Verified gate · Masked display · Consent record** explainer cards.

4. **`/credit.html` — Score detail** *(comp pg 3, the score hub)*
   - Headline: *"Track your score with confidence."*
   - Left: **EQUIFAX VANTAGESCORE 3.0** chip + huge `724` numeric (Stratum) + `+5 this month` + as-of/refresh date + Score band card (300–850 rail with `Good` label).
   - Right: white card with 12-month trend line chart, y-axis labels 640 / 695 / 750.
   - **Score tools** pair (2-up promo cards directly under the trend chart): **Your monthly score plan** → `/optimal-path.html` and **Score simulator** → `/score-simulator.html`. This makes the credit page the natural hub for everything score-related; both sub-pages stay separate (single-purpose) but are now reachable in one click.
   - Bottom: 5 factor cards (Payment history · Credit utilization · Credit age · Recent inquiries · Credit mix) each with a `STRONG` / `NEEDS ATTENTION` / `WATCH` / `GOOD` colored chip, a one-sentence summary, and a `View details →` link to the relevant report or optimal-path section.

5. **`/report.html` — Credit report summary** *(comp pg 4)*
   - Headline: *"A simple report summary — A member-friendly summary view with the full report available intact through approved display rules."*
   - Top card: **Equifax credit report summary** with `VIEW FULL REPORT` outline + `DOWNLOAD PDF` filled buttons.
   - 5 mini-stat tiles: Accounts (18) · Inquiries (4) · Personal Info (6) · Public Records (0) · Collections (0) — each with a single-letter glyph. **Each tile is a clickable anchor** that scrolls to the matching detail section below the summary, with a "View details →" affordance.
   - **Accounts** (`#accounts`): tradeline overview table — Account / Type / Balance / Utilization / Status — sample rows: Navy Federal Credit Card *1550, USAA Rewards Card *1899, Auto Loan *3342, Mortgage *5723. Status pills: `PAYS AS AGREED` / `CURRENT`. Reconciles 18 ≠ 4 with a footer note from `report.historicalAccountsNote`. **Each row is expandable** — click anywhere on the row OR the explicit chevron `<button>` at the row end (40×40 circular, olive caret); single-open; `Escape` closes. Toggle is implemented as event delegation on `<tbody>`, so the listener cannot be lost on re-render.

The expanded panel renders read-only fields curated from Credit Karma / Equifax / Experian / myFICO conventions, scaled back for the 65+ user (no insights, no tips, no score-impact analytics):

- **Always shown:** APR · Minimum payment · Past due · Account opened · Last reported · Account type · Account holder (Individual / Joint with spouse / Authorized user) · Status detail.
- **Revolving only:** Credit limit · Utilization · High balance.
- **Installment + Mortgage only:** Original loan amount.
- **Payment history (last 24 months):** 24 color-coded boxes — `ok` / `late30` / `late60` / `late90` / `co` / `col` / `unreported` — mapped to the existing chip palette (success / watch / warn / danger / line). Month labels under every 6th cell on desktop (e.g., `May 24` · `Nov 24` · `May 25` · `Nov 25` · `Apr 26`); below 768 px the grid wraps to 2 rows of 12 and the per-cell labels collapse into a single `May 2024 — Apr 2026` range caption. Legend below: Paid as agreed · 30 days late · 60+ days late · No data. Each cell has a per-month `aria-label` ("May 2024: paid as agreed").
- **Pay-off progress (Installment + Mortgage only):** thin olive progress bar over a `--vs-line` track; label `Paid off so far: $X of $Y · N%`; sub-label `N years M months left at $Z monthly payment`. Width animates in at 400 ms ease-out (respects `prefers-reduced-motion`).

**v2 actions to add when destinations exist:** `View this account in the full report` (deep-link to the tradeline anchor in the CES-served report viewer) and `Dispute this account` (FCRA intake — likely a `/dispute.html?account={panelId}` page or an embedded Equifax flow). Avoided in v1 because both placeholders would have no real destination.
   - **Inquiries** (`#inquiries`): table — Creditor / Type (Hard/Soft chip) / Date / Purpose. Drives `report.inquiries`.
   - **Personal info** (`#personal-info`): 4-group grid — Names · Addresses · Employers · Phones — items tagged `Primary` / `Current` / `Previous`. Drives `report.personalInfo`.
   - **Public records** (`#public-records`): empty state when `report.publicRecords` is empty (default).
   - **Collections** (`#collections`): empty state when `report.collections` is empty (default).
   - Footer note on Accounts card: *"All values are sample data. Sensitive identifiers are masked."*

6. **~~`/alerts.html`~~ → `/dashboard.html#alerts-feed-section`** *(merged into Dashboard)*
   - The alerts page (filter tabs + feed) was merged into `/dashboard.html` so the dashboard can answer "what changed?" without navigating.
   - `alerts.html` is now a small client-side redirect to `dashboard.html#alerts-feed-section`, so any old links keep working.
   - The original spec for the page is preserved below for reference; the design lives unchanged on the dashboard now.

   **Original spec (now part of `/dashboard.html`):**
   - Headline: *"Know what changed."*
   - 4-stat row: Total Alerts (6) · Needs Review (2) · Blocked (1) · Resolved (9).
   - Alert feed (each row: severity tag, title, source, action button):
     - `REVIEW` New Inquiry — Atlantic Auto Finance — `REVIEW INQUIRY`
     - `HIGH` Score Monitoring — VantageScore +5 — `VIEW SCORE FACTORS`
     - `INFO` Balance Change — revolving down $640 — `VIEW ACCOUNTS`
     - `REVIEW` Address Change — new address detected — `CONFIRM ADDRESS`
     - `BLOCKED` Blocked Inquiry — specialty finance — `SEE PROTECTION DETAILS`
     - `INFO` Telco & Utility — soft hit, utility provider — `VIEW EVENT`

7. **`/optimal-path.html` — Score goal & roadmap** *(comp pg 6)*
   - Headline: *"Your monthly roadmap to a higher score."*
   - **Set your score goal** card with current/target slider (724 → 760).
   - **Utilization trend** mini line chart ("Improving over time").
   - 4 recommendation cards: Reduce revolving utilization by 3% · Avoid new credit applications · Keep every account current · Do not close older accounts — each with `+/- est` impact pill and an `Add to plan` toggle button. Clicking the button flips the card into an "in plan" state (olive left border, soft success-bg tint, button changes from ghost outline to filled olive with `Added to your plan ✓`); clicking again removes it. A live-region counter just above the grid reads `Your plan: N of 4 actions` and updates on every toggle. State is in-memory for v1 (resets on reload — `localStorage` is a future swap).
   - **Tradeline-level recommendations** table: per-account action with priority pills (HIGH / MEDIUM / LOW / KEEP OPEN).

8. **`/protection.html` — Identity protection** *(comp pg 7)*
   - Headline: *"Protect more than your score."*
   - 3-stat row: Dark Web Monitoring (`Active`) · Insurance Coverage (`$1M`) · Restoration Support (`Ready`) — `START RESTORATION REQUEST` CTA.
   - **Monitored identifiers** card — Email · SSN · Phone · Bank account · Medical ID · Passport, each with `MONITORING` / `OPTIONAL` chip + last-checked date.
   - **Restoration journey** card — 4 steps with `READY` chips: Report suspicious activity · Specialist review · Tri-bureau support (Equifax/Experian/TransUnion) · Recovery tracking.

9. **`/score-simulator.html` — Score simulator** *(reference deck — VantageScore Simulator)*
   - **Your current score** card: large numeric + horizontal band rail (Very Poor / Poor / Fair / Good / Excellent).
   - **Scenarios** grid (2-up cards, each with directional `↑` or `↓` impact and `Learn why`):
     Pay down cards (+57) · Debt consolidation (+25) · Pay down loans (+9) · New mortgage (0) · New installment loan (0) · Collections (0) · On-time payments (0) · Loan application (–2) · New account (–4) · Late mortgage payment (–7) · Home foreclosure (–12) · Late card payment (–18) · Max out all credit cards (–29) · Bankruptcy (–71).
   - FAQ accordion at the bottom.

10. **~~`/settings.html`~~ → `/account.html#notifications` + `#privacy`** *(merged into Account)*
    - Settings was merged into `/account.html` as two new sections (`#notifications` and `#privacy`) so all user-level controls live behind the `MEMBER` outline pill in one calm screen.
    - **Notifications** section (two cards, 2-up): **Alert preferences** with 6 toggles (Score change · Balance change · New inquiry · Address / name change · Telco & utility · Monthly report ready) and **Delivery channels** (Email / SMS / In-portal with `ENABLED` chips).
    - **Privacy & data controls** section: Manage communication consent · Download privacy record · Cancel monitoring enrollment · Do Not Sell or Share. Compliance footer row stays here: **Clickwrap · Cookies · Privacy signals (GPC / DNT)**.
    - `settings.html` is now a small client-side redirect to `account.html#notifications`, so any old links keep working.

11. **`/debts.html` — What you owe** *(extension to comp set, wired into top nav as `DEBTS`)*
    - Headline: *"What you owe, plain and simple."*
    - 4 stat tiles linking to `/report.html#accounts`: Total balance · Credit cards · Auto & personal · Home mortgage.
    - **Cost of carrying** dark panel: estimated monthly interest with a 3-line split (cards / installment / mortgage).
    - **By category** group: 3 link-cards — Credit cards · Auto and personal loans · Home mortgage — each with the rail viz + one-sentence plain-English summary, all clicking through to `/report.html#accounts`.
    - **Top monthly interest costs** mini-list (top 2 accounts ranked by interest, with a `View account details` button to `/report.html#accounts`). The full tradelines table is no longer duplicated here — `/report.html` is the canonical detail view (with 24-month payment history and per-account expand panels).
    - **Veteran-specific protections & resources** card row: Debt collector contact (FDCPA basics) · Free VA financial counseling · Watch for VA-impersonation scams.
    - **NewDay Home** member-benefit panel: tagline + headline + body + `Speak with an expert` CTA → `newday-home.html#speak`. Drives `mock.json → debts.newDay`.

12. **`/newday-home.html` — Veteran-focused refinance / consolidation** *(member-benefit landing page that the Debts page CTA points at)*
    - Headline: *"Get into the home of your dreams."*
    - **Speak with a loan expert** primary CTA section + **What's included** + **Members get even more** + **Have questions?** FAQ + **More Veteran Strong benefits** cross-link rail (with a shortcut back to `/debts.html`).
    - No live form submit in v1; CTAs are placeholders for the host portal to wire up.

13. **`/account.html` — Member account** *(target of the `MEMBER` outline pill in the top nav on every page)*
    - Headline: *"Your account, in one place."*
    - **Profile** card — full name, masked DOB, email, phone, address (drives `mock.json → member.profile`).
    - **Sign-in & security** card — last sign-in + active sessions table (`account.sessions`).
    - **Payment methods** card — empty-state copy for "no charges" (`account.paymentMethods`, `account.billing`).
    - **Documents** card — credit reports, alerts archive, restoration template (`account.documents`).
    - **Linked accounts** card — connected banks/cards/investments (`account.linkedAccounts`).

### Public marketing — extra page

14. **`/journal.html` — Veterans Journal** *(public marketing page, target of the `Blog` link in the marketing nav — Figma node 5628-1748)*
    - Uses the marketing chrome (`mkt-nav` + `mkt-footer`), same as `home.html` / `about.html` / `services.html`.
    - **Hero:** centered eyebrow `OUR BLOG` + display title *"Veterans Journal"* (Graphik Light 100 px) + lead paragraph *"Insights, strategies, and stories to help Veteran families build financial strength, stability, and opportunity at every stage of life. Because strength shouldn't end with service."*
    - **Filter row:** `Filter by:` label + a single-select dropdown anchored at `All Topics`. Topics in v1: All Topics · Financial Health · Automotive · Home & Family. Selecting a topic filters the article grid in place; reflected in the URL hash so filters survive copy-paste.
    - **Article grid (3 × 2 on desktop):** 5 article cards + 1 inline `Stay Connected` CTA card slotted at row-1 col-3.
      - Card primitives: 388 px image (rounded 16 px) · 52 px round avatar + author name + publish date · platinum-bg topic tag (Khaki ink) · `Graphik Medium 31 px` title · `Graphik Regular 24 px` excerpt · underlined olive `Read full Article` link.
      - Inline CTA card: platinum-bg, rounded 20 px, fills card slot — *Stay Connected* heading + lead + email input + olive `Subscribe` button.
    - **Load More:** centered olive button with `+` glyph; v1 wires up to a no-op (no pagination yet — articles are mock).
    - **Stay Connected hero band:** dark photo backdrop (warm sunset, gradient veil) with white eyebrow / display title / lead / email input + olive `Subscribe` button. Edge-to-edge, rounded 20 px, sits between the grid and the Follow-us section.
    - **Follow us section:** large `Follow us` headline + lead + 5 dark-square social icons (Facebook · X · Instagram · LinkedIn · YouTube), each 80 × 80 with rounded corners.
    - **Footer:** identical `mkt-footer` (newsletter + sitemap + contact + social + ghost wordmark + legal).
    - **Data:** v1 articles + topics live in-page as a small JS array (5 articles, all by `John S`, dated `Aug 12, 2026` to match the comp). Wire to `mock.json → journal.articles[]` in v2 when a CMS is hooked up.

    Marketing nav `Blog` link on every public page (`home.html`, `about.html`, `services.html`) now points at `journal.html` (was `home.html#blog`).

16. **`/contact.html` — Get In Touch** *(public marketing page, target of the `Contact` link in the marketing nav — Figma node 5618-647)*
    - Same chrome (`mkt-nav` + `mkt-footer`).
    - **Hero:** centered eyebrow `Contact us` + `Get In Touch.` (Graphik Light 100 px) + lead paragraph + a phone/email row (icon + `888-538-2217` + icon + `info@veteranstrong.com`).
    - **Contact form section** — full-width platinum band wrapping a 2-up card:
      - Left: dark photo card with an opaque gradient veil, headline `We're Here to Help.` (Graphik Medium 63 px) + body. Photo is the Figma concierge-team shot, downloaded into `assets/img/contact/concierge-team.jpg`.
      - Right: white form card, `Send Us a Message` heading + 5 fields (First Name · Last Name · Email · Phone · Reason dropdown · Message textarea) and an olive `Send Message` button. v1 acknowledges the submit in place; v2 wires it to a real endpoint.
    - **FAQs:** reuses the existing `mkt-have-q` accordion (5 items: membership fee · family use · benefits change · activation timing · cancellation) + `Get in touch` CTA that anchors the form on this page.
    - **Stay Connected band + Follow us:** identical to `journal.html` (`mkt-jp-stay`, `mkt-jp-follow`).
    - **Footer:** identical `mkt-footer`.

    Marketing nav `Contact` link on every public page (`home.html`, `about.html`, `services.html`, `journal.html`, `journal-article.html`) now points at `contact.html` (was `home.html#contact` / `mailto:`).

15. **`/journal-article.html` — Article detail** *(public marketing page, target of every `Read full Article` link on `journal.html` — Figma node 5628-2524)*
    - Same chrome (`mkt-nav` + `mkt-footer`).
    - **Article header:** large H2 title + H3 subtitle (e.g. *"Ready for the Road:"* / *"Enjoy benefits that go the distance."*) + thin top/bottom rules wrapping a meta row — left: avatar + author + publish date; right: `Share:` label + 5 dark-square social icons.
    - **Body layout (2-up):**
      - Left **sticky sidebar** (351 px wide):
        - **Table of Contents** card (platinum 40% bg, rounded 20) — bold title + `<ol>` of section anchor links with thin rules between items. Active section highlights as the reader scrolls (uses `IntersectionObserver`).
        - **Inline CTA card** (full-platinum bg, rounded 20) — title + body + olive `Join Veteran Strong` button → `login.html`.
      - Right **article column** (917 px wide):
        - 422 px featured image (rounded 20).
        - Intro paragraphs (`Body Large 24 px`, line-height 1.3).
        - Section H5 headings + paragraphs, repeating per TOC entry.
        - Inline **Ready to hit the road?** CTA card mid-article (platinum bg + headline + body + olive button).
        - Author bio card (platinum 40% bg, rounded 20) — avatar + name + date + thin rule + bio paragraph.
    - **Related articles:** centered *"Related articles"* heading + 3-up grid that reuses the `mkt-jp-card` primitive from the journal index.
    - **Footer:** identical `mkt-footer` (newsletter + sitemap + contact + social + ghost wordmark + legal).
    - **v1 content:** the page is a static template with the *Ready for the Road* article baked in. v2 promotes it to a templated route fed from `mock.json → journal.articles[slug]`.

### Flow (happy path)
`Login → Activate (first time) → Dashboard → Credit · Debts · Report · Alerts · Optimal Path · Protection · Score Simulator · Settings`
Plus **Member pill (every page) → Account** and **Debts → NewDay Home** as a benefit detour.

### Clickable summary tiles (cross-page navigation pattern)

Every page that surfaces a "stat tile" or "summary card" with a meaningful destination wraps it in an anchor (`<a class="vs-stat--link">` for stat tiles, `<a class="factor--link">` / `<a class="debt-cat--link">` for content cards). Each tile carries a "View details →" affordance below an internal divider line and reuses the olive hover/focus shadow + arrow-translate pattern from `/report.html`.

**Sticky tile rows (in-page navigators).** On pages where the tile row drives in-page navigation or filtering — currently `/report.html` and `/alerts.html` — the tile section gets `vs-section--sticky` and pins to `top: 0` at viewports ≥ 768 px (mobile keeps it static so it doesn't eat the small viewport). The section uses `--vs-bg` as its opaque backdrop, compresses its padding to `var(--space-4) 0`, and sits at `z-index: 5`. Anchored sections wear `vs-anchor-target`, whose `scroll-margin-top` is `var(--space-16)` by default and bumps to `304 px` at ≥ 768 px so anchored content lands below the sticky tile bar (~270 px) with ~36 px of breathing room.

**Smooth scroll.** Set globally on `html` via `scroll-behavior: smooth`, with `prefers-reduced-motion: reduce` swapping to `auto`. Every native anchor jump and `scrollIntoView` call animates by default; the page never teleports for users who haven't opted out.

**Mapping:**

- **Dashboard** — `VantageScore 3.0 → /credit.html` · `Active alerts → /alerts.html` · `Accounts monitored → /report.html#accounts` · `Blocked events → /protection.html`.
- **Credit** factor cards — `Payment history → /report.html#accounts` · `Credit utilization → /optimal-path.html` · `Credit age → /report.html#accounts` · `Recent inquiries → /report.html#inquiries` · `Credit mix → /report.html#accounts`.
- **Debts** stat tiles + 3 category cards — all → `/report.html#accounts` (the canonical per-account detail view).
- **Alerts** stat tiles act as **filter tabs** for the feed (not anchor jumps). Clicking a tile re-renders the feed in place with the matching subset and marks the active tile with an inset olive border — **no page scroll**, so the tile row stays visible alongside the filtered feed. Filters: `Total alerts` (all) · `Needs review` (`severity=review`) · `Blocked` (`severity=blocked`). No `Resolved` filter or history view in v1 — the page is intentionally focused on active items only ("what changed and what should I do?"). Empty filter result renders a calm dashed-border empty-state card (`.alert-empty`) explaining what would appear there.
- **Report** stat tiles — already covered above (anchor to in-page detail sections).

---

## 4. Design system (extracted from the comps)

### Colors

| Token | Value | Usage |
| --- | --- | --- |
| `--vs-bg` | `#EDE8DA` (warm bone) | Page background |
| `--vs-surface` | `#FFFFFF` | Card surfaces |
| `--vs-surface-alt` | `#F4F0E3` | Secondary cards / score-band rail track |
| `--vs-ink` | `#0E0F0C` | Headings, big numerals, wordmark |
| `--vs-ink-muted` | `#5C5E58` | Body copy |
| `--vs-ink-subtle` | `#9A9A8E` | Captions, ghost wordmark in footer |
| `--vs-olive` | `#5A6B3F` | Primary CTA, score line, active chips |
| `--vs-olive-deep` | `#3F4A2A` | Hover/pressed |
| `--vs-panel-dark` | `#0E1410` | Dashboard hero card, login dark side |
| `--vs-gold` | `#C9A24A` | Veteran Strong Plus accents (existing brand) |
| `--vs-line` | `#E4E0D6` | Borders, dividers, inactive rails |
| `--vs-success-bg` | `#E8EFD7` | `STRONG` / `DONE` chip background |
| `--vs-success-ink` | `#3F5A1A` | `STRONG` / `DONE` chip text |
| `--vs-warn-bg` | `#FCEBC9` | `NEEDS ATTENTION` chip |
| `--vs-warn-ink` | `#7A4F12` | `NEEDS ATTENTION` chip text |
| `--vs-watch-bg` | `#FBF2D2` | `WATCH` / `REVIEW` chip |
| `--vs-watch-ink` | `#7B6B14` | `WATCH` / `REVIEW` chip text |
| `--vs-danger-bg` | `#F7D9C9` | `BLOCKED` / `HIGH` chip |
| `--vs-danger-ink` | `#7C3416` | `BLOCKED` / `HIGH` chip text |
| `--vs-info-bg` | `#E1E4DC` | `INFO` chip |

### Typography

- **Display** — `Stratum No2` (condensed, geometric, heavy slabs). Used for the `724` score number, all headlines, section labels in caps.
- **Body / UI** — `Graphik` regular + medium for paragraphs, tables, button + chip labels.

Type scale on a 4-px grid: 14 (caption) / **18 (body — minimum)** / 20 / 24 / 32 / 40 / 56 / 96.
**Body copy never goes below 18 px / line-height 1.5.** Captions only at 14, used sparingly. Numerics use Stratum's tabular figures so they line up in tables.
**No system fonts. No Inter. No Roboto.**

### Spacing

Strictly multiples of 4: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96.

### Radii

- `--radius-pill` 999 — chips, pills, nav bar
- `--radius-card` 16 — content cards
- `--radius-card-lg` 20 — hero panels
- `--radius-input` 12 — inputs, buttons

### Motion

- 200 ms ease-out for hover state changes; nothing flashy.
- One gentle reveal on dashboard load: hero card fades down, score number counts up to 724, sparkline draws left-to-right.
- Score band animates in on first paint per page (not on every nav).
- All animations respect `prefers-reduced-motion: reduce` — values appear final, no count-up, no draw-in.
- No decorative gradients; no glows; no parallax.

### Accessibility & age-friendly usability

These are **non-negotiable** given the 65+ user:

- **Minimum body type 18 px.** Buttons / chips / table cells minimum 16 px; never below.
- **WCAG 2.2 AA contrast** on every text + icon. Body copy on `--vs-bg`, white-on-olive buttons, and every chip pair below all hit ≥ 4.5:1.
- **Tap / click targets ≥ 48 × 48 px.** Buttons are 56 px tall. Toggle switches are 56 × 32 with a 64 px hit-zone. Table rows expose a full-row click target, not a tiny inline link.
- **One primary action per screen.** Olive `--primary` button used at most once per view. Secondary actions are outline buttons. Tertiary are text links — but only where unavoidable.
- **Plain-English copy.** "We watch your credit every day" beats "Real-time credit monitoring active." Each screen has a one-sentence intro under the headline that says exactly what it does. Every chip + status word maps to a definition in a hover/focus tooltip.
- **No icon-only buttons.** Every button has a text label. Icons are decorative or paired with text.
- **Visible labels, no placeholder-as-label.** Labels stay visible above the field after focus.
- **Focus rings are visible** (2 px olive outline, 4 px offset). Tab order matches reading order.
- **Forms surface errors next to the field**, in plain language, with a recovery hint.
- **Tables are read-friendly:** zebra rows, generous row height (64 px), sticky header, mobile collapses to a stacked card.
- **No popovers that auto-dismiss on outside click without a clear close button.** No timed banners. Nothing that disappears before it can be read.
- **Screen-reader semantics:** real `<button>`, `<a>`, `<table>`, `<th scope>`, `<dl>` for stat tiles; SVG charts have an accessible `<title>` + `<desc>` and a hidden text summary ("Score went from 660 in May to 724 in April, a 64-point gain.").
- **Language is set on `<html lang="en">`**; numbers are formatted with `Intl.NumberFormat` so commas + currency render predictably.

### Component primitives

- `.vs-nav-pill` (top nav)
- `.vs-card`, `.vs-card--dark`, `.vs-card--bone`, `.vs-card--photo`
- `.vs-stat-tile` (the 4-up dashboard tiles + report summary stat cards)
- `.vs-chip` with `--strong`, `--needs-attention`, `--watch`, `--review`, `--blocked`, `--info`, `--done`, `--active`, `--ready`, `--monitoring` modifiers
- `.vs-button` with `--primary`, `--outline`, `--ghost`
- `.vs-table` (tradeline / recommendations)
- `.vs-row-toggle` (settings toggles)
- `.vs-score-rail` (300–850 horizontal bar with thumb)
- `.vs-line-chart` (SVG)
- `.vs-feature-row` (activate page feature list)

---

## 5. Data model (mock, shaped to CES)

```
assets/data/mock.json
├── member            { firstName, lastInitial, memberId, enrolledAt, enrollmentId, subjectId,
│                       profile:{ fullName, dobMasked, email, phone, address }, plan:{ tier, cost, since, fox } }
├── account           { paymentMethods[], billing:{ charges }, documents[],
│                       linkedAccounts[], sessions[] }                                       // /account.html
├── status            { identityVerified, consumerEnrolled, featuresAssigned, fulfillmentReady }
├── features          [ "ONE_B_REPORT", "ONE_B_SCORE", "ONE_B_CREDIT_MONITORING",
│                       "ONE_B_REAL_TIME_CREDIT_MONITORING", "SCORE_FLASHBACK",
│                       "OPTIMAL_PATH", "DARK_WEB_MONITORING", "FULL_SERVICE_RESTORATION" ]
├── score             { provider:"VantageScore 3.0", bureau:"Equifax", value:724, delta:5,
│                       asOf, nextRefresh, band:"Good", min:300, max:850 }
├── scoreHistory      [ { month:"May", value:660 }, ... 12 entries ]
├── factors           [ { key:"payment_history", label, impact:"high|medium|low",
│                         status:"strong|good|watch|needs_attention", summary } ]
├── report
│   ├── summary                 { accounts:18, inquiries:4, personalInfo:6, publicRecords:0, collections:0 }
│   ├── tradelines              [ { creditor, mask, type:"Revolving|Installment|Mortgage",
│   │                                balance, limit, utilization, apr, minPayment,
│   │                                opened, lastReported, status:"Pays as agreed|Current",
│   │                                holderType:"individual|joint|authorized", pastDue,
│   │                                highBalance,                              // revolving only
│   │                                originalAmount, originalTermMonths, remainingTermMonths,  // installment + mortgage
│   │                                paymentHistory:[ { month:"YYYY-MM",
│   │                                                   code:"ok|late30|late60|late90|co|col|unreported" } ] } ]
│   ├── historicalAccountsNote  "+14 historical accounts in good standing — included in your full report."
│   ├── inquiries               [ { creditor, type:"hard|soft", date, purpose, expiresOn } ]
│   ├── personalInfo            { names[], addresses[], employers[], phones[] }   // each item: { value, current?, primary?, since? }
│   ├── publicRecords           []                                                // populated only if data exists
│   └── collections             []                                                // populated only if data exists
├── debts             { asOf, lastMonthTotal, monthChange, categories[],                     // /debts.html
│                       protections[], newDay:{ tagline, headline, body, ctaLabel, ctaHref } } // newDay → /newday-home.html
├── alerts            { totals:{total, needsReview, blocked},
│                       feed:[ { id, severity:"review|high|info|blocked",
│                                title, source, occurredAt, cta:{label,href} } ] }
├── optimalPath       { current, target, recommendations:[ { title, body, estImpact, status } ],
│                       perTradeline:[ { account, action, priority:"high|medium|low|keep_open" } ] }
├── simulator         { current, scenarios:[ { key, label, delta, body } ] }
├── identity
│   ├── darkWeb       { status:"Active", lastScan }
│   ├── insurance     { coverage:"$1M", deductible:"$0", carrier }
│   ├── restoration   { status:"Ready", phone:"833-467-1565" }
│   ├── identifiers   [ { kind:"email|ssn|phone|bank|medical|passport", value, monitoring, lastChecked } ]
│   └── journey       [ { step, label, status:"ready|in_progress|complete" } ]
└── preferences
    ├── alerts        { scoreChange, balanceChange, newInquiry, addressChange, telcoUtility, monthlyReport }
    ├── channels      { email, sms, inPortal }
    └── privacy       { gpc, dnt, doNotSell, communicationConsent }
```

Field names + feature codes follow the **Equifax CES Product API User Guide v1.1** so v2 is a data-source swap, not a rewrite.

---

## 6. Equifax CES integration map (v2)

Confirmed from the API guide:

| UI surface | CES endpoint | Scope |
| --- | --- | --- |
| `/activate.html` step "Consumer enrolled" | `POST /v1/enrollment` | enrollment |
| `/activate.html` step "Features assigned" | `POST /v1/enrollment/{enrollmentId}/features/{featureCode}` | enrollment |
| Activate page feature list | `GET /v1/enrollment/features` (catalog) + `GET /v1/enrollment/{enrollmentId}/features` (assigned) | enrollment |
| `/credit.html` score | (Score product API per Developer Center docs) | delivery |
| `/report.html` summary + tradelines | `GET /v1/creditReport/latest` | delivery |
| `/alerts.html` feed | Equifax Partner Credit Monitoring Alerts (SFTP or webhook per the *Alerts Delivery Guide*) | delivery / proxy_delivery |
| `/settings.html` cancel monitoring | `DELETE /v1/enrollment/{enrollmentId}` or per-feature `DELETE /v1/enrollment/{enrollmentId}/features/{featureCode}` | enrollment |

Auth flow (per guide):
1. Browser asks our backend for a JWT (we sign with our Equifax-registered key).
2. Browser POSTs JWT to `https://api.consumer.equifax.com/oauth/token` → access token.
3. Browser calls product API with `Authorization: Bearer <token>`.

Identity Protection ($1M insurance, full-service restoration, dark-web monitoring, identifier monitoring) is **not** part of CES. The reference deck names **Experian** as the partner; integration is out of scope for v1.

---

## 7. Third-party services

| Service | Status in v1 | Notes |
| --- | --- | --- |
| **Equifax CES** | **Mocked** via `mock.json` shaped to the API guide | Powers Score, Report, Alerts, Activation in v2. |
| **Experian** (Identity Restoration & Insurance) | Reference + brand mention only | $1M coverage / 24-7 specialists per reference deck. |
| **TransUnion** | Reference only (Tri-bureau support copy on Protection page) | No live wiring v1. |
| **Vercel** | Live | Hosting + preview URLs. |
| **Fox Nation** | Lockup only ("Powered by Fox Nation" on login) | No SDK. |
| Stripe / Supabase / SSO | **Not used in v1** | Member auth lands when wired to the host portal. |

---

## 8. File / folder layout

```
vs-credit-pages/
├── index.html                  # redirects to login.html
├── login.html
├── activate.html
├── dashboard.html
├── credit.html
├── debts.html                  # what you owe + Veteran-specific protections + NewDay panel
├── report.html
├── alerts.html
├── optimal-path.html
├── protection.html
├── score-simulator.html
├── settings.html
├── account.html                # MEMBER pill target — profile, security, payment, docs
├── newday-home.html            # CTA target from /debts.html → NewDay refinance / consolidation
├── journal.html                # Public marketing — Veterans Journal (Blog link target)
├── journal-article.html        # Public marketing — Article detail (Read full Article target)
├── contact.html                # Public marketing — Get In Touch (Contact link target)
├── assets/
│   ├── css/
│   │   ├── styles.css          # tokens + base + components
│   │   └── pages.css           # page-specific composition
│   ├── js/
│   │   ├── nav.js              # nav active state, sign-up CTA
│   │   ├── data.js             # fetch mock.json + helpers
│   │   ├── score-rail.js       # 300-850 score band SVG
│   │   ├── line-chart.js       # 12-month trend SVG
│   │   └── number-counter.js   # count-up animation for 724
│   ├── data/mock.json
│   ├── fonts/                  # Graphik + StratumNo2 woff2
│   ├── img/                    # hero photos, partner logos (Equifax, Fox Nation)
│   └── icons/                  # inline-SVG sprites
├── CLAUDE.md
└── project_specs.md
```

---

## 9. What "done" looks like for this task

The v1 ships when **all of the following are true**:

1. **All 14 pages render at desktop and 768-px tablet widths** with the shared top nav and footer matching the comps. (11 from the original comp set + 3 extensions: `debts.html`, `newday-home.html`, `account.html`.)
2. **Visual system matches the Veteran Strong comps** — bone background, white cards, olive primary, Stratum numerals, Graphik body, 4-px spacing grid, no decorative gradients, no inline styles, no emoji.
3. **`mock.json` drives every dynamic value** on Dashboard, Credit, Debts, Report, Alerts, Optimal Path, Simulator, Protection, Settings, Account — no hardcoded numbers in HTML.
4. **Score rail (300–850), score number, and 12-month trend line are hand-rolled SVG** and animate in on first paint (subtle).
5. **Login → Activate → Dashboard → (every other page)** is clickable end-to-end via the top nav, including `DEBTS` and the `MEMBER` → Account pill, plus the Debts → NewDay Home detour.
6. **Mock-data shape mirrors the Equifax CES API guide** (enrollmentId, subjectId, feature codes exactly: `ONE_B_REPORT`, `ONE_B_SCORE`, `ONE_B_CREDIT_MONITORING`, `ONE_B_REAL_TIME_CREDIT_MONITORING`, etc.) so v2 wiring is a data-source swap.
7. **Deploys cleanly to Vercel** via `vercel --prod` from the project root, and the deployed URL renders identically to local.
8. **Age-friendly bar is met:** body type ≥ 18 px everywhere; every interactive target ≥ 48 px; every text/background pair passes WCAG 2.2 AA; `prefers-reduced-motion` honored; every page has a one-sentence plain-English intro; no icon-only buttons; tab + screen-reader pass on every page.

Out of scope for v1: real auth, real Equifax/Experian/TransUnion calls, dispute submission, alert delivery (email/SMS/webhook), Score Simulator math (canned deltas only — matches the reference deck), Identity Restoration ticket creation.

---

## 10. Build order (proposed)

1. **Design system** — tokens, fonts, base components in `styles.css`; shared header/footer markup; page shell.
2. **`login.html`** — cleanest reference; sets the brand bar.
3. **`dashboard.html`** — centerpiece; sets the bar for stats + chart + cards.
4. **`credit.html`** → **`debts.html`** → **`report.html`** → **`alerts.html`** → **`optimal-path.html`** → **`protection.html`** → **`score-simulator.html`** → **`settings.html`**.
5. **`activate.html`** — first-run only. **`account.html`** (Member pill target) and **`newday-home.html`** (Debts CTA target) build alongside their entry points.
6. **`mock.json`** filled out and wired through `data.js`.
7. **Vercel deploy + smoke test.**

---

**Awaiting approval.** Reply *approved* (or with edits) and I'll start at step 1.
