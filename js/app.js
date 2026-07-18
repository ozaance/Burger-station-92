/* ============================================================
   Burger Station — App logic
   Menu data, category tabs, cart, and the order/payment flow.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Data ---------- */
  const MENU = [
    { name: 'Burgers', items: [
      { name: 'Burger Façon US', description: 'Pain brioché, steak haché bacon, cheddar, tomate, salade et sauce BBQ.', price: 10.90 },
      { name: "L'avocado Chicken", description: 'Pain brioché, poulet pané, guacamole, oignons caramélisés, tomate, salade, cheddar, mozzarella et sauce maison.', price: 12.50 },
      { name: 'Le Pesto Burger', description: 'Pain brioché, steak haché, tomate, oignons, salade, mozzarella et pesto.', price: 11.90 },
      { name: 'Le Burger Qui Rit', description: 'Pain brioché, steak haché, tomate, oignons, pickles, œuf à cheval, Vache Qui Rit et sauce au poivre allégée maison.', price: 11.50 },
      { name: 'Le Sweet Goat', description: 'Pain brioché, steak haché, tomate, oignons caramélisés, pickles, cheddar, chèvre gratiné au miel et sauce maison.', price: 12.90 },
      { name: 'Le Titane Gourmand', description: 'Pain brioché, 2 steaks hachés, bacon, 2 cheddars, oignons caramélisés, tomate, salade, pickles et sauce BBQ maison.', price: 14.90 },
      { name: 'Le Surf & Turf', description: 'Pain brioché, bavette, crevettes grillées, fromage bleu, avocat, oignons et sauce aïoli.', price: 15.90 },
    ]},
    { name: 'Sandwichs', items: [
      { name: 'Bœuf Mariné', description: 'Pain maison, bœuf mariné, crudités, légumes grillés marinés, cheddar et sauce maison.', price: 9.90 },
      { name: 'Chicken Gourmand', description: 'Pain maison, poulet mariné, guacamole, salade, tomate, cheddar et sauce maison.', price: 9.50 },
      { name: 'Le Duo', description: 'Pain maison, poulet mariné, bœuf mariné, guacamole, salade, tomate, cheddar et sauce du chef.', price: 11.90 },
    ]},
    { name: 'Tacos', items: [
      { name: 'Taille M', description: '1 viande au choix, frites et sauce fromagère maison.', price: 8.50 },
      { name: 'Taille L', description: '2 viandes au choix, frites et sauce fromagère maison.', price: 10.50 },
      { name: 'Taille XL', description: '3 viandes au choix, frites et sauce fromagère maison.', price: 12.50 },
    ]},
    { name: 'Pizzas', items: [
      { name: 'Quattro Formaggi', description: 'Tomate, mozzarella, gorgonzola, parmesan et chèvre.', price: 12.90 },
      { name: 'Burrata', description: 'Tomate, mozzarella, burrata, roquette, tomates cerises et sauce pesto.', price: 13.90 },
      { name: 'Margherita', description: "Tomate, mozzarella, basilic frais et huile d'olive.", price: 9.90 },
      { name: 'Tonatta', description: 'Tomate, mozzarella, thon et olives noires.', price: 11.90 },
      { name: 'Végétarienne', description: 'Tomate, mozzarella et légumes grillés : poivrons, aubergines, courgettes et champignons.', price: 11.50 },
      { name: 'Chicken', description: 'Tomate, mozzarella, poulet mariné, poivrons et oignons.', price: 12.50 },
      { name: 'Campione', description: 'Tomate, mozzarella, viande hachée et champignons.', price: 12.90 },
    ]},
    { name: 'Crêpes Salées', items: [
      { name: 'La Galette des Bois', description: 'Poulet, champignons, crème fraîche, mozzarella et sauce maison.', price: 9.50 },
      { name: 'La Végétarienne', description: 'Légumes grillés, fromage de chèvre et sauce pesto.', price: 8.90 },
      { name: 'La Bretonne Traditionnelle', description: 'Jambon, emmental, œuf, bacon et sauce maison.', price: 8.50 },
    ]},
  ];

  const REVIEWS = [
    { name: 'Karim B.', stars: '★★★★★', text: 'Meilleurs burgers de Bois-Colombes, le fait maison se sent vraiment. Le Titane Gourmand est une tuerie.' },
    { name: 'Sarah M.', stars: '★★★★★', text: 'Accueil au top et produits ultra frais. Le Sweet Goat avec le chèvre au miel, un délice absolu.' },
    { name: 'Yanis D.', stars: '★★★★★', text: 'Généreux et savoureux, parfait pour regarder le match en terrasse. Je recommande les yeux fermés.' },
    { name: 'Laura P.', stars: '★★★★☆', text: 'Pizzas et tacos excellents, portions généreuses et prix corrects. On y retourne chaque semaine.' },
  ];

  const HOURS = [
    { day: 'Lundi', time: '12:00–15:00, 19:00–23:00' },
    { day: 'Mardi', time: '11:30–15:00, 19:00–23:00' },
    { day: 'Mercredi', time: '11:30–14:30, 19:00–23:00' },
    { day: 'Jeudi', time: '12:00–15:00, 19:00–23:00' },
    { day: 'Vendredi', time: '18:30–23:00' },
    { day: 'Samedi', time: '12:00–14:30, 19:00–23:00' },
    { day: 'Dimanche', time: '18:30–23:00' },
  ];

  /* ---------- State ---------- */
  let activeCat = MENU[0].name;
  const cart = {}; // key -> { name, price, qty }

  /* ---------- Helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';
  const el = (tag, cls, html) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  };

  /* ---------- Menu rendering ---------- */
  function renderTabs() {
    const wrap = $('[data-menu-tabs]');
    wrap.innerHTML = '';
    MENU.forEach((cat) => {
      const btn = el('button', 'tab' + (cat.name === activeCat ? ' is-active' : ''), cat.name);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.name === activeCat));
      btn.addEventListener('click', () => { activeCat = cat.name; renderTabs(); renderMenu(); });
      wrap.appendChild(btn);
    });
  }

  function renderMenu() {
    const grid = $('[data-menu-grid]');
    grid.innerHTML = '';
    const group = MENU.find((c) => c.name === activeCat) || MENU[0];
    group.items.forEach((item) => {
      const card = el('article', 'product-card');
      const top = el('div', 'product-card-top');
      top.appendChild(el('h3', 'product-name', escapeHtml(item.name)));
      top.appendChild(el('span', 'product-price', fmt(item.price)));
      card.appendChild(top);
      card.appendChild(el('p', 'product-desc', escapeHtml(item.description)));
      const order = el('button', 'product-order', 'Ajouter +');
      order.type = 'button';
      order.addEventListener('click', () => addToCart(item));
      card.appendChild(order);
      grid.appendChild(card);
    });
  }

  function buildReviewCard(r, isClone) {
    const card = el('div', 'review-card');
    if (isClone) card.setAttribute('aria-hidden', 'true');
    card.appendChild(el('span', 'review-stars', r.stars));
    card.appendChild(el('p', 'review-text', escapeHtml(r.text)));
    card.appendChild(el('span', 'review-name', escapeHtml(r.name)));
    return card;
  }

  function renderReviews() {
    const track = $('[data-reviews-track]');
    const carousel = $('[data-reviews-carousel]');
    if (!track) return;
    track.innerHTML = '';
    // Two identical sets: the first is read by assistive tech, the second is a
    // visual clone so the marquee can loop seamlessly (shift = exactly one set).
    REVIEWS.forEach((r) => track.appendChild(buildReviewCard(r, false)));
    REVIEWS.forEach((r) => track.appendChild(buildReviewCard(r, true)));
    // Keep a steady scroll speed (~7s per card) regardless of how many reviews.
    if (carousel) carousel.style.setProperty('--reviews-duration', REVIEWS.length * 7 + 's');
  }

  function renderHours() {
    const wrap = $('[data-hours]');
    wrap.innerHTML = '';
    HOURS.forEach((h) => {
      const row = el('div', 'hour-row');
      row.appendChild(el('span', 'hour-day', h.day));
      row.appendChild(el('span', 'hour-time', h.time));
      wrap.appendChild(row);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- Cart ---------- */
  function addToCart(item) {
    const k = item.name;
    if (cart[k]) cart[k].qty += 1;
    else cart[k] = { name: item.name, price: item.price, qty: 1 };
    renderCart();
    openDrawer();
  }

  function changeQty(k, delta) {
    if (!cart[k]) return;
    cart[k].qty += delta;
    if (cart[k].qty <= 0) delete cart[k];
    renderCart();
  }

  function cartCount() { return Object.values(cart).reduce((a, l) => a + l.qty, 0); }
  function cartTotal() { return Object.values(cart).reduce((a, l) => a + l.price * l.qty, 0); }

  function renderCart() {
    const count = cartCount();
    const total = cartTotal();
    const empty = count === 0;

    $$('[data-cart-count]').forEach((n) => { n.textContent = count; });
    $('[data-cart-total]').textContent = fmt(total);
    $('[data-pay-count]').textContent = count;
    $$('[data-pay-total]').forEach((n) => { n.textContent = fmt(total); });

    const goPay = $('[data-go-pay]');
    goPay.disabled = empty;

    const body = $('[data-cart-lines]');
    body.innerHTML = '';
    if (empty) {
      body.appendChild(el('div', 'cart-empty', 'Votre panier est vide.<br>Ajoutez des plats depuis le menu.'));
      return;
    }
    Object.keys(cart).forEach((k) => {
      const l = cart[k];
      const line = el('div', 'cart-line');

      const main = el('div', 'cart-line-main');
      main.appendChild(el('span', 'cart-line-name', escapeHtml(l.name)));
      main.appendChild(el('span', 'cart-line-unit', fmt(l.price) + " l'unité"));
      const qty = el('div', 'qty');
      const dec = el('button', 'qty-btn', '−'); dec.type = 'button';
      dec.addEventListener('click', () => changeQty(k, -1));
      const val = el('span', 'qty-val', l.qty);
      const inc = el('button', 'qty-btn', '+'); inc.type = 'button';
      inc.addEventListener('click', () => changeQty(k, 1));
      qty.append(dec, val, inc);
      main.appendChild(qty);
      line.appendChild(main);

      const right = el('div', 'cart-line-right');
      right.appendChild(el('span', 'cart-line-total', fmt(l.price * l.qty)));
      const rm = el('button', 'cart-remove', 'Retirer'); rm.type = 'button';
      rm.addEventListener('click', () => changeQty(k, -l.qty));
      right.appendChild(rm);
      line.appendChild(right);

      body.appendChild(line);
    });
  }

  /* ---------- Overlays ---------- */
  function openDrawer() { show('[data-drawer]'); }
  function closeDrawer() { hide('[data-drawer]'); }
  function show(sel) { $(sel).hidden = false; document.body.style.overflow = 'hidden'; }
  function hide(sel) { $(sel).hidden = true; if (!anyOverlayOpen()) document.body.style.overflow = ''; }
  function anyOverlayOpen() {
    return ['[data-drawer]', '[data-pay-modal]', '[data-success-modal]'].some((s) => !$(s).hidden);
  }

  /* ---------- Order flow ---------- */
  function goPay() {
    if (cartCount() === 0) return;
    $('[data-drawer]').hidden = true;
    show('[data-pay-modal]');
  }
  function backToCart() {
    $('[data-pay-modal]').hidden = true;
    show('[data-drawer]');
  }
  function completeOrder(e) {
    if (e && e.preventDefault) e.preventDefault();
    $('[data-pay-modal]').hidden = true;
    $('[data-order-id]').textContent = 'BS-' + Math.floor(1000 + Math.random() * 9000);
    show('[data-success-modal]');
  }
  function resetOrder() {
    Object.keys(cart).forEach((k) => delete cart[k]);
    const form = $('[data-pay-form]');
    if (form) form.reset();
    renderCart();
    hide('[data-success-modal]');
  }

  /* ---------- Mobile nav ---------- */
  function toggleMobileNav() {
    const nav = $('[data-mobile-nav]');
    const btn = $('[data-toggle-nav]');
    nav.hidden = !nav.hidden;
    btn.setAttribute('aria-expanded', String(!nav.hidden));
  }
  function closeMobileNav() {
    $('[data-mobile-nav]').hidden = true;
    $('[data-toggle-nav]').setAttribute('aria-expanded', 'false');
  }

  /* ---------- Scroll reveal ---------- */
  function setupReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Wire up ---------- */
  function bind() {
    $$('[data-open-cart]').forEach((b) => b.addEventListener('click', () => { closeMobileNav(); openDrawer(); }));
    $$('[data-close-cart]').forEach((b) => b.addEventListener('click', closeDrawer));
    $('[data-go-pay]').addEventListener('click', goPay);
    $$('[data-back-to-cart]').forEach((b) => b.addEventListener('click', backToCart));
    $('[data-pay-form]').addEventListener('submit', completeOrder);
    $('[data-reset-order]').addEventListener('click', resetOrder);
    $('[data-toggle-nav]').addEventListener('click', toggleMobileNav);
    $$('[data-close-nav]').forEach((b) => b.addEventListener('click', closeMobileNav));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('[data-success-modal]').hidden) resetOrder();
        else if (!$('[data-pay-modal]').hidden) backToCart();
        else if (!$('[data-drawer]').hidden) closeDrawer();
        else closeMobileNav();
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    renderTabs();
    renderMenu();
    renderReviews();
    renderHours();
    renderCart();
    bind();
    setupReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
