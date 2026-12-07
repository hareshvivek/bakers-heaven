/* Baker's Heaven: menu, cart and (demo) checkout.
   Plain JavaScript, no build step, so index.html works when opened straight from a folder. */
(function () {
  'use strict';

  /* ---------- settings (placeholder business rules) ---------- */
  var DELIVERY_FEE = 40;
  var FREE_DELIVERY_AT = 999;
  var EGGLESS_EXTRA = 50;
  var COUPONS = {
    SWEET10: { type: 'pct', value: 10, min: 500, text: '10% off on orders above ₹500' },
    FIRST50: { type: 'flat', value: 50, min: 300, text: '₹50 off on orders above ₹300' }
  };
  var STORE_KEY = 'bakersheaven.cart.v1';

  /* ---------- tiny helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ymd(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state.cart)); } catch (e) {} }
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
      return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
  }

  /* ---------- state ---------- */
  var state = { cart: [], q: '', eggless: false, coupon: '', mode: 'delivery', modal: null };
  var ITEMS = {};
  window.MENU.forEach(function (cat) {
    cat.items.forEach(function (it) { ITEMS[it.id] = { item: it, cat: cat }; });
  });
  state.cart = load().filter(function (l) { return ITEMS[l.id]; });

  var isDesktop = function () { return window.matchMedia('(min-width:1040px)').matches; };
  var needsModal = function (it) { return it.options.length > 1 || it.custom; };
  var lineKey = function (id, opt, egg, less, msg) { return [id, opt, egg ? 1 : 0, less ? 1 : 0, msg].join('|'); };

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 1800);
  }

  /* ---------- menu rendering ---------- */
  function visibleItems(cat) {
    var q = state.q.trim().toLowerCase();
    return cat.items.filter(function (it) {
      if (state.eggless && !it.eggless && !it.custom) return false;
      if (!q) return true;
      return (it.name + ' ' + it.desc + ' ' + cat.name).toLowerCase().indexOf(q) !== -1;
    });
  }
  function qtyOf(id) {
    return state.cart.reduce(function (n, l) { return l.id === id ? n + l.qty : n; }, 0);
  }
  function fromPrice(it) {
    var min = Math.min.apply(null, it.options.map(function (o) { return o.price; }));
    return it.options.length > 1 ? '<small>from </small>' + money(min) : money(min) +
      (it.options[0].label ? ' <small>&middot; ' + esc(it.options[0].label) + '</small>' : '');
  }
  function itemCard(it) {
    var tags = '';
    if (it.best) tags += '<span class="tag tag-best">★ Bestseller</span>';
    if (it.eggless) tags += '<span class="tag tag-egg">Eggless</span>';
    else if (it.custom) tags += '<span class="tag tag-egg">Eggless on request</span>';
    var media = it.img
      ? '<img class="item-img" loading="lazy" src="' + it.img + '" alt="' + esc(it.name) + '">'
      : '<div class="item-ph" aria-hidden="true">' + (it.ph || '🍰') + '</div>';
    var btn;
    var n = qtyOf(it.id);
    if (needsModal(it)) {
      btn = '<button class="add" data-act="open" data-id="' + it.id + '" aria-label="Add ' + esc(it.name) + '">ADD</button>' +
        '<span class="add-note">' + (n ? n + ' in cart' : 'Customisable') + '</span>';
    } else if (n) {
      btn = '<div class="add stepper"><button data-act="dec" data-id="' + it.id + '" aria-label="Remove one">&minus;</button>' +
        '<span>' + n + '</span><button data-act="inc" data-id="' + it.id + '" aria-label="Add one more">+</button></div>';
    } else {
      btn = '<button class="add" data-act="quick" data-id="' + it.id + '" aria-label="Add ' + esc(it.name) + '">ADD</button>';
    }
    return '<article class="item" id="item-' + it.id + '">' +
      '<div class="item-info"><div class="tags">' + tags + '</div>' +
      '<h4 class="item-name">' + esc(it.name) + '</h4>' +
      '<div class="item-price">' + fromPrice(it) + '</div>' +
      '<p class="item-desc">' + esc(it.desc) + '</p></div>' +
      '<div class="item-media">' + media + btn + '</div></article>';
  }
  function renderMenu() {
    var html = '', nav = '', any = false;
    window.MENU.forEach(function (cat) {
      var items = visibleItems(cat);
      if (!items.length) return;
      any = true;
      html += '<section class="cat-block" id="cat-' + cat.id + '" data-cat="' + cat.id + '">' +
        '<h3 class="cat-title"><span aria-hidden="true">' + cat.emoji + '</span>' + esc(cat.name) +
        ' <small>(' + items.length + ')</small></h3>' + items.map(itemCard).join('') + '</section>';
      nav += '<button class="cat-btn" data-cat="' + cat.id + '">' + esc(cat.name) + '</button>';
    });
    $('#menuList').innerHTML = any ? html : '<div class="empty">Nothing matches your search. Try another word, or turn off the eggless filter.</div>';
    $('#catNav').innerHTML = nav;
    observeCats();
  }

  /* scroll-spy for category chips */
  var spy;
  function observeCats() {
    if (spy) spy.disconnect();
    if (!('IntersectionObserver' in window)) return;
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActiveCat(e.target.getAttribute('data-cat'), false);
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    $$('.cat-block').forEach(function (b) { spy.observe(b); });
    var first = $('.cat-block');
    if (first) setActiveCat(first.getAttribute('data-cat'), false);
  }
  function setActiveCat(id, scrollNav) {
    $$('.cat-btn').forEach(function (b) {
      var on = b.getAttribute('data-cat') === id;
      b.classList.toggle('on', on);
      if (on && scrollNav && !isDesktop() && b.scrollIntoView) {
        var nav = $('#catNav');
        nav.scrollTo({ left: b.offsetLeft - 20, behavior: 'smooth' });
      }
    });
  }

  /* ---------- cart logic ---------- */
  function addLine(it, optIdx, egg, less, msg, qty) {
    var opt = it.options[optIdx];
    var key = lineKey(it.id, optIdx, egg, less, msg);
    var line = state.cart.filter(function (l) { return l.key === key; })[0];
    if (line) line.qty += qty;
    else state.cart.push({
      key: key, id: it.id, name: it.name, opt: opt.label,
      unit: opt.price + (egg ? EGGLESS_EXTRA : 0),
      qty: qty, egg: !!egg, less: !!less, msg: msg || ''
    });
    commit();
  }
  function changeQty(key, d) {
    var i = state.cart.map(function (l) { return l.key; }).indexOf(key);
    if (i < 0) return;
    state.cart[i].qty += d;
    if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
    commit();
  }
  function commit() { save(); renderMenu(); renderCart(); }

  function totals() {
    var sub = state.cart.reduce(function (s, l) { return s + l.unit * l.qty; }, 0);
    var count = state.cart.reduce(function (s, l) { return s + l.qty; }, 0);
    var delivery = (state.mode === 'delivery' && sub > 0 && sub < FREE_DELIVERY_AT) ? DELIVERY_FEE : 0;
    var disc = 0, couponMsg = '', couponOk = false;
    var c = COUPONS[state.coupon];
    if (state.coupon && !c) { couponMsg = 'That code is not valid.'; }
    else if (c) {
      if (sub < c.min) couponMsg = 'Add ' + money(c.min - sub) + ' more to use ' + state.coupon + '.';
      else {
        couponOk = true;
        disc = c.type === 'pct' ? Math.round(sub * c.value / 100) : c.value;
        couponMsg = state.coupon + ' applied. You save ' + money(disc) + '.';
      }
    }
    return { sub: sub, count: count, delivery: delivery, disc: disc, total: sub - disc + delivery, couponMsg: couponMsg, couponOk: couponOk };
  }
  function billHtml(t) {
    var del = state.mode === 'pickup' ? '<span class="free">Pickup</span>'
      : (t.delivery ? money(t.delivery) : '<span class="free">FREE</span>');
    return '<div class="bill">' +
      '<div><span>Item total</span><span>' + money(t.sub) + '</span></div>' +
      (t.disc ? '<div class="disc"><span>Coupon discount</span><span>&minus;' + money(t.disc) + '</span></div>' : '') +
      '<div><span>Delivery fee</span><span>' + del + '</span></div>' +
      '<div class="total"><span>To pay</span><span>' + money(t.total) + '</span></div></div>';
  }
  function lineSub(l) {
    var bits = [];
    if (l.opt) bits.push(l.opt);
    if (l.egg) bits.push('Eggless');
    if (l.less) bits.push('Less sugar');
    var s = bits.join(' · ');
    if (l.msg) s += (s ? '<br>' : '') + 'Note: ' + esc(l.msg);
    return s;
  }

  function renderCart() {
    var t = totals();
    $('#headerCartCount').textContent = t.count;
    $('#cartBarCount').textContent = t.count;
    $('#cartBarTotal').textContent = money(t.total);
    $('#cartBar').hidden = t.count === 0;

    var body = $('#cartBody');
    if (!state.cart.length) {
      body.innerHTML = '<div class="cart-empty"><div class="big">🧁</div><p><b>Your cart is empty</b></p><p>Add something sweet from the menu.</p></div>';
      return;
    }
    var lines = state.cart.map(function (l) {
      return '<div class="cline"><div><p class="cline-name">' + esc(l.name) + '</p><p class="cline-sub">' + lineSub(l) + '</p></div>' +
        '<div class="cline-right"><div class="stepper">' +
        '<button data-cart="dec" data-key="' + esc(l.key) + '" aria-label="Remove one ' + esc(l.name) + '">&minus;</button><span>' + l.qty + '</span>' +
        '<button data-cart="inc" data-key="' + esc(l.key) + '" aria-label="Add one ' + esc(l.name) + '">+</button></div>' +
        '<span class="cline-price">' + money(l.unit * l.qty) + '</span></div></div>';
    }).join('');
    var msgCls = t.couponOk ? 'ok' : 'bad';
    body.innerHTML = lines +
      '<div class="coupon"><input id="couponInput" type="text" placeholder="Coupon code" value="' + esc(state.coupon) + '" aria-label="Coupon code">' +
      '<button type="button" id="couponApply">Apply</button></div>' +
      (t.couponMsg ? '<p class="coupon-msg ' + msgCls + '">' + esc(t.couponMsg) + '</p>' : '<p class="coupon-hint">Try SWEET10 or FIRST50</p>') +
      billHtml(t) +
      (state.mode === 'delivery' && t.sub < FREE_DELIVERY_AT ? '<p class="fine">Add ' + money(FREE_DELIVERY_AT - t.sub) + ' more for free delivery.</p>' : '') +
      '<div class="cart-actions"><button class="btn btn-primary btn-block" id="goCheckout">Proceed to checkout</button>' +
      '<button class="link-btn" id="clearCart">Clear cart</button></div>';
  }

  /* ---------- cart open / close (mobile sheet) ---------- */
  function openCart() {
    if (isDesktop()) { $('#cart').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    $('#cart').classList.add('open'); $('#scrim').hidden = false; lock(true);
  }
  function closeCart() { $('#cart').classList.remove('open'); if (!anyOverlay()) { $('#scrim').hidden = true; lock(false); } }
  function anyOverlay() { return !$('#itemModal').hidden || !$('#checkout').hidden || $('#cart').classList.contains('open'); }
  function lock(on) { document.body.style.overflow = on ? 'hidden' : ''; }

  /* ---------- customise modal ---------- */
  function openModal(id) {
    var it = ITEMS[id].item;
    state.modal = { it: it, opt: 0, egg: false, less: false, qty: 1 };
    $('#imTitle').textContent = it.name;
    $('#imDesc').textContent = it.desc;
    $('#imMsg').value = '';
    $('#imMsgWrap').hidden = !it.custom;
    drawModal();
    $('#itemModal').hidden = false; $('#scrim').hidden = true; lock(true);
    var first = $('#imSizes input'); if (first) first.focus();
  }
  function drawModal() {
    var m = state.modal, it = m.it;
    $('#imSizes').innerHTML = '<h4>' + (it.options.length > 1 ? 'Choose size' : 'Pack') + '</h4>' + it.options.map(function (o, i) {
      return '<label class="opt"><input type="radio" name="imopt" value="' + i + '"' + (i === m.opt ? ' checked' : '') + '>' +
        '<span>' + esc(o.label) + '</span><span>' + money(o.price) + '</span></label>';
    }).join('');
    var ex = '';
    if (it.custom) {
      ex += '<h4>Make it yours</h4>';
      if (!it.eggless) ex += '<label class="opt"><input type="checkbox" id="imEgg"' + (m.egg ? ' checked' : '') + '><span>Eggless version</span><span>+' + money(EGGLESS_EXTRA) + '</span></label>';
      ex += '<label class="opt"><input type="checkbox" id="imLess"' + (m.less ? ' checked' : '') + '><span>Less sugar</span><span>Free</span></label>';
    }
    $('#imExtras').innerHTML = ex;
    updateModalPrice();
  }
  function modalUnit() {
    var m = state.modal;
    return m.it.options[m.opt].price + (m.egg ? EGGLESS_EXTRA : 0);
  }
  function updateModalPrice() {
    var m = state.modal;
    $('#imQty').textContent = m.qty;
    $('#imAdd').textContent = 'Add item · ' + money(modalUnit() * m.qty);
  }
  function closeModal() {
    $('#itemModal').hidden = true; state.modal = null;
    if (!anyOverlay()) lock(false);
    else if ($('#cart').classList.contains('open')) $('#scrim').hidden = false;
  }

  /* ---------- checkout ---------- */
  function hasCustomCake() {
    return state.cart.some(function (l) { var c = ITEMS[l.id].cat.id; return c === 'cakes' || c === 'theme'; });
  }
  function summaryHtml(title, lines, t) {
    return '<h4>' + title + '</h4>' + lines.map(function (l) {
      return '<div class="sline"><span>' + l.qty + ' × ' + esc(l.name) + '<small>' + lineSub(l) + '</small></span><span>' + money(l.unit * l.qty) + '</span></div>';
    }).join('') + billHtml(t);
  }
  function renderCheckoutSummary() {
    $('#coSummary').innerHTML = summaryHtml('Order summary', state.cart, totals());
  }
  function openCheckout() {
    if (!state.cart.length) return;
    $('#cart').classList.remove('open'); $('#scrim').hidden = true; $('#toast').hidden = true;
    $('#coFormView').hidden = false; $('#coDoneView').hidden = true;
    $('#coTitle').textContent = 'Checkout';
    $('#coError').hidden = true;
    $$('#coForm .invalid').forEach(function (e) { e.classList.remove('invalid'); });
    var min = new Date(); if (hasCustomCake()) min.setDate(min.getDate() + 1);
    $('#coDate').min = ymd(min);
    if (!$('#coDate').value || $('#coDate').value < ymd(min)) $('#coDate').value = ymd(min);
    $('#dateNote').textContent = hasCustomCake()
      ? 'Cakes need at least 1 day of notice, so the earliest date is ' + ymd(min).split('-').reverse().join('-') + '.'
      : '';
    setMode(state.mode);
    renderCheckoutSummary();
    $('#checkout').hidden = false; $('#checkout').scrollTop = 0; lock(true);
  }
  function closeCheckout() { $('#checkout').hidden = true; if (!anyOverlay()) lock(false); }
  function setMode(mode) {
    state.mode = mode;
    $$('#modeSeg button').forEach(function (b) {
      var on = b.getAttribute('data-mode') === mode;
      b.classList.toggle('on', on); b.setAttribute('aria-checked', on);
    });
    $('#addrWrap').hidden = mode !== 'delivery';
    $('#pickupNote').hidden = mode !== 'pickup';
    renderCheckoutSummary(); renderCart();
  }
  function flag(el, bad) { el.classList.toggle('invalid', !!bad); return !!bad; }
  function validPhone(v) { return /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^\+?91/, '')); }

  function placeOrder(e) {
    e.preventDefault();
    var errs = [];
    var name = $('#coName'), phone = $('#coPhone'), addr = $('#coAddr'), pin = $('#coPin'), date = $('#coDate'), slot = $('#coSlot');
    if (flag(name, name.value.trim().length < 2)) errs.push('Enter your name.');
    if (flag(phone, !validPhone(phone.value.trim()))) errs.push('Enter a valid 10-digit mobile number.');
    if (state.mode === 'delivery') {
      if (flag(addr, addr.value.trim().length < 8)) errs.push('Enter your full delivery address.');
      if (flag(pin, !/^\d{6}$/.test(pin.value.trim()))) errs.push('Enter a 6-digit pincode.');
    } else { addr.classList.remove('invalid'); pin.classList.remove('invalid'); }
    if (flag(date, !date.value || date.value < date.min)) errs.push('Pick a valid date (' + (hasCustomCake() ? 'cakes need 1 day notice' : 'today or later') + ').');
    if (flag(slot, !slot.value)) errs.push('Choose a time slot.');
    var err = $('#coError');
    if (errs.length) {
      err.textContent = errs[0] + (errs.length > 1 ? ' (+' + (errs.length - 1) + ' more to fix)' : ''); err.hidden = false;
      var firstBad = $('#coForm .invalid');
      if (firstBad) { firstBad.scrollIntoView({ block: 'center', behavior: 'smooth' }); firstBad.focus({ preventScroll: true }); }
      return;
    }
    err.hidden = true;

    var t = totals();
    var id = 'BH-' + String(Math.floor(1000 + Math.random() * 9000));
    $('#doneName').textContent = name.value.trim();
    $('#doneId').textContent = id;
    var pay = ($('input[name=pay]:checked') || {}).value || 'UPI';
    var when = date.value.split('-').reverse().join('-') + ', ' + slot.value;
    var where = state.mode === 'delivery'
      ? '<b>Delivery to:</b> ' + esc(addr.value.trim()) + ' – ' + esc(pin.value.trim())
      : '<b>Pickup from:</b> the bakery, JP Nagar';
    $('#doneSummary').innerHTML = summaryHtml('Your order ' + id, state.cart, t) +
      '<p class="fine"><b>When:</b> ' + esc(when) + '<br>' + where + '<br><b>Payment:</b> ' + esc(pay) + ' (pay on ' + (state.mode === 'delivery' ? 'delivery' : 'pickup') + ')' +
      ($('#coNotes').value.trim() ? '<br><b>Notes:</b> ' + esc($('#coNotes').value.trim()) : '') + '</p>';
    $('#coTitle').textContent = 'Order confirmed';
    $('#coFormView').hidden = true; $('#coDoneView').hidden = false; $('#checkout').scrollTop = 0;
    state.cart = []; state.coupon = ''; commit();
    $('#coForm').reset(); setMode('delivery');
  }

  /* ---------- reviews ---------- */
  function renderReviews() {
    $('#reviewGrid').innerHTML = window.REVIEWS.map(function (r) {
      return '<figure class="review"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p>&ldquo;' + esc(r.text) + '&rdquo;</p><cite>' + esc(r.name) + '</cite></figure>';
    }).join('');
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var b = t.closest ? t.closest('button, a') : null;
    if (!b) return;

    var act = b.getAttribute('data-act');
    if (act) {
      var id = b.getAttribute('data-id'), it = ITEMS[id] && ITEMS[id].item;
      if (act === 'open') openModal(id);
      else if (act === 'quick') { addLine(it, 0, false, false, '', 1); toast(it.name + ' added'); }
      else if (act === 'inc') changeQty(lineKey(id, 0, false, false, ''), 1);
      else if (act === 'dec') changeQty(lineKey(id, 0, false, false, ''), -1);
      return;
    }
    var ca = b.getAttribute('data-cart');
    if (ca) { changeQty(b.getAttribute('data-key'), ca === 'inc' ? 1 : -1); return; }

    if (b.classList.contains('cat-btn')) {
      var target = document.getElementById('cat-' + b.getAttribute('data-cat'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveCat(b.getAttribute('data-cat'), true);
      return;
    }
    switch (b.id) {
      case 'headerCartBtn': case 'cartBar': openCart(); break;
      case 'cartClose': closeCart(); break;
      case 'goCheckout': openCheckout(); break;
      case 'clearCart': state.cart = []; state.coupon = ''; commit(); toast('Cart cleared'); break;
      case 'couponApply':
        state.coupon = $('#couponInput').value.trim().toUpperCase(); renderCart(); break;
      case 'coClose': closeCheckout(); break;
      case 'doneBack': closeCheckout(); $('#menu').scrollIntoView({ behavior: 'smooth' }); break;
      case 'imMinus': if (state.modal && state.modal.qty > 1) { state.modal.qty--; updateModalPrice(); } break;
      case 'imPlus': if (state.modal && state.modal.qty < 20) { state.modal.qty++; updateModalPrice(); } break;
      case 'imAdd':
        var m = state.modal; if (!m) break;
        addLine(m.it, m.opt, m.egg, m.less, $('#imMsg').value.trim(), m.qty);
        toast(m.it.name + ' added'); closeModal(); break;
    }
    if (b.hasAttribute('data-close')) closeModal();
    if (b.getAttribute('data-mode')) setMode(b.getAttribute('data-mode'));
    if (b.closest && b.closest('#mainNav') && b.tagName === 'A') { $('#mainNav').classList.remove('open'); $('#menuToggle').setAttribute('aria-expanded', 'false'); }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'imopt' && state.modal) { state.modal.opt = +t.value; updateModalPrice(); }
    else if (t.id === 'imEgg' && state.modal) { state.modal.egg = t.checked; updateModalPrice(); }
    else if (t.id === 'imLess' && state.modal) { state.modal.less = t.checked; }
    else if (t.id === 'egglessOnly') { state.eggless = t.checked; renderMenu(); }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'searchInput') { state.q = e.target.value; renderMenu(); }
    if (e.target.classList && e.target.classList.contains('invalid')) e.target.classList.remove('invalid');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'couponInput') { e.preventDefault(); state.coupon = e.target.value.trim().toUpperCase(); renderCart(); }
    if (e.key === 'Escape') {
      if (!$('#itemModal').hidden) closeModal();
      else if (!$('#checkout').hidden) closeCheckout();
      else if ($('#cart').classList.contains('open')) closeCart();
    }
  });
  $('#scrim').addEventListener('click', closeCart);
  $('#itemModal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
  $('#coForm').addEventListener('submit', placeOrder);
  $('#menuToggle').addEventListener('click', function () {
    var open = $('#mainNav').classList.toggle('open');
    this.setAttribute('aria-expanded', open);
  });
  window.addEventListener('resize', function () { if (isDesktop()) { $('#cart').classList.remove('open'); if (!$('#itemModal').hidden || !$('#checkout').hidden) return; $('#scrim').hidden = true; lock(false); } });

  /* contact form (demo only) */
  $('#contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#cfName'), p = $('#cfPhone'), m = $('#cfMsg'), err = $('#cfError'), ok = $('#cfOk');
    ok.hidden = true;
    var bad = [];
    if (flag(n, n.value.trim().length < 2)) bad.push('your name');
    if (flag(p, !validPhone(p.value.trim()))) bad.push('a valid 10-digit phone number');
    if (flag(m, m.value.trim().length < 5)) bad.push('a short message');
    if (bad.length) { err.textContent = 'Please enter ' + bad.join(', ') + '.'; err.hidden = false; return; }
    err.hidden = true; ok.hidden = false; this.reset();
  });

  /* ---------- init ---------- */
  renderMenu();
  renderCart();
  renderReviews();
})();
