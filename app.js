(() => {
  'use strict';
  const config = window.STORE_CONFIG;
  if (!config) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => `${config.currency} ${Number(value).toFixed(2)}`;
  const productImage = p => {
    if (['box', 'gift'].includes(p.tone)) return 'assets/chicoteja-real-2.png';
    if (p.id === 'choco') return 'assets/chicoteja-real-4.png';
    if (p.id === 'pecanas') return 'assets/chicoteja-real-3.png';
    return 'assets/chicoteja-real-1.png';
  };
  const waBase = `https://wa.me/${config.whatsapp}`;
  let cart = {};
  let activeCategory = 'Todos';
  let toastTimer;
  try { cart = JSON.parse(localStorage.getItem('cc-cart') || '{}') || {}; } catch { cart = {}; }

  function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2300);
  }
  function safeText(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }
  function renderProducts() {
    const categories = ['Todos', ...new Set(config.products.map(p => p.category))];
    $('#filters').innerHTML = categories.map(category => `<button class="filter ${category === activeCategory ? 'active' : ''}" data-category="${safeText(category)}">${safeText(category)}</button>`).join('');
    const visible = config.products.filter(p => activeCategory === 'Todos' || p.category === activeCategory);
    $('#product-grid').innerHTML = visible.map(p => `<article class="product-card">
      <div class="product-image tone-${safeText(p.tone)}" data-zoom="${productImage(p)}" data-name="${safeText(p.name)}"><span class="product-badge">${safeText(p.badge)}</span><span class="heart">${safeText(p.icon)}</span><img src="${productImage(p)}" alt="${safeText(p.name)}" loading="lazy"></div>
      <div class="product-info"><div class="product-meta">${safeText(p.category)} · <span>${p.available ? 'Disponible' : 'Agotado'}</span></div><h3>${safeText(p.name)}</h3><p>${safeText(p.description)}</p><div class="product-buy"><span class="product-price"><small>S/</small> ${Number(p.price).toFixed(2)}</span><button class="add-button" data-add="${safeText(p.id)}" ${p.available ? '' : 'disabled'}>Agregar +</button></div></div>
    </article>`).join('');
  }
  function renderOffers() {
    $('#offer-grid').innerHTML = config.offers.map((offer, index) => `<article class="offer-card"><div class="offer-doodle"><img src="assets/chicoteja-real-${['3','2','4'][index] || '2'}.png" alt="Chicotejas artesanales de la oferta ${safeText(offer.quantity)}" loading="lazy"></div><span class="eyebrow">${safeText(offer.quantity)}</span><h3>${safeText(offer.title)}</h3><p>${safeText(offer.note)}</p><div class="offer-foot"><strong>S/ ${Number(offer.price).toFixed(2)}</strong><button data-offer="${index}">Agregar +</button></div></article>`).join('');
  }
  function renderFaq() {
    $('#faq-list').innerHTML = config.faqs.map(([question, answer]) => `<article class="faq-item"><button class="faq-question" aria-expanded="false">${safeText(question)}<span>+</span></button><div class="faq-answer">${safeText(answer)}</div></article>`).join('');
  }
  function saveCart() {
    try { localStorage.setItem('cc-cart', JSON.stringify(cart)); } catch { /* La bolsa sigue funcionando durante esta visita. */ }
    renderCart();
  }
  function quantityTotal() { return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0); }
  function subtotal() {
    return Object.entries(cart).reduce((sum, [id, quantity]) => {
      const product = config.products.find(item => item.id === id);
      return sum + (product ? product.price * quantity : 0);
    }, 0);
  }
  function deliveryCost() {
    const mode = $('input[name="deliveryMode"]:checked')?.value;
    return Object.keys(cart).length && mode !== 'pickup' ? Number(config.deliveryFee) || 0 : 0;
  }
  function renderCart() {
    const count = quantityTotal();
    $('#cart-count').textContent = count;
    $('#cart-items').innerHTML = count ? Object.entries(cart).map(([id, quantity]) => {
      const p = config.products.find(item => item.id === id);
      if (!p) return '';
      return `<div class="cart-item"><img src="${productImage(p)}" alt=""><div><h4>${safeText(p.name)}</h4><small>${money(p.price)} c/u</small><div class="qty-control"><button data-qty="${safeText(id)}" data-step="-1" aria-label="Quitar una unidad">−</button><span>${quantity}</span><button data-qty="${safeText(id)}" data-step="1" aria-label="Agregar una unidad">+</button></div><button class="remove-item" data-remove="${safeText(id)}">Quitar</button></div><strong class="line-price">${money(p.price * quantity)}</strong></div>`;
    }).join('') : `<div class="empty-cart"><div class="empty-mark">✧</div><h3>Tu bolsa aún está vacía.</h3><p>Hay un momento dulce esperándote en nuestro catálogo.</p><button class="empty-return">Descubrir chicotejas ↗</button></div>`;
    $('#subtotal').textContent = money(subtotal());
    $('#delivery-total').textContent = money(deliveryCost());
    $('#total').textContent = money(subtotal() + deliveryCost());
    $('#checkout-total').textContent = money(subtotal() + deliveryCost());
    $('#checkout-open').disabled = count === 0;
    $('#checkout-open').style.opacity = count ? '1' : '.55';
  }
  function addProduct(id, quantity = 1) {
    const product = config.products.find(p => p.id === id);
    if (!product || !product.available) return;
    cart[id] = (cart[id] || 0) + quantity;
    saveCart();
    toast(`${product.name} añadido a tu bolsa`);
  }
  function openCart() {
    $('#overlay').classList.add('open');
    $('#cart-drawer').classList.add('open');
    $('#cart-drawer').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    $('#overlay').classList.remove('open');
    $('#cart-drawer').classList.remove('open');
    $('#cart-drawer').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function openCheckout() {
    if (!quantityTotal()) return;
    closeCart();
    $('#checkout-modal').classList.add('open');
    $('#checkout-modal').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderCart();
  }
  function closeCheckout() {
    $('#checkout-modal').classList.remove('open');
    $('#checkout-modal').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function updateAddressFields() {
    const pickup = $('input[name="deliveryMode"]:checked')?.value === 'pickup';
    $$('.address-field').forEach(label => {
      const input = $('input, textarea', label);
      if (input) input.required = !pickup && label.classList.contains('address-field') && label.textContent.includes('Dirección');
      label.style.opacity = pickup ? '.55' : '1';
      if (pickup && input) input.value = '';
    });
    renderCart();
  }
  function orderMessage(data) {
    const pickup = data.get('deliveryMode') === 'pickup';
    const lines = Object.entries(cart).map(([id, quantity]) => {
      const p = config.products.find(item => item.id === id);
      return p ? `• ${quantity} × ${p.name} — ${money(quantity * p.price)}` : '';
    }).filter(Boolean);
    const totalDelivery = pickup ? 0 : Number(config.deliveryFee) || 0;
    return [
      '¡Hola! Quiero realizar un pedido en Cristian Chicotejas.', '',
      `Nombre: ${data.get('name')}`,
      `Contacto: ${data.get('phone')}`,
      '', 'Productos:', ...lines, '',
      `Subtotal: ${money(subtotal())}`,
      `Delivery: ${money(totalDelivery)}${pickup ? '' : ' (referencial, por confirmar)'}`,
      `Total estimado: ${money(subtotal() + totalDelivery)}`, '',
      `Modalidad: ${pickup ? 'Recojo del pedido' : 'Delivery a domicilio'}`,
      ...(!pickup ? [`Dirección: ${data.get('address') || 'Por coordinar'}`, `Referencia: ${data.get('reference') || 'Sin referencia'}`] : []),
      `Método de pago: ${data.get('payment')}`,
      ...(data.get('comments') ? [`Comentarios: ${data.get('comments')}`] : []), '',
      '¿Podrían confirmar disponibilidad y el pedido? Muchas gracias.'
    ].join('\n');
  }

  renderProducts(); renderOffers(); renderFaq(); renderCart();
  $('.delivery-hint').textContent = config.deliveryLabel;
  $$('.whatsapp-link').forEach(link => {
    link.href = `${waBase}?text=${encodeURIComponent('¡Hola! Bienvenido a Cristian Chicotejas. Quiero realizar un pedido de sus deliciosas chicotejas. ¿Me podrían brindar información sobre sus productos y precios?')}`;
    link.target = '_blank'; link.rel = 'noopener noreferrer';
  });
  $('#filters').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    renderProducts();
  });
  $('#product-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-add]');
    if (button) addProduct(button.dataset.add);
    const zoom = event.target.closest('[data-zoom]');
    if (zoom) {
      $('#lightbox img').src = zoom.dataset.zoom;
      $('#lightbox img').alt = zoom.dataset.name;
      $('#lightbox').classList.add('open');
      $('#lightbox').setAttribute('aria-hidden', 'false');
    }
  });
  $('.gallery-grid')?.addEventListener('click', event => {
    const zoom = event.target.closest('[data-zoom]');
    if (!zoom) return;
    $('#lightbox img').src = zoom.dataset.zoom;
    $('#lightbox img').alt = zoom.dataset.name;
    $('#lightbox').classList.add('open');
    $('#lightbox').setAttribute('aria-hidden', 'false');
  });
  $('#offer-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-offer]');
    if (!button) return;
    const i = Number(button.dataset.offer);
    addProduct(i === 0 ? 'surtida' : 'regalo');
  });
  $('#cart-items').addEventListener('click', event => {
    const qty = event.target.closest('[data-qty]');
    const remove = event.target.closest('[data-remove]');
    if (qty) {
      const id = qty.dataset.qty;
      cart[id] = Math.max(0, (cart[id] || 0) + Number(qty.dataset.step));
      if (!cart[id]) delete cart[id];
      saveCart();
    }
    if (remove) { delete cart[remove.dataset.remove]; saveCart(); }
    if (event.target.closest('.empty-return')) { closeCart(); $('#productos').scrollIntoView({ behavior: 'smooth' }); }
  });
  $('.cart-trigger').addEventListener('click', openCart);
  $$('.close-cart').forEach(button => button.addEventListener('click', closeCart));
  $('#overlay').addEventListener('click', closeCart);
  $('#checkout-open').addEventListener('click', openCheckout);
  $$('.close-modal').forEach(button => button.addEventListener('click', closeCheckout));
  $('#checkout-modal').addEventListener('click', event => { if (event.target === $('#checkout-modal')) closeCheckout(); });
  $('#checkout-form').addEventListener('change', event => { if (event.target.name === 'deliveryMode') updateAddressFields(); });
  $('#checkout-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || !quantityTotal()) return;
    const url = `${waBase}?text=${encodeURIComponent(orderMessage(new FormData(form)))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    closeCheckout();
    toast('Pedido preparado. Confirma los detalles por WhatsApp.');
  });
  $('#faq-list').addEventListener('click', event => {
    const button = event.target.closest('.faq-question');
    if (!button) return;
    const item = button.closest('.faq-item');
    item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(item.classList.contains('open')));
  });
  $('.menu-toggle').addEventListener('click', event => {
    const open = $('.nav').classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  $$('.nav a').forEach(link => link.addEventListener('click', () => $('.nav').classList.remove('open')));
  $('#lightbox').addEventListener('click', event => {
    if (event.target === $('#lightbox') || event.target.closest('button')) {
      $('#lightbox').classList.remove('open');
      $('#lightbox').setAttribute('aria-hidden', 'true');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeCart(); closeCheckout(); $('#lightbox').classList.remove('open'); }
  });
})();
