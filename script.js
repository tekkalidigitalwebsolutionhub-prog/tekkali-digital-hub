(function() {
    if (window.location.protocol.startsWith('http')) {
        const path = window.location.pathname;
        if (path.endsWith('/index.html')) {
            const clean = path.slice(0, -10) || '/';
            window.history.replaceState(null, '', clean + window.location.search + window.location.hash);
        } else if (path.endsWith('.html')) {
            const clean = path.slice(0, -5);
            window.history.replaceState(null, '', clean + window.location.search + window.location.hash);
        }
    }
})();
// Tekkali Digital & Web Solutions Hub - Main Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Apply Saved Theme
    const savedTheme = localStorage.getItem('tekkali_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // 2. Highlight Active Nav Link automatically based on current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.style.display === 'flex';
            mobileMenu.style.display = isOpen ? 'none' : 'flex';
        });
    }

    // 4. Prefill Contact Form if redirected from Cost Estimator
    const params = new URLSearchParams(window.location.search);
    const estSummary = params.get('estimate');
    const detailsField = document.getElementById('projectDetails');
    if (estSummary && detailsField) {
        detailsField.value = decodeURIComponent(estSummary);
    }

    // 5. Inquiry Form Handler (WhatsApp Redirect)
    const inquiryForm = document.getElementById('projectInquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const type = document.getElementById('projectType').value;
            const budget = document.getElementById('clientBudget').value;
            const details = document.getElementById('projectDetails').value.trim();

            const msg = `*New Project Inquiry - Tekkali Digital Hub*%0A----------------------------------%0A*Name / Business:* ${name}%0A*Phone:* ${phone}%0A*Project Type:* ${type}%0A*Budget:* ${budget}%0A*Requirements:* ${details}`;
            window.open(`https://wa.me/919493583804?text=${msg}`, '_blank');
            inquiryForm.reset();
        });
    }

    // 6. Razorpay Locked Payment Form Handler
    const payForm = document.getElementById('razorpayPayForm');
    if (payForm) {
        payForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const pkg = document.getElementById('modalPackageTitle').dataset.pkg || 'Selected Package';
            const name = document.getElementById('payName').value.trim();
            const email = document.getElementById('payEmail').value.trim();
            const phone = document.getElementById('payPhone').value.trim();
            const shop = document.getElementById('payShop').value.trim();
            const amount = document.getElementById('payAmount').value;

            window.open('https://razorpay.me/@tekkalidigitalandwebsolutions', '_blank');

            const adminMsg = `*Locked Payment Verification Report*%0A----------------------------------%0A*Package:* ${pkg}%0A*Client Name:* ${name}%0A*Shop / Business:* ${shop}%0A*Phone:* ${phone}%0A*Email:* ${email}%0A*Locked Amount:* ₹${amount}%0A*Terms Accepted:* Yes (24-Hour Advance Refund Policy)`;
            setTimeout(() => {
                window.open(`https://wa.me/919493583804?text=${adminMsg}`, '_blank');
                closeModal('checkoutModal');
                payForm.reset();
            }, 900);
        });
    }
});

// Theme Toggle
function toggleTheme() {
    const htmlTag = document.documentElement;
    const current = htmlTag.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlTag.setAttribute('data-theme', next);
    localStorage.setItem('tekkali_theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.innerText = theme === 'dark' ? '🌙' : '☀️';
}

// FAQ Accordion
function toggleFaq(el) {
    const item = el.parentElement;
    item.classList.toggle('active');
    const icon = el.querySelector('span');
    if (icon) icon.innerText = item.classList.contains('active') ? '−' : '+';
}

// Interactive Cost Estimator
function calculateEstimate() {
    const typeEl = document.getElementById('estType');
    if (!typeEl) return;

    const typeVal = Number(typeEl.value);
    const pagesVal = Number(document.getElementById('estPages').value);
    const addonsVal = Number(document.getElementById('estAddons').value);
    const supportVal = Number(document.getElementById('estSupport').value);

    const total = typeVal + pagesVal + addonsVal + supportVal;
    document.getElementById('estTotalDisplay').innerText = `₹${total.toLocaleString('en-IN')}`;

    let timeline = '7–10 Business Days';
    if (total > 30000) timeline = '15–25 Business Days';
    if (total > 45000) timeline = '30–40 Business Days';
    document.getElementById('estTimeline').innerText = `Estimated Delivery: ${timeline}`;
}

function proceedWithEstimate() {
    const total = document.getElementById('estTotalDisplay').innerText;
    const typeSelect = document.getElementById('estType');
    const typeText = typeSelect.options[typeSelect.selectedIndex].text;
    const summary = encodeURIComponent(`Cost Estimator Selection: ${typeText} | Estimated Total: ${total}`);
    window.location.href = `contact.html?estimate=${summary}`;
}

// Checkout Modal Controls
function openCheckoutModal(packageName, amount) {
    const modal = document.getElementById('checkoutModal');
    const titleEl = document.getElementById('modalPackageTitle');
    const amountEl = document.getElementById('payAmount');

    if (titleEl) {
        titleEl.innerText = `Secure Checkout: ${packageName}`;
        titleEl.dataset.pkg = packageName;
    }
    if (amountEl) amountEl.value = amount;
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Portfolio Category Filter
function filterPortfolio(category, btnEl) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('btn-primary'));
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.add('btn-outline'));
    btnEl.classList.remove('btn-outline');
    btnEl.classList.add('btn-primary');

    document.querySelectorAll('.portfolio-item').forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}
