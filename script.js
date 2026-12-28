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

// WhatsApp: put the business number here, digits only with country code
// (e.g. 91XXXXXXXXXX). While it is empty every WhatsApp button stays hidden.
const WHATSAPP_NUMBER = '';
if (WHATSAPP_NUMBER) {
  document.querySelectorAll('[data-whatsapp]').forEach((a) => {
    a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I’d like to know more about RetailFlow for my business.')}`;
    a.hidden = false;
  });
}

// Counts the three actions that matter in Plausible. No personal details are sent.
const track = (name) => { if (window.plausible) window.plausible(name); };
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  if (a.href.startsWith('https://app.retailflow.co.in/demo')) track('Demo');
  else if (a.href.startsWith('https://wa.me/')) track('WhatsApp');
});

// Contact form submission (contact-form only exists on index.html)
const contactForm = document.getElementById('contact-form');
const cfSubmit    = document.getElementById('cf-submit');
const cfStatus    = document.getElementById('cf-status');
const APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbxkP34rnMkmx9lzefeQh6ngo39kTa_C52g9dzQy0CEyHxdvsRVJB2islV07HJmnV8zs/exec';

// 'sent' only when the script's own reply can be read. Apps Script's error pages
// carry no CORS header, so a failure there rejects exactly like a dropped
// connection; so does a script that saves the row but returns nothing. A plain
// GET (which saves nothing) then tells "server reached" from "no connection".
async function sendContact(body) {
  try {
    const res = await fetch(APPS_SCRIPT, { method: 'POST', body });
    return res.ok ? 'sent' : 'failed';
  } catch {
    try {
      await fetch(APPS_SCRIPT, { mode: 'no-cors' });
      return 'unconfirmed';
    } catch {
      return 'failed';
    }
  }
}

// Shows or clears a field's own message; returns the field when it needs fixing.
function markField(id, bad) {
  const input = document.getElementById(id);
  document.getElementById(id + '-err').hidden = !bad;
  if (bad) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  return bad ? input : null;
}

if (contactForm) {
// a message goes away as soon as its field is being corrected
contactForm.addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) markField(e.target.id, false); });
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name     = document.getElementById('cf-name').value.trim();
  const phone    = document.getElementById('cf-phone').value.trim();
  const type     = document.getElementById('cf-type').value;

  const wrong = [
    markField('cf-name', !name),
    markField('cf-phone', phone.replace(/\D/g, '').length < 10),
  ].filter(Boolean);
  if (wrong.length) {
    cfStatus.className = 'form-status';
    cfStatus.textContent = '';
    wrong[0].focus();
    return;
  }

  cfSubmit.disabled = true;
  cfSubmit.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 0.9s linear infinite"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg> Sending…';
  cfStatus.className = 'form-status';
  cfStatus.textContent = '';

  // Same four fields as before: the sheet behind APPS_SCRIPT expects them.
  const body = new URLSearchParams({ Name: name, Phone: phone, AltPhone: '', Message: `Kind of business: ${type}` });
  try {
    const result = await sendContact(body);
    if (result === 'sent') {
      cfStatus.className = 'form-status form-status--ok';
      cfStatus.textContent = '✓ Got it. We’ll be in touch within one business day.';
      contactForm.reset();
      track('Lead');
    } else if (result === 'unconfirmed') {
      // keep what they typed, so sending again is one tap
      cfStatus.textContent = 'Thanks. We couldn’t confirm that your details arrived, so if you don’t hear from us within one business day, please send them again.';
    } else {
      cfStatus.className = 'form-status form-status--err';
      cfStatus.textContent = 'Your details weren’t sent. Check your internet connection and try again.';
    }
  } finally {
    cfSubmit.disabled = false;
    cfSubmit.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Get set up free';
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
  let formTypeChosen = false;
  document.getElementById('cf-type')?.addEventListener('change', () => { formTypeChosen = true; });
  const showType = (type, focus) => {
    tabs.forEach((t) => {
      const on = t.dataset.type === type;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) { panel.setAttribute('aria-labelledby', t.id); if (focus) t.focus(); }
    });
    blocks.forEach((b) => { b.hidden = !b.dataset.for.split(' ').includes(type); });
    bizSection.dataset.type = type;
    // the form starts on the business being looked at, until they choose there
    // themselves (features.html has these tabs but no form)
    const option = document.querySelector(`#cf-type option[data-type="${type}"]`);
    if (option && !formTypeChosen) {
      contactForm.querySelectorAll('#cf-type option').forEach((o) => { o.defaultSelected = o === option; });
      option.selected = true;
    }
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

// The hero bill prints line by line, is stamped, then ticks off stock, GST and
// books. It waits until it is on screen (on a phone it starts below the fold).
const billLive = document.querySelector('.bill-live');
if (billLive) {
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    // Wait for the stamp frames so the stamp never lands unseen, but not for
    // long: on a slow line the bill still prints and gets its mark.
    const frames = new Image();
    frames.src = 'shots/stamp-frames.webp';
    Promise.race([frames.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))])
      .then(() => billLive.classList.add('is-on'));
    // The frames are a large picture; let go of it once the stamp has left.
    billLive.addEventListener('animationend', (e) => { if (e.animationName === 'stamper') e.target.remove(); });
  }, { threshold: 0.25 });
  io.observe(billLive);
}

// The hero fades in on load. Nothing below it waits for scrolling to appear.
const heroReveals = document.querySelectorAll('.hero [data-reveal]');
requestAnimationFrame(() => requestAnimationFrame(() => {
  heroReveals.forEach((el) => el.classList.add('is-in'));
}));
