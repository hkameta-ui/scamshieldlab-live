# Project Rules & Quality Mandates: ScamShield AI

All code, content, and architecture in this project MUST strictly comply with the foundational quality mandates and the **Dual-Pillar Mission** at all times.

---

## 🎯 Strategic Core: The Dual-Pillar Mission Mandate
Every feature, guide, tool, and optimization must actively advance our two interlocked pillars:
1. **Pillar 1: Maximum Educational Reach & Public Defense**:
   - Universal, zero-barrier utility: 100% in-browser, client-side, zero signup, zero paywall.
   - High search-intent discovery: authoring definitive, research-backed guides on surging cyber threats (AI Voice Cloning, Digital Arrest, Quishing, Pig Butchering) with viral, multi-generational utility (Family Safe Word Kit, scam resilience quiz).
   - Supportive, empathetic victim tone (zero victim-blaming).
2. **Pillar 2: Sustainable Monetization through Ethical Ads & Security Partnerships**:
   - Pair detected scam vectors with high-converting, verified security defense kits (NordVPN Threat Protection, Google Workspace with Gemini, NordPass Passkeys, Aura).
   - Deliver real reader value (exclusive discounts, 1-click promo code copy buttons).
   - Maintain 100% Google AdSense & SafeSearch compliance to command premium Tier-1 advertiser bids.
   - Strict FTC compliance with clear `rel="noopener sponsored"` attributes.

---

## ⚡ Rule 1: High Performance Mandate
1. **Target Web Vitals**:
   - Largest Contentful Paint (LCP) < 1.2s.
   - First Input Delay (FID) / Interaction to Next Paint (INP) < 100ms.
   - Cumulative Layout Shift (CLS) = 0.
2. **Asset Optimization**:
   - All images must include explicit `width` and `height` dimensions or aspect ratio constraints to eliminate layout shifts.
   - Non-critical images must specify `loading="lazy"` and `decoding="async"`.
   - Fonts must use `font-display: swap` to prevent Flash of Invisible Text (FOIT).
3. **Execution & Script Efficiency**:
   - Zero heavy external JavaScript dependencies or unnecessary frameworks.
   - DOM updates must be batched; avoid layout thrashing and repeated style calculations.
   - Client-side heuristic calculations must be non-blocking and optimized for instant response.
4. **Asset Synchronization & Cache-Busting Mandate**:
   - All internal stylesheets (`css/styles.css`) and script assets (`js/app.js`, `js/threat-data.js`, `config.js`) linked in HTML files MUST declare matching, synchronized cache-busting version query strings (e.g. `?v=YYYYMMDD-token`).
   - No production HTML file may link raw unversioned stylesheets or scripts.
   - When any CSS or JS file is modified, the version parameter across ALL HTML pages must be updated in lockstep to prevent stale client/CDN cache desynchronization and layout shifts.

---

## 🔒 Rule 2: Security Standards as per OWASP & Industry Best Practices
1. **Cross-Site Scripting (XSS) Prevention**:
   - User-supplied input from text areas or URL parameters MUST NEVER be injected into the DOM using raw `innerHTML`.
   - All dynamic strings must pass through an HTML entity escaping sanitizer (`escapeHtml`) or use `textContent` / `innerText`.
2. **Content Security Policy (CSP)**:
   - Pages must declare strict Content Security Policies restricting executable scripts, styles, frames, and object embeds to verified sources and self.
3. **Security Headers & Flags**:
   - Enforce `nosniff` via `<meta http-equiv="X-Content-Type-Options" content="nosniff">`.
   - Enforce `strict-origin-when-cross-origin` referrer policy.
   - All external anchor tags must specify `rel="noopener noreferrer"` or `rel="noopener sponsored"`.
4. **Data Privacy & Zero Retention**:
   - Analysis tools operate 100% in-browser on the client side. No personal communication, phone numbers, or passwords are ever logged, sent to servers, or persisted without explicit user action.

---

## 🕊️ Rule 3: Content Standards — 100% Non-Offensive, Family-Safe & Ethical
1. **Google AdSense & SafeSearch Compliance**:
   - Zero tolerance for profanity, vulgarity, hate speech, harassment, sexually explicit material, discriminatory language, or violence.
   - Content must strictly comply with the **Google Publisher Policies** and **Google AdSense Content Guidelines** to protect monetization status and ad inventory quality.
2. **Empathetic & Professional Tone**:
   - Scam victims often experience severe emotional stress and financial anxiety. Content, tool outputs, and checklists must maintain a supportive, authoritative, calm, and objective demeanor.
   - Never blame or shame victims ("victim-blaming"). Frame all guidance constructively around adversary deception tactics.
3. **Accuracy & Ethical Integrity**:
   - All threat intelligence, statistics, and legal procedures must be factually verifiable (referencing FBI IC3, FTC, CISA, or peer-reviewed studies).
   - Clear FTC-compliant affiliate disclosures must accompany all monetized recommendations. No deceptive claims, no fake reviews, no deceptive urgency.

---

## 🌐 Rule 4: Universal Availability & Accessibility (WCAG 2.1 AA)
1. **Accessible to All Users (a11y)**:
   - Adhere to **WCAG 2.1 AA** accessibility standards.
   - Full keyboard navigability: Every interactive element (buttons, links, form controls, accordion headers, quiz cards) must be focusable with high-visibility `:focus-visible` indicators.
   - Screen Reader Optimization: Dynamic state updates (e.g. scan results, quiz scores, live alert ticker) must declare appropriate ARIA roles (`role="alert"`, `role="status"`, `aria-live="polite"`).
   - Form inputs must have explicit `<label>` tags with matching `for` attributes.
   - Contrast Ratios: Text against backgrounds must meet or exceed a 4.5:1 contrast ratio for normal text and 3:1 for large text.
2. **Universal Device & Network Availability**:
   - Responsive design adapting fluidly from small mobile screens (320px) to ultra-wide displays (4K).
   - Fast, reliable degradation: All informational content remains readable and functional even with reduced bandwidth or script latency.
   - A dedicated "Skip to main content" link must be present on all pages for screen-reader and keyboard users.

---

## 🌿 Rule 5: Feature Branch Workflow & Merge Approval Mandate
1. **Feature Branch Isolation**:
   - Never commit or write modifications directly to the `main` branch.
   - All feature work, UI enhancements, and refactoring MUST be carried out on dedicated feature branches (e.g., `feature/...`).
2. **Mandatory Automated Verification**:
   - All changes must pass unit and validation tests (syntax, layout, heuristics, and responsiveness) before any merge proposal.
3. **Mandatory Local Preview Verification Before Merge**:
   - Before requesting merge approval, Antigravity MUST ALWAYS ensure the local preview server (`python tests/local_server.py`) is running on port `5050` (`http://localhost:5050/`) and provide the exact local preview URLs so the user can visually verify every change locally first.
4. **Strict Explicit Approval Gate Before Merge & Upload**:
   - Antigravity MUST NEVER automatically merge feature branches into `main` or push to production remote.
   - Antigravity must present test outcomes, confirm the local preview server is live on `http://localhost:5050/`, and wait for the user to verify locally and explicitly say "go" / "approved" before merging to `main` and uploading to remote.

---

## ⚖️ Rule 6: Copyright & Intellectual Property Protection Mandate (Zero Infringement)
1. **Mandatory Pre-Commit Copyright Audit**:
   - Before proposing any merge into `main` or uploading to remote, an audit for copyright violations and intellectual property risks MUST be conducted.
   - All written copy, guides, and analysis must be original work or derived from public government advisory sources (FTC, FBI IC3, CISA) under fair use educational awareness standards. Plagiarized text or copied proprietary articles are strictly prohibited.
2. **Asset & Media Licensing Verification**:
   - All images, icons, visual graphics, and stylesheets must be 100% royalty-free, original, or AI-generated without proprietary watermarks or copyright encumbrances.
   - Third-party copyrighted stock photos or scraping of proprietary imagery is strictly banned.
3. **Trademark & Nominative Fair Use Compliance**:
   - Mentions of third-party security software or platforms (e.g. Aura, 1Password, Malwarebytes, NordVPN, WhatsApp) must strictly comply with nominative fair use for identification and legitimate affiliate referrals.
   - Prominent trademark disclaimers must declare that all brand names belong to their respective trademark holders.
4. **DMCA Notice & Takedown Protocol**:
   - A dedicated DMCA / copyright contact route (`legal@scamshieldlab.com`) must remain active in the Terms of Service for prompt compliance and legal dispute mitigation.

---

## 🖥️ Rule 7: Local Development & Server Port Mandate
1. **Port 8080 Strict Prohibition**:
   - Port `8080` is strictly reserved for the user's external/other project.
   - Antigravity MUST NEVER launch servers, bind sockets, or run preview services on port `8080`.
2. **Designated Local Port**:
   - The primary local preview port for ScamShield AI is **`5050`** (fallback: `5055`).
   - Default local server command: `python tests/local_server.py` (serves extensionless production routes on port `5050`; fallback: `python -m http.server 5050`).
3. **Local Deployment URLs**:
   - Primary: `http://localhost:5050/`

---

## 📰 Rule 8: AdSense High-Value Editorial Depth & YMYL E-E-A-T Mandate
1. **Editorial Inventory & 100% Unique Word-Count Minimums**:
   - The platform must maintain at least **18 comprehensive investigative guides** (`guide-*.html`), each containing a minimum of **850 unique words** inside `<main>` with **zero duplicated boilerplate paragraphs** ($\ge 120$ chars repeated across 3+ pages) and **$< 15\%$ pairwise 5-word shingle overlap** between any two guides.
   - Every interactive tool and editorial trust page (`family-safe-word.html`, `quiz.html`, `incident-response.html`, `how-we-score.html`, `about.html`, `contact.html`, `editorial-policy.html`) must contain a minimum of **600 unique words** inside `<main>`.
2. **Non-Templated Headlines & Meta Description Bounds**:
   - Article titles (`<title>`, `<h1>`) must use distinct, investigative headlines; repetitive boilerplate prefixes such as `"The 2026 Guide to..."` are strictly prohibited.
   - Every published page's `<meta name="description">` must be unique and strictly between **120 and 158 characters** (preventing Google/Bing SEO truncation warnings).
3. **Zero Blank-State Tools on Initial Load**:
   - Interactive analysis tools must pre-render substantive reference output in static HTML on initial load (`#sampleForensicPreview` and `#threatCardsGrid` in `index.html`) so crawlers and reviewers never encounter an empty tool container.
4. **YMYL E-E-A-T Attribution & Internal Cross-Linking**:
   - Every investigative guide (`guide-*.html`) must include the **Verified YMYL Cybersecurity Research & Editorial Attribution** box (`Hemendra K.` and `Dr. Priyanka Ameta` with primary citations to FBI IC3, FTC, CISA, and NIST SP 800-63B) and a **3-card Related Threat Investigations** cross-linking block.
5. **Objective Editorial Partner CTAs & Zero Placeholder Links**:
   - Partner security recommendations must use objective, educational evaluation labels (no aggressive discount hype such as `"68% Off"` or `"Claim 14-Day Free Trial"` and zero `?ref=scamshield` placeholder parameters).




