// Nav scroll border
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// Mobile nav menu
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');
function closeMenu() {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
// close after tapping a link, or when tapping outside the nav
navMenu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('click', (e) => {
  if (nav.classList.contains('open') && !nav.contains(e.target)) closeMenu();
});

// Counter animation — ease-out cubic
function countUp(el, target, duration) {
  const start = performance.now();
  const fmt = (n) => Math.floor(n).toLocaleString('en-IN');
  (function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt(ease * target);
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}

// Fire counters when stats enter view (stats-ticker only exists on index.html)
const statsEl = document.getElementById('stats-ticker');
if (statsEl) {
  let counted = false;
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      countUp(document.getElementById('s-rev'),   84320, 1800);
      countUp(document.getElementById('s-sales'),  1247,  1600);
      countUp(document.getElementById('s-sku'),     892,  1400);
    }
  }, { threshold: 0.4 }).observe(statsEl);
}

// Contact form submission (contact-form only exists on index.html)
const contactForm = document.getElementById('contact-form');
const cfSubmit    = document.getElementById('cf-submit');
const cfStatus    = document.getElementById('cf-status');
const APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbxkP34rnMkmx9lzefeQh6ngo39kTa_C52g9dzQy0CEyHxdvsRVJB2islV07HJmnV8zs/exec';

if (contactForm) {
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name     = document.getElementById('cf-name').value.trim();
  const phone    = document.getElementById('cf-phone').value.trim();
  const altPhone = document.getElementById('cf-altphone').value.trim();
  const message  = document.getElementById('cf-message').value.trim();

  if (!name || !phone || !message) {
    cfStatus.className = 'form-status form-status--err';
    cfStatus.textContent = 'Please fill in your name, phone, and message.';
    return;
  }

  cfSubmit.disabled = true;
  cfSubmit.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 0.9s linear infinite"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg> Sending…';
  cfStatus.className = 'form-status';
  cfStatus.textContent = '';

  const body = new URLSearchParams({ Name: name, Phone: phone, AltPhone: altPhone, Message: message });
  try {
    await fetch(APPS_SCRIPT, { method: 'POST', mode: 'no-cors', body });
    cfStatus.className = 'form-status form-status--ok';
    cfStatus.textContent = '✓ Message sent! We\'ll get back to you within one business day.';
    contactForm.reset();
  } catch {
    cfStatus.className = 'form-status form-status--err';
    cfStatus.textContent = 'Something went wrong. Please try again or reach out directly.';
  } finally {
    cfSubmit.disabled = false;
    cfSubmit.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send message';
  }
});
}

// Show-all-features toggle (feat-toggle only exists on index.html)
const featToggle = document.getElementById('feat-toggle');
const featPanel  = document.getElementById('feat-more-panel');
if (featToggle && featPanel) {
  let open = false;
  const featTxt = featToggle.querySelector('.feat-toggle-txt');
  // Count from the panel itself so the label can't drift from the list.
  const closedLabel = `Show all ${featPanel.querySelectorAll('.fmini').length} features`;
  featTxt.textContent = closedLabel;
  featToggle.addEventListener('click', () => {
    open = !open;
    featToggle.setAttribute('aria-expanded', String(open));
    featTxt.textContent = open ? 'Show less' : closedLabel;
    featToggle.classList.toggle('is-open', open);
    featPanel.classList.toggle('open', open);
    if (open) {
      featPanel.style.maxHeight = featPanel.scrollHeight + 'px';
      featPanel.querySelectorAll('.fmini').forEach(el => el.classList.add('on'));
    } else {
      featPanel.style.maxHeight = featPanel.scrollHeight + 'px';
      requestAnimationFrame(() => { featPanel.style.maxHeight = '0px'; });
    }
  });
  featPanel.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'max-height' && open) featPanel.style.maxHeight = 'none';
  });
}

// Billing cycle toggle (pricing.html only)
const billingToggle = document.querySelector('.billing-toggle');
if (billingToggle) {
  const periodMonths = { quarterly: 3, half_yearly: 6, annual: 12 };
  const tierCards = document.querySelectorAll('.tier-card[data-monthly]');

  function applyPeriod(period) {
    tierCards.forEach(card => {
      const monthly = Number(card.dataset.monthly);
      const priceEl = card.querySelector('.tier-price');
      const noteEl = card.querySelector('.tier-billed-note');
      const saveEl = card.querySelector('.tier-save');

      if (period === 'monthly') {
        priceEl.textContent = '₹' + monthly.toLocaleString('en-IN');
        noteEl.textContent = 'billed monthly';
        saveEl.textContent = 'Save 0%';
        return;
      }

      const months = periodMonths[period];
      const total = Number(card.dataset[period]);
      const perMonth = Math.round(total / months);
      const fullPrice = monthly * months;
      const savePct = Math.round((fullPrice - total) / fullPrice * 100);
      const frequency = period === 'annual' ? 'annually' : `every ${months} months`;

      priceEl.textContent = '₹' + perMonth.toLocaleString('en-IN');
      noteEl.textContent = `₹${total.toLocaleString('en-IN')} billed ${frequency}`;
      saveEl.textContent = `Save ${savePct}%`;
    });
  }

  billingToggle.querySelectorAll('button[data-period]').forEach(btn => {
    btn.addEventListener('click', () => {
      billingToggle.querySelectorAll('button[data-period]').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      applyPeriod(btn.dataset.period);
    });
  });
}

// ── Screenshot tabs (index.html only: the shop and café galleries) ─────────
// With scripting off every panel shows stacked; with it, one tab at a time.
document.querySelectorAll('.demo').forEach((demo) => {
  const tabs = [...demo.querySelectorAll('.demo-tab')];
  const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
  if (!tabs.length || panels.includes(null)) return;
  const showTab = (i, focus) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(i));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); showTab((i + d + tabs.length) % tabs.length, true); }
    });
  });
  showTab(0);
});

// ── Business type tabs (index.html #setup) ─────────────────────────────────
// Each block names the types it belongs to in data-for; one type shows at a
// time. The tab ids are the type slugs, so index.html#cafe-bar (linked from the
// other pages) and the hero chips land on that type.
const bizSection = document.getElementById('setup');
if (bizSection) {
  const tabs = [...bizSection.querySelectorAll('.biz-tab')];
  const panel = document.getElementById('biz-panel');
  const blocks = [...panel.querySelectorAll('[data-for]')];
  const types = tabs.map(t => t.dataset.type);
  const showType = (type, focus) => {
    tabs.forEach((t) => {
      const on = t.dataset.type === type;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) { panel.setAttribute('aria-labelledby', t.id); if (focus) t.focus(); }
    });
    blocks.forEach((b) => { b.hidden = !b.dataset.for.split(' ').includes(type); });
    bizSection.dataset.type = type;
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      showType(t.dataset.type);
      history.replaceState(null, '', '#' + t.dataset.type);
      // Switching from deep in a long panel: bring the new type's start up
      // under the sticky tab row, and keep the chosen tab in view on a phone.
      const bar = t.parentElement, barBottom = bar.getBoundingClientRect().bottom;
      const top = panel.getBoundingClientRect().top;
      if (top < barBottom) window.scrollTo({ top: window.scrollY + top - barBottom - 8, behavior: 'smooth' });
      bar.scrollTo({ left: t.offsetLeft - bar.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' });
    });
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; showType(n.dataset.type, true); history.replaceState(null, '', '#' + n.dataset.type); }
    });
  });
  const fromHash = () => { const h = location.hash.slice(1); if (types.includes(h)) { showType(h); return true; } return false; };
  if (!fromHash()) showType(types[0]);
  window.addEventListener('hashchange', fromHash);
}

// ── Spreadsheet comparison: first four rows on phones (index.html) ─────────
// The CSS hides rows 5+ only below 48rem, so on wider screens the class is
// harmless and the button is hidden.
const compareWrap = document.getElementById('compare-vs');
const compareToggle = document.getElementById('compare-toggle');
if (compareWrap && compareToggle) {
  const rows = compareWrap.querySelectorAll('tbody tr').length;
  const txt = compareToggle.querySelector('.compare-toggle-txt');
  const closedLabel = `Show ${rows - 4} more`;
  txt.textContent = closedLabel;
  compareWrap.classList.add('is-collapsed');
  compareToggle.addEventListener('click', () => {
    const open = compareWrap.classList.toggle('is-collapsed') === false;
    compareToggle.setAttribute('aria-expanded', String(open));
    compareToggle.classList.toggle('is-open', open);
    txt.textContent = open ? 'Show less' : closedLabel;
    if (!open) compareWrap.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
}

// Scroll reveal — visible by default; only hidden once `.js` is present (see the
// inline bootstrap script at the top of <body>), so the page is complete with
// scripting off (gate 62).
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-in');
      revealIO.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });
// The hero is above the fold, so it fades in on load rather than waiting on the
// observer: on phones .hero-copy is taller than the space left under the invoice,
// never reaches the 8% threshold, and sat blank until the page was scrolled.
const heroReveals = document.querySelectorAll('.hero [data-reveal]');
requestAnimationFrame(() => requestAnimationFrame(() => {
  heroReveals.forEach((el) => el.classList.add('is-in'));
}));
document.querySelectorAll('[data-reveal]').forEach((el) => {
  if (!el.closest('.hero')) revealIO.observe(el);
});
