(function () {
    'use strict';

    var STORAGE_KEY = 'tekkali_theme';
    var WA_NUMBER = '919493583804';
    

    function buildGraphicDataUri(title, subtitle, c1, c2) {
        var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">' +
            '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + c1 + '"/>' +
            '<stop offset="100%" stop-color="' + c2 + '"/>' +
            '</linearGradient></defs>' +
            '<rect width="800" height="420" fill="url(#g)"/>' +
            '<circle cx="700" cy="80" r="140" fill="rgba(255,255,255,0.07)"/>' +
            '<circle cx="110" cy="360" r="110" fill="rgba(255,255,255,0.06)"/>' +
            '<rect x="48" y="48" width="215" height="32" rx="16" fill="rgba(255,255,255,0.16)"/>' +
            '<text x="155" y="69" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">TEKKALI DIGITAL HUB</text>' +
            '<text x="48" y="235" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="34" font-weight="800" fill="#ffffff">' + title + '</text>' +
            '<text x="48" y="278" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="18" font-weight="500" fill="rgba(255,255,255,0.86)">' + subtitle + '</text>' +
            '</svg>';
        return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function applyFallbackArt(imgEl) {
        if (!imgEl || imgEl.dataset.artApplied === '1') return;
        if (imgEl.closest('.tdh-brand') || imgEl.closest('.tdh-portrait-frame')) return;
        imgEl.dataset.artApplied = '1';
        var label = (imgEl.getAttribute('alt') || 'Digital Engineering Solution').slice(0, 34).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        var palettes = [
            ['#1e3a8a', '#070b14'],
            ['#065f46', '#070b14'],
            ['#1d4ed8', '#1e1b4b'],
            ['#0f766e', '#090d16']
        ];
        var pick = palettes[label.length % palettes.length];
        imgEl.src = buildGraphicDataUri(label, 'Custom Web & Enterprise Software Architecture', pick[0], pick[1]);
    }

    document.addEventListener('error', function (ev) {
        if (ev.target && ev.target.tagName === 'IMG') {
            applyFallbackArt(ev.target);
        }
    }, true);

    function syncThemeIcon(mode) {
        var btn = document.getElementById('themeToggleBtn');
        if (btn) {
            btn.textContent = mode === 'dark' ? '🌙' : '☀️';
            btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
    }

    function injectMobileDock() {
        if (document.querySelector('.tdh-mobile-dock')) return;
        var dock = document.createElement('nav');
        dock.className = 'tdh-mobile-dock';
        dock.setAttribute('aria-label', 'Quick Mobile Contact Bar');
        dock.innerHTML =
            '<a href="tel:+919493583804">📞 Call Now</a>' +
            '<a href="https://wa.me/' + WA_NUMBER + '?text=Hello%20Tekkali%20Digital%20Web%20Solutions%20Hub,%20I%20want%20to%20build%20a%20website." target="_blank" rel="noopener" class="dock-wa">💬 WhatsApp</a>' +
            '<a href="pricing.html" class="dock-quote">⚡ Packages</a>';
        document.body.appendChild(dock);
    }

    window.toggleTheme = function () {
        var root = document.documentElement;
        var current = root.getAttribute('data-theme') || 'dark';
        var next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (err) {}
        syncThemeIcon(next);
    };

    window.toggleFaq = function (triggerEl) {
        var box = triggerEl.parentElement;
        box.classList.toggle('is-open');
        triggerEl.setAttribute('aria-expanded', String(box.classList.contains('is-open')));
        var marker = triggerEl.querySelector('span');
        if (marker) {
            marker.textContent = box.classList.contains('is-open') ? '−' : '+';
        }
    };

    window.runPackageMatcher = function () {
        var bizEl = document.getElementById('quizBizType');
        var goalEl = document.getElementById('quizMainGoal');
        var scaleEl = document.getElementById('quizScale');
        if (!bizEl || !goalEl || !scaleEl) return;

        var biz = bizEl.value;
        var goal = goalEl.value;
        var scale = scaleEl.value;

        var title = 'Studio & Local Business Starter — ₹12,500+';
        var desc = 'Fast mobile-first showcase website with photo/video galleries, Google Maps pin, and one-tap WhatsApp booking (7–10 day launch).';
        var price = 12500;

        if (scale === 'institutional') {
            title = 'Institutional / Multi-State Ecosystem — ₹18,00,000 to ₹80,00,000+';
            desc = 'Multi-tenant, institutional or multi-state architecture. Select the exact scope and delivery milestones with the engineering team.';
            price = 1800000;
        } else if (scale === 'enterprise' || goal === 'erp') {
            title = 'Full-Fledged Web & ERP Suite — ₹3,25,000+';
            desc = 'Multi-role cloud platform with custom dashboards, automated billing, inventory tracking, and payment gateway integration.';
            price = 325000;
        } else if (goal === 'corporate' || scale === 'corporate') {
            title = 'Standard Corporate Portal — ₹2,50,000';
            desc = '10–18 page structured corporate website with custom admin CMS panel, technical SEO, and inquiry routing.';
            price = 250000;
        } else if (goal === 'ecommerce') {
            title = 'Dynamic E-Commerce & Catalog Portal — ₹1,50,000';
            desc = 'Full product catalog with search filters, cart checkout, Razorpay/UPI gateway, and admin stock manager.';
            price = 150000;
        } else if (goal === 'pos') {
            title = 'Website + Smart Mobile POS Suite — ₹99,000';
            desc = 'Custom business website paired with computerless mobile POS billing, expiry alerts, and instant WhatsApp receipts.';
            price = 99000;
        } else if (goal === 'booking') {
            title = 'Dynamic Business & Booking Site — ₹45,000';
            desc = '6–10 page custom site with appointment/member inquiry flow, fee reminders, and local Google SEO boost.';
            price = 45000;
        } else if (biz === 'growth' || goal === 'multipage') {
            title = 'Multi-Page Growth Website — ₹35,000';
            desc = '5–7 page branded website with service/course catalog, Google Business Profile setup, and WhatsApp lead routing.';
            price = 35000;
        } else if (biz === 'standard') {
            title = '4–5 Page Local Business Website — ₹25,000';
            desc = 'Dedicated Home, About, Services, Gallery, and Contact pages built for fast 4G/5G loading and local Google indexing.';
            price = 25000;
        }

        document.getElementById('quizMatchTitle').textContent = title;
        document.getElementById('quizMatchDesc').textContent = desc;

        var waBtn = document.getElementById('quizWaBtn');
        if (waBtn) {
            var msg = encodeURIComponent('Hello Tekkali Digital Web Solutions Hub, I used the 30-Second Package Matcher. Recommended Plan: ' + title);
            waBtn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + msg;
        }

        var bookBtn = document.getElementById('quizBookBtn');
        if (bookBtn) {
            bookBtn.dataset.plan = title;
            bookBtn.dataset.price = String(price);
        }
    };

    window.calculateEstimate = function () {
        var baseEl = document.getElementById('estType');
        if (!baseEl) return;

        var base = Number(baseEl.value) || 0;
        var pages = Number(document.getElementById('estPages').value) || 0;
        var addons = Number(document.getElementById('estAddons').value) || 0;
        var support = Number(document.getElementById('estSupport').value) || 0;
        var total = base + pages + addons + support;

        document.getElementById('estTotalDisplay').textContent = '₹' + total.toLocaleString('en-IN');

        var days = '7–10 Business Days';
        if (base >= 1800000) {
            days = 'Custom milestone schedule after discovery';
        } else if (total >= 250000) {
            days = '20–30 Business Days';
        } else if (total > 25000) {
            days = '12–18 Business Days';
        }
        document.getElementById('estTimeline').textContent = 'Estimated Delivery: ' + days;
    };

    window.proceedWithEstimate = function () {
        var total = document.getElementById('estTotalDisplay').textContent;
        var select = document.getElementById('estType');
        var label = select.options[select.selectedIndex].text;
        var query = encodeURIComponent('Cost Estimator Selection: ' + label + ' | Estimated Total: ' + total);
        window.location.href = 'contact.html?estimate=' + query;
    };

    var modalReturnFocus = null;
    window.openCheckoutModal = function (planName, amount) {
        var modal = document.getElementById('checkoutModal');
        var heading = document.getElementById('modalPackageTitle');
        var amountDisplay = document.getElementById('proposalAmount');
        var proposalLink = document.getElementById('proposalLink');
        if (!modal || !heading || !proposalLink) return;
        modalReturnFocus = document.activeElement;
        heading.textContent = 'Request a proposal: ' + planName;
        amountDisplay.textContent = '₹' + Number(amount).toLocaleString('en-IN') + ' (starting estimate)';
        proposalLink.href = 'contact.html?estimate=' + encodeURIComponent('Proposal request: ' + planName);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        modal.querySelector('[data-action="close"]').focus();
    };

    window.closeModal = function (id) {
        var modal = document.getElementById(id);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
            if (modalReturnFocus) modalReturnFocus.focus();
        }
    };

    window.filterPortfolio = function (tag, activeBtn) {
        var buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach(function (btn) {
            btn.classList.remove('btn-solid');
            btn.classList.add('btn-ghost');
        });
        activeBtn.classList.remove('btn-ghost');
        activeBtn.classList.add('btn-solid');

        var cards = document.querySelectorAll('.portfolio-item');
        cards.forEach(function (card) {
            var match = tag === 'all' || card.dataset.category === tag;
            card.style.display = match ? 'flex' : 'none';
        });
    };

    document.addEventListener('DOMContentLoaded', function () {
        var saved = 'dark';
        try {
            saved = localStorage.getItem(STORAGE_KEY) || 'dark';
        } catch (err) {}
        document.documentElement.setAttribute('data-theme', saved);
        syncThemeIcon(saved);
        injectMobileDock();

        document.querySelectorAll('img').forEach(function (img) {
            if (img.complete && img.naturalWidth === 0) {
                applyFallbackArt(img);
            }
        });

        var currentSlug = (window.location.pathname.split('/').pop() || 'index').replace(/\.html$/i, '').toLowerCase();
        document.querySelectorAll('.tdh-nav a, .tdh-drawer a').forEach(function (anchor) {
            var linkHref = (anchor.getAttribute('href') || '').split('#')[0];
            var linkSlug = linkHref.replace(/\.html$/i, '').toLowerCase();
            if (linkSlug && linkSlug === currentSlug) {
                anchor.classList.add('is-current');
                anchor.setAttribute('aria-current','page');
            }
        });

        var burger = document.getElementById('menuToggle');
        var drawer = document.getElementById('mobileMenu');
        if (burger && drawer) {
            burger.addEventListener('click', function () {
                var opened = drawer.style.display !== 'flex';
                drawer.style.display = opened ? 'flex' : 'none';
                burger.setAttribute('aria-expanded',String(opened));
            });
        }

        var searchParams = new URLSearchParams(window.location.search);
        var estimateNote = searchParams.get('estimate');
        var detailsBox = document.getElementById('projectDetails');
        if (estimateNote && detailsBox) {
            detailsBox.value = estimateNote.slice(0,1800);
        }

        var inquiryForm = document.getElementById('projectInquiryForm');
        if (inquiryForm) {
            inquiryForm.addEventListener('submit', function (ev) {
                ev.preventDefault();
                var client = document.getElementById('clientName').value.trim();
                var phone = document.getElementById('clientPhone').value.trim();
                var service = document.getElementById('projectType').value;
                var budget = document.getElementById('clientBudget').value;
                var notes = document.getElementById('projectDetails').value.trim();

                var text = '*New Project Inquiry - Tekkali Digital Hub*%0A' +
                    '----------------------------------%0A' +
                    '*Name / Business:* ' + encodeURIComponent(client) + '%0A' +
                    '*Phone:* ' + encodeURIComponent(phone) + '%0A' +
                    '*Solution:* ' + encodeURIComponent(service) + '%0A' +
                    '*Investment Tier:* ' + encodeURIComponent(budget) + '%0A' +
                    '*Scope Notes:* ' + encodeURIComponent(notes);

                window.open('https://wa.me/' + WA_NUMBER + '?text=' + text, '_blank', 'noopener,noreferrer');
            });
        }

        document.addEventListener('click', function (ev) {
            var el = ev.target.closest('[data-action]');
            if (!el || el.tagName === 'SELECT') return;
            switch(el.dataset.action){
              case 'theme': window.toggleTheme(); break;
              case 'faq': window.toggleFaq(el); break;
              case 'filter': window.filterPortfolio(el.dataset.filter, el); break;
              case 'proposal': window.openCheckoutModal(el.dataset.plan, Number(el.dataset.price)); break;
              case 'close': window.closeModal('checkoutModal'); break;
              case 'estimate-proposal': window.proceedWithEstimate(); break;
              case 'pos-add': window.addPosItem(); break;
              case 'pos-reset': window.clearPosBill(); break;
            }
        });
        document.addEventListener('change', function (ev) {
            if (ev.target.dataset.action === 'matcher') window.runPackageMatcher();
            if (ev.target.dataset.action === 'estimate') window.calculateEstimate();
        });
        document.addEventListener('keydown', function (ev) {
            var modal = document.getElementById('checkoutModal');
            if (modal && modal.style.display === 'block') {
                if (ev.key === 'Escape') window.closeModal('checkoutModal');
                if (ev.key === 'Tab') {
                    var items = Array.from(modal.querySelectorAll('button, a[href]'));
                    if (ev.shiftKey && document.activeElement === items[0]) { ev.preventDefault(); items[items.length-1].focus(); }
                    else if (!ev.shiftKey && document.activeElement === items[items.length-1]) { ev.preventDefault(); items[0].focus(); }
                }
            }
            if (ev.key === 'Escape' && drawer && burger && drawer.style.display === 'flex') {
                drawer.style.display = 'none'; burger.setAttribute('aria-expanded','false'); burger.focus();
            }
        });
        document.querySelectorAll('img').forEach(function (img) {
          if (img.closest('.tdh-brand') || img.closest('.tdh-portrait-frame')) return;
          img.addEventListener('error', function(){ applyFallbackArt(img); }, {once:true});
        });
        window.runPackageMatcher();
        window.calculateEstimate();
        window.addEventListener('click', function (ev) {
            if (ev.target.classList && ev.target.classList.contains('tdh-modal')) {
                window.closeModal(ev.target.id);
            }
        });
    });
})();

/* TDH Corporate Mobile Navigation */

document.addEventListener('DOMContentLoaded', function () {

    var burger = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileMenu');

    if (!burger || !drawer) return;

    var backdrop = document.createElement('div');
    backdrop.className = 'tdh-menu-backdrop';
    backdrop.hidden = true;
    document.body.appendChild(backdrop);

    var heading = document.createElement('div');
    heading.className = 'tdh-menu-heading';

    var title = document.createElement('span');
    title.textContent = 'TDH Navigation';

    var closeBtn = document.createElement('button');
    closeBtn.className = 'tdh-menu-close';
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close menu');

    heading.appendChild(title);
    heading.appendChild(closeBtn);
    drawer.prepend(heading);

    function syncMenu() {
        var opened = drawer.style.display === 'flex'
            && window.innerWidth <= 1200;

        document.body.classList.toggle('tdh-menu-open', opened);
        backdrop.hidden = !opened;
        burger.setAttribute('aria-expanded', String(opened));
    }

    function closeMenu() {
        drawer.style.display = 'none';
        syncMenu();
        burger.focus();
    }

    burger.addEventListener('click', function () {
        syncMenu();

        if (drawer.style.display === 'flex') {
            closeBtn.focus();
        }
    });

    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);

    drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            syncMenu();
        }

        if (event.key === 'Tab' &&
            document.body.classList.contains('tdh-menu-open')) {

            var items = drawer.querySelectorAll('a[href], button');
            var first = items[0];
            var last = items[items.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1200) {
            drawer.style.display = 'none';
        }
        syncMenu();
    });

    syncMenu();
});

