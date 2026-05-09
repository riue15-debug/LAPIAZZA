/* ============================================
   LA PIAZZA — SCRIPT PRINCIPAL
   ============================================ */

// ──────────────── DATOS DEL MENÚ ────────────────
const MENU = [
  // ENTRADAS
  {
    id: 1, cat: 'entradas', name: 'Bruschetta al Pomodoro',
    desc: 'Pan de masa madre tostado con tomate fresco, ajo, albahaca y aceite de oliva virgen extra.',
    price: 18900,
    img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80'
  },
  {
    id: 2, cat: 'entradas', name: 'Carpaccio de Res',
    desc: 'Finas láminas de lomo de res con rúgula fresca, parmesano en lascas y alcaparras.',
    price: 32500,
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80'
  },
  {
    id: 3, cat: 'entradas', name: 'Burrata con Tomates',
    desc: 'Cremosa burrata artesanal acompañada de tomates cherry, pesto de albahaca y pan de campo.',
    price: 28000,
    img: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&q=80'
  },

  // PLATOS FUERTES
  {
    id: 4, cat: 'platos', name: 'Risotto ai Funghi',
    desc: 'Arroz Carnaroli cremoso con mezcla de hongos silvestres, parmesano envejecido y trufa negra.',
    price: 48000,
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80'
  },
  {
    id: 5, cat: 'platos', name: 'Salmón al Limón',
    desc: 'Filete de salmón atlántico a las brasas con mantequilla de limón, alcaparras y puré de papas.',
    price: 55000,
    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80'
  },
  {
    id: 6, cat: 'platos', name: 'Pasta alla Norma',
    desc: 'Rigatoni artesanales con salsa de tomates San Marzano, berenjena frita y ricotta salata.',
    price: 38500,
    img: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80'
  },
  {
    id: 7, cat: 'platos', name: 'Pollo a la Parmigiana',
    desc: 'Pechuga empanizada, salsa napolitana, mozzarella gratinada y albahaca fresca. Con papas rústicas.',
    price: 42000,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80'
  },
  {
    id: 8, cat: 'platos', name: 'Cordero a las Hierbas',
    desc: 'Rack de cordero con costra de hierbas mediterráneas, ratatouille provenzal y jus de romero.',
    price: 78000,
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80'
  },

  // BEBIDAS
  {
    id: 9, cat: 'bebidas', name: 'Limonada de Menta',
    desc: 'Limones frescos exprimidos al momento con menta, azúcar de caña y agua mineral con gas.',
    price: 12000,
    img: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80'
  },
  {
    id: 10, cat: 'bebidas', name: 'Spritz Aperol',
    desc: 'Clásico aperitivo italiano con Aperol, prosecco, agua con gas y rodaja de naranja.',
    price: 24000,
    img: 'https://images.unsplash.com/photo-1560508180-03f285f67ded?w=600&q=80'
  },

  // POSTRES
  {
    id: 11, cat: 'postres', name: 'Tiramisú Clásico',
    desc: 'Receta original con dedos de dama, espresso, mascarpone, yemas y cacao amargo en polvo.',
    price: 22000,
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80'
  },
  {
    id: 12, cat: 'postres', name: 'Panna Cotta al Frutos Rojos',
    desc: 'Suave crema italiana con vainilla de Madagascar, coulis de fresas y frambuesas frescas.',
    price: 19500,
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80'
  },
];

const CAT_LABELS = {
  entradas: 'Entradas',
  platos:   'Platos Fuertes',
  bebidas:  'Bebidas',
  postres:  'Postres',
};

// ──────────────── STATE ────────────────
let cart = [];              // [{id, qty}]
let currentCat = 'todos';
let searchQuery  = '';
let orderHistory = [];

// ──────────────── LOAD STATE FROM LOCALSTORAGE ────────────────
function loadState() {
  try {
    const saved = localStorage.getItem('lp_cart');
    if (saved) cart = JSON.parse(saved);
    const hist = localStorage.getItem('lp_history');
    if (hist) orderHistory = JSON.parse(hist);
  } catch(_) {}
}

function saveCart() {
  localStorage.setItem('lp_cart', JSON.stringify(cart));
}

function saveHistory() {
  localStorage.setItem('lp_history', JSON.stringify(orderHistory));
}

// ──────────────── PRICE HELPERS ────────────────
function fmt(n) {
  return '$' + n.toLocaleString('es-CO');
}

function cartSubtotal() {
  return cart.reduce((acc, item) => {
    const dish = MENU.find(d => d.id === item.id);
    return acc + (dish ? dish.price * item.qty : 0);
  }, 0);
}

// ──────────────── RENDER MENU ────────────────
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const filtered = MENU.filter(dish => {
    const matchCat  = currentCat === 'todos' || dish.cat === currentCat;
    const matchSearch = dish.name.toLowerCase().includes(searchQuery) ||
                        dish.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <span>🔍</span>
        <p>No encontramos platos con ese criterio</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((dish, idx) => {
    const inCart = cart.find(i => i.id === dish.id);
    const qty    = inCart ? inCart.qty : 0;
    const delay  = Math.min(idx * 0.05, 0.5);

    return `
    <article class="dish-card" style="animation-delay:${delay}s">
      <div class="dish-img-wrap">
        <img src="${dish.img}" alt="${dish.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80'" />
        <span class="dish-cat-tag">${CAT_LABELS[dish.cat]}</span>
      </div>
      <div class="dish-body">
        <h3 class="dish-name">${dish.name}</h3>
        <p class="dish-desc">${dish.desc}</p>
        <div class="dish-footer">
          <span class="dish-price">${fmt(dish.price)}</span>
          ${qty === 0
            ? `<button class="btn-add" onclick="addToCart(${dish.id})">+ Agregar</button>`
            : `<div class="dish-qty-controls">
                <button class="qty-btn-inline" onclick="changeQty(${dish.id},-1)">−</button>
                <span class="qty-inline-num">${qty}</span>
                <button class="qty-btn-inline" onclick="changeQty(${dish.id},1)">+</button>
               </div>`
          }
        </div>
      </div>
    </article>`;
  }).join('');
}

// ──────────────── RENDER CART ────────────────
function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmpty   = document.getElementById('cartEmpty');
  const cartFooter  = document.getElementById('cartFooter');
  const badge       = document.getElementById('cartBadge');

  const totalQty = cart.reduce((a, i) => a + i.qty, 0);
  badge.textContent = totalQty;

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    cartItemsEl.innerHTML = '';
    cartItemsEl.appendChild(cartEmpty);
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'flex';

  cartItemsEl.innerHTML = cart.map(item => {
    const dish = MENU.find(d => d.id === item.id);
    if (!dish) return '';
    return `
    <div class="cart-item" data-id="${dish.id}">
      <img class="cart-item-img" src="${dish.img}" alt="${dish.name}"
           onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=60'" />
      <div class="cart-item-info">
        <div class="cart-item-name">${dish.name}</div>
        <div class="cart-item-unit">${fmt(dish.price)} c/u</div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${dish.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${dish.id},1)">+</button>
        </div>
        <span class="cart-item-price">${fmt(dish.price * item.qty)}</span>
        <button class="btn-remove-item" onclick="removeFromCart(${dish.id})">✕ quitar</button>
      </div>
    </div>`;
  }).join('');

  // Totals
  const sub = cartSubtotal();
  const tax = Math.round(sub * 0.19);
  const total = sub + tax;

  document.getElementById('subtotal').textContent   = fmt(sub);
  document.getElementById('taxAmount').textContent  = fmt(tax);
  document.getElementById('grandTotal').textContent = fmt(total);
}

// ──────────────── CART ACTIONS ────────────────
function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  renderMenu();
  animateBadge();
  showCartMobile();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  renderCart();
  renderMenu();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
  renderMenu();
}

function clearCart() {
  if (!confirm('¿Vaciar el carrito?')) return;
  cart = [];
  saveCart();
  renderCart();
  renderMenu();
}

function animateBadge() {
  const badge = document.getElementById('cartBadge');
  badge.classList.remove('pop');
  void badge.offsetWidth; // reflow
  badge.classList.add('pop');
}

// ──────────────── MOBILE CART ────────────────
function showCartMobile() {
  if (window.innerWidth <= 960) {
    openCartPanel();
  }
}

function openCartPanel() {
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('overlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCartPanel() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('overlay').classList.remove('visible');
  document.body.style.overflow = '';
}

// ──────────────── ORDER CONFIRMATION ────────────────
function confirmOrder() {
  const name    = document.getElementById('customerName').value.trim();
  const type    = document.querySelector('input[name="orderType"]:checked').value;
  const tableOrAddr = document.getElementById('tableOrAddress').value.trim();
  const notes   = document.getElementById('orderNotes').value.trim();

  if (!name) { alert('Por favor ingresa el nombre del cliente.'); return; }
  if (!tableOrAddr) {
    alert(type === 'mesa' ? 'Indica el número de mesa.' : 'Indica la dirección de entrega.');
    return;
  }
  if (cart.length === 0) { alert('El carrito está vacío.'); return; }

  const sub   = cartSubtotal();
  const tax   = Math.round(sub * 0.19);
  const total = sub + tax;

  const itemLines = cart.map(item => {
    const d = MENU.find(x => x.id === item.id);
    return `• ${item.qty}× ${d.name} — ${fmt(d.price * item.qty)}`;
  }).join('<br>');

  const typeLabel = type === 'mesa' ? `Mesa #${tableOrAddr}` : `Domicilio: ${tableOrAddr}`;

  const record = {
    id: Date.now(),
    date: new Date().toLocaleString('es-CO'),
    customer: name,
    typeLabel,
    items: cart.map(item => {
      const d = MENU.find(x => x.id === item.id);
      return { name: d.name, qty: item.qty, price: d.price };
    }),
    notes,
    subtotal: sub,
    tax,
    total,
  };

  orderHistory.unshift(record);
  if (orderHistory.length > 50) orderHistory.pop();
  saveHistory();

  // Summary for modal
  document.getElementById('modalSummary').innerHTML = `
    <strong>Cliente:</strong> ${name}<br>
    <strong>${typeLabel}</strong><br>
    ${notes ? `<strong>Notas:</strong> ${notes}<br>` : ''}
    <br>
    ${itemLines}<br><br>
    <strong>Subtotal:</strong> ${fmt(sub)}<br>
    <strong>IVA (19%):</strong> ${fmt(tax)}<br>
    <strong>Total:</strong> <span style="color:var(--terra);font-weight:700">${fmt(total)}</span>
  `;

  openModal('modalBackdrop');
  closeCartPanel();

  // Reset
  cart = [];
  saveCart();
  document.getElementById('customerName').value    = '';
  document.getElementById('tableOrAddress').value  = '';
  document.getElementById('orderNotes').value      = '';
  document.getElementById('radioMesa').checked     = true;
  updateTablePlaceholder();
  renderCart();
  renderMenu();
}

// ──────────────── HISTORY MODAL ────────────────
function renderHistory() {
  const list = document.getElementById('historyList');
  if (orderHistory.length === 0) {
    list.innerHTML = '<p class="history-empty">Sin pedidos registrados aún.</p>';
    return;
  }
  list.innerHTML = orderHistory.map(o => {
    const lines = o.items.map(i => `${i.qty}× ${i.name}`).join(', ');
    return `
    <div class="history-card">
      <strong>#${String(o.id).slice(-5)} — ${o.customer}</strong> · ${o.typeLabel}<br>
      ${o.date}<br>
      <span style="color:#7a6350">${lines}</span>
      ${o.notes ? `<br><em>Nota: ${o.notes}</em>` : ''}
      <span class="h-total">Total: ${fmt(o.total)}</span>
    </div>`;
  }).join('');
}

function clearHistory() {
  if (!confirm('¿Borrar todo el historial?')) return;
  orderHistory = [];
  saveHistory();
  renderHistory();
}

// ──────────────── MODAL HELPERS ────────────────
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ──────────────── ORDER TYPE PLACEHOLDER ────────────────
function updateTablePlaceholder() {
  const type = document.querySelector('input[name="orderType"]:checked').value;
  document.getElementById('tableOrAddress').placeholder =
    type === 'mesa' ? 'N° de mesa' : 'Dirección de entrega';
}

// ──────────────── CATEGORY FILTER ────────────────
function initFilters() {
  document.getElementById('categoryFilters').addEventListener('click', e => {
    if (!e.target.classList.contains('filter-btn')) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentCat = e.target.dataset.cat;
    renderMenu();
  });
}

// ──────────────── SEARCH ────────────────
function initSearch() {
  document.getElementById('searchInput').addEventListener('input', e => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderMenu();
  });
}

// ──────────────── EVENT WIRING ────────────────
function wireEvents() {
  // Cart toggle (mobile)
  document.getElementById('cartToggle').addEventListener('click', () => {
    if (window.innerWidth <= 960) {
      openCartPanel();
    } else {
      document.getElementById('cartPanel').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Close cart
  document.getElementById('closeCart').addEventListener('click', closeCartPanel);
  document.getElementById('overlay').addEventListener('click', closeCartPanel);

  // Confirm order
  document.getElementById('btnConfirm').addEventListener('click', confirmOrder);

  // Clear cart
  document.getElementById('btnClear').addEventListener('click', clearCart);

  // Close success modal → new order
  document.getElementById('btnCloseModal').addEventListener('click', () => {
    closeModal('modalBackdrop');
  });

  // History
  document.getElementById('historyBtn').addEventListener('click', () => {
    renderHistory();
    openModal('historyBackdrop');
  });
  document.getElementById('closeHistory').addEventListener('click', () => closeModal('historyBackdrop'));
  document.getElementById('btnClearHistory').addEventListener('click', clearHistory);

  // Close modals on backdrop click
  document.getElementById('modalBackdrop').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal('modalBackdrop');
  });
  document.getElementById('historyBackdrop').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal('historyBackdrop');
  });

  // Order type change
  document.querySelectorAll('input[name="orderType"]').forEach(r => {
    r.addEventListener('change', updateTablePlaceholder);
  });

  // Keyboard close modals (Escape)
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCartPanel();
      closeModal('modalBackdrop');
      closeModal('historyBackdrop');
    }
  });
}

// ──────────────── INIT ────────────────
function init() {
  loadState();
  initFilters();
  initSearch();
  wireEvents();
  renderMenu();
  renderCart();
}

document.addEventListener('DOMContentLoaded', init);
