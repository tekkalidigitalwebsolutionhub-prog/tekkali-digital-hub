TEKKALI DIGITAL & WEB SOLUTIONS HUB — WEBSITE UPGRADE
23 December 2026

INSTALLATION
1. BACK UP the existing hosting files, redirects and settings before changing anything.
2. Extract this ZIP. Open the site folder with VS Code.
3. Preview with a static local web server (e.g. VS Code Live Server, or python -m http.server 8080 inside site).
4. Review each page, compare with the current live website, and confirm business terms and all public marketing claims.
5. Upload the CONTENTS of site/ to the existing document root (normally public_html, or the root of your static hosting repository). Do not upload the surrounding ZIP structure or deployment/ as site content. Keep the current domain, DNS, and existing redirects/config.
6. Verify https://www.tekkalidigitalhub.in/ and all linked .html paths after deployment. If your host uses extensionless canonical URLs, align canonical and sitemap URLs with that configuration. Re-submit sitemap.xml in Google Search Console.
7. Follow GITHUB-PAGES-README.txt. GitHub Pages does not support these custom HTTP header files; the deployment/ folder contains optional examples only for alternative hosting.
8. Retest mobile and desktop Google PageSpeed Insights. Prior Lighthouse scores were from the previous live version; they are not verification of this update.

WHAT CHANGED
- Restored local logo and founder photo using the provided WebP files, normalized duplicated upload filenames, and preserved Google verification.
- Repaired malformed Markdown-formatted URLs in HTML and robots/sitemap.
- Added main landmarks, semantic FAQ buttons, mobile menu labels, visible focus states, reduced-motion rules, theme contrast styles, and improved responsive sizing.
- Fixed institutional package recommendation precedence, retained all 11 price tiers, and labeled enterprise estimate timing as subject to discovery.
- Pricing selection now requests a proposal rather than prompting full immediate payment; the existing Razorpay payment portal is still available for separately approved invoices. The public site does NOT verify payments or create payment orders.
- Added a Products page with POS sandbox, rentals portfolio and a clearly labeled proposed neutral public-office product. No production public-office backend has been built.
- Removed invented competitor speed comparisons and retained only the observed original-site PageSpeed scores with their date and caveat.
- Moved inline script and event handlers into JS and provided security configuration examples.
- Clarified client ownership language and WhatsApp/payment privacy disclosure; confirm these drafts with the business owner and legal counsel. Existing refund policy remains subject to review. No legal compliance certification is provided.
- Existing source files were not overwritten and no live hosting changes were made.

LIMITATIONS
GitHub Pages is the hosting provider. HTML CSP protection is included; custom HTTP security headers are not active. See GITHUB-PAGES-README.txt. This is a static site, not a server or a database system. External links, live payment settlement, WhatsApp delivery, data compliance, post-deployment metrics and penetration testing require separate checks. A browser runtime was unavailable in this workspace, so the included checks are static/JavaScript-level, not a full visual or device QA. Actual hosting-level behavior and website performance must be tested after deployment.
