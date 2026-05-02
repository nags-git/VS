/* =========================================================================
   Portal chrome — injects the consistent top nav, sub-nav, and footer
   across all credit/portal pages.

   Usage:
   <header data-portal-nav data-current="credit"></header>
   <nav data-portal-subnav data-current="dashboard"></nav>
   <footer data-portal-footer></footer>

   data-current values:
     portal-nav   → portal | credit | benefits | debts | events | plus
     portal-subnav → dashboard | credit | debts | report | protection
   ========================================================================= */

(() => {
  const VS_MARK = `<svg viewBox="0 0 67 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44.3561 21.6433L33.1255 38.6858L11.5864 6.22082H19.1681L33.0682 27.2548L36.7909 21.6828L36.8026 21.6141L22.4924 0H0L33.0488 50L51.8587 21.6299L41.6796 6.22082H54.549L51.913 10.2778L55.6181 15.9019L66.1354 0H30.0935L44.3561 21.6433Z" fill="currentColor"/></svg>`;

  const navHtml = (current) => `
    <header class="portal-nav">
      <nav class="portal-nav__inner" aria-label="Primary">
        <a href="portal.html" class="portal-nav__brand" aria-label="Veteran Strong home">
          <span class="portal-nav__brand-row">
            <span class="portal-nav__brand-mark" aria-hidden="true">${VS_MARK}</span>
            <span class="portal-nav__brand-word">Veteran Strong</span>
          </span>
          <span class="portal-nav__brand-tag">
            <span class="portal-nav__brand-tag-faint">Powered by</span>
            <span class="portal-nav__brand-tag-strong">Fox Nation</span>
          </span>
        </a>
        <div class="portal-nav__links" role="list">
          <a class="portal-nav__link${current === 'portal' ? ' portal-nav__link--active' : ''}" href="portal.html"${current === 'portal' ? ' aria-current="page"' : ''}>Dashboard</a>
          <a class="portal-nav__link${current === 'credit' ? ' portal-nav__link--active' : ''}" href="dashboard.html"${current === 'credit' ? ' aria-current="page"' : ''}>Your Credit</a>
          <a class="portal-nav__link${current === 'benefits' ? ' portal-nav__link--active' : ''}" href="all-benefits.html"${current === 'benefits' ? ' aria-current="page"' : ''}>All Benefits</a>
          <a class="portal-nav__link${current === 'debit' ? ' portal-nav__link--active' : ''}" href="strong-debit.html"${current === 'debit' ? ' aria-current="page"' : ''}>Strong Debit</a>
          <a class="portal-nav__link${current === 'events' ? ' portal-nav__link--active' : ''}" href="#"${current === 'events' ? ' aria-current="page"' : ''}>Events</a>
          <a class="portal-nav__link${current === 'plus' ? ' portal-nav__link--active' : ''}" href="vs-plus.html"${current === 'plus' ? ' aria-current="page"' : ''}>Veteran Strong Plus</a>
        </div>
        <div class="portal-nav__right">
          <button type="button" class="portal-nav__icon-btn" aria-label="Notifications">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <path d="M6 9 C6 5.7 8.7 3 12 3 C15.3 3 18 5.7 18 9 V13 L20 16 H4 L6 13 Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M10 19 C10 20.1 10.9 21 12 21 C13.1 21 14 20.1 14 19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
          </button>
          <button type="button" class="portal-nav__icon-btn" aria-label="Messages">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <path d="M4 5 H20 V17 H8 L4 21 Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
          </button>
          <div class="portal-nav__account-wrap" data-account-menu>
            <button type="button" class="portal-nav__account" aria-haspopup="true" aria-expanded="false" data-account-toggle>
              <span class="portal-nav__avatar" aria-hidden="true">JJ</span>
              <span class="portal-nav__account-label">Account</span>
              <span class="portal-nav__account-chev" aria-hidden="true">
                <svg viewBox="0 0 12 7" width="12" height="7" fill="none">
                  <path d="M1 1 L6 6 L11 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </button>
            <ul class="portal-nav__account-menu" role="menu" hidden>
              <li role="none"><a href="account.html" class="portal-nav__account-item" role="menuitem">My Account</a></li>
              <li role="none"><a href="contact.html" class="portal-nav__account-item" role="menuitem">Support</a></li>
              <li role="none"><a href="#" class="portal-nav__account-item" role="menuitem">Referral Program</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>`;

  const subNavHtml = (current) => `
    <nav class="portal-subnav" aria-label="Credit sections">
      <div class="portal-subnav__inner">
        <a class="portal-subnav__link${current === 'dashboard' ? ' portal-subnav__link--active' : ''}" href="dashboard.html"${current === 'dashboard' ? ' aria-current="page"' : ''}>Dashboard</a>
        <a class="portal-subnav__link${current === 'credit' ? ' portal-subnav__link--active' : ''}" href="credit.html"${current === 'credit' ? ' aria-current="page"' : ''}>Credit</a>
        <a class="portal-subnav__link${current === 'debts' ? ' portal-subnav__link--active' : ''}" href="debts.html"${current === 'debts' ? ' aria-current="page"' : ''}>Debts</a>
        <a class="portal-subnav__link${current === 'report' ? ' portal-subnav__link--active' : ''}" href="report.html"${current === 'report' ? ' aria-current="page"' : ''}>Report</a>
        <a class="portal-subnav__link${current === 'protection' ? ' portal-subnav__link--active' : ''}" href="protection.html"${current === 'protection' ? ' aria-current="page"' : ''}>Protection</a>
      </div>
    </nav>`;

  const footerHtml = () => `
    <footer class="portal-footer">
      <div class="portal-footer__inner">
        <div class="portal-footer__top">
          <a href="portal.html" class="portal-footer__brand" aria-label="Veteran Strong home">
            <span class="portal-footer__brand-mark" aria-hidden="true">${VS_MARK}</span>
            <span class="portal-footer__brand-word">Veteran Strong</span>
          </a>
          <ul class="portal-footer__social" role="list">
            <li><a href="#" aria-label="Veteran Strong on Facebook"><img src="assets/img/home/footer-social-fb.svg" alt=""></a></li>
            <li><a href="#" aria-label="Veteran Strong on X"><img src="assets/img/home/footer-social-x.svg" alt=""></a></li>
            <li><a href="#" aria-label="Veteran Strong on Instagram"><img src="assets/img/home/footer-social-ig.svg" alt=""></a></li>
            <li><a href="#" aria-label="Veteran Strong on LinkedIn"><img src="assets/img/home/footer-social-li.svg" alt=""></a></li>
            <li><a href="#" aria-label="Veteran Strong on YouTube"><img src="assets/img/home/footer-social-yt.svg" alt=""></a></li>
          </ul>
        </div>
        <span class="portal-footer__divider" aria-hidden="true"></span>
        <div class="portal-footer__bottom">
          <p class="portal-footer__address">
            8160 Maple Lawn Blvd, Suite 300 Fulton, Maryland 20759 |
            <a href="tel:18885382217" class="portal-footer__phone">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M3 3 H6 L7 6 L5 7 A8 8 0 0 0 9 11 L10 9 L13 10 V13 A1 1 0 0 1 12 14 A11 11 0 0 1 2 4 A1 1 0 0 1 3 3 Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
              </svg>
              <span>888-538-2217</span>
            </a>
          </p>
          <div class="portal-footer__legal">
            <p class="portal-footer__copy">
              <span class="portal-footer__copy-strong">Copyright &copy; 2026 Veteran Strong</span>
              <span class="portal-footer__copy-faint"> | All Rights Reserved</span>
            </p>
            <ul class="portal-footer__legal-links" role="list">
              <li><a href="#">Privacy Policy</a></li>
              <li aria-hidden="true">|</li>
              <li><a href="#">Terms of use</a></li>
              <li aria-hidden="true">|</li>
              <li><a href="#">CA Privacy Policy</a></li>
              <li aria-hidden="true">|</li>
              <li><a href="#" class="portal-footer__choices">
                <span class="portal-footer__choices-flag" aria-hidden="true"></span>
                Your Privacy Choices
              </a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>`;

  // Simplified nav for benefit / activation pages — only logo + Account.
  const simpleNavHtml = () => `
    <header class="portal-nav portal-nav--simple">
      <nav class="portal-nav__inner" aria-label="Primary">
        <a href="portal.html" class="portal-nav__brand" aria-label="Veteran Strong home">
          <span class="portal-nav__brand-row">
            <span class="portal-nav__brand-mark" aria-hidden="true">${VS_MARK}</span>
            <span class="portal-nav__brand-word">Veteran Strong</span>
          </span>
        </a>
        <div class="portal-nav__account-wrap" data-account-menu>
          <button type="button" class="portal-nav__account" aria-haspopup="true" aria-expanded="false" data-account-toggle>
            <span class="portal-nav__avatar" aria-hidden="true">JJ</span>
            <span class="portal-nav__account-label">My Account</span>
            <span class="portal-nav__account-chev" aria-hidden="true">
              <svg viewBox="0 0 12 7" width="12" height="7" fill="none">
                <path d="M1 1 L6 6 L11 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </button>
          <ul class="portal-nav__account-menu" role="menu" hidden>
            <li role="none"><a href="account.html" class="portal-nav__account-item" role="menuitem">My Account</a></li>
            <li role="none"><a href="contact.html" class="portal-nav__account-item" role="menuitem">Support</a></li>
            <li role="none"><a href="#" class="portal-nav__account-item" role="menuitem">Referral Program</a></li>
          </ul>
        </div>
      </nav>
    </header>`;

  function inject() {
    document.querySelectorAll('[data-portal-nav]').forEach((el) => {
      const current = el.dataset.current || '';
      const variant = el.dataset.variant || '';
      el.outerHTML = variant === 'simple' ? simpleNavHtml() : navHtml(current);
    });
    document.querySelectorAll('[data-portal-subnav]').forEach((el) => {
      const current = el.dataset.current || '';
      el.outerHTML = subNavHtml(current);
    });
    document.querySelectorAll('[data-portal-footer]').forEach((el) => {
      el.outerHTML = footerHtml();
    });
  }

  function bindAccountMenu() {
    const wrap = document.querySelector('[data-account-menu]');
    if (!wrap) return;
    const toggle = wrap.querySelector('[data-account-toggle]');
    const menu = wrap.querySelector('.portal-nav__account-menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
      wrap.classList.toggle('portal-nav__account-wrap--open', open);
    }

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function init() {
    inject();
    bindAccountMenu();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
