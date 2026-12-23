GITHUB PAGES — DEPLOYMENT INSTRUCTIONS
1. Keep a backup of the existing repository or create a branch before changing it.
2. Extract the release. The site/ folder contains all complete, individually named replacement files.
3. Upload the CONTENTS of site/ to the configured GitHub Pages publishing directory (repository root or /docs). Do not upload the outer upgrade or deployment folders. Preserve existing CNAME, DNS, domain settings, and existing files not in the package. .nojekyll is included for a plain static Pages site; omit it if your existing build relies on Jekyll.
4. In repository Settings > Pages, keep the existing publish source. Confirm the existing custom domain and Enforce HTTPS. Review and commit changes, then check the deployment workflow.
5. Verify index, pricing, estimator, products, portfolio, about, contact, POS, all mobile navigation, light theme, WhatsApp and the approved-invoice payment portal. Do not submit a payment during ordinary QA.
6. Submit https://www.tekkalidigitalhub.in/sitemap.xml in Search Console after confirming the www host is canonical. The package uses explicit .html URLs so links survive refresh on static hosting.

SECURITY ON GITHUB PAGES
HTML now includes a Content-Security-Policy meta tag. It allows same-origin scripts (inline JS was removed), Google Fonts and Unsplash images; inline styles remain permitted because legacy HTML uses them. A meta referrer policy is also supplied. GitHub Pages does not provide custom per-site HTTP headers through _headers, vercel.json or .htaccess. CSP frame-ancestors, HSTS, X-Frame-Options and other HTTP-only controls cannot be set via this meta tag. Use an appropriately configured reverse proxy or migrate hosting if those headers are required. No DNS or hosting setting has been changed by this release.

CHECKS
Static verification confirmed all 14 navigable HTML pages, exactly one main and H1 each, correct local href/src targets, no inline event handlers, and a valid 14-URL sitemap. JavaScript mock-DOM checks passed for matcher, cost estimator, light/dark state, proposal amount/route and POS billing/reset. Actual updated-site visual QA and real-device tests could not run because local Chromium was unavailable. Updated PageSpeed and header results need live re-testing after deployment.
