/**
 * TUS TACITAS - LÓGICA FRONTEND (VANILLA JAVASCRIPT)
 * Arquitectura preparada para futura migración a API / Backend.
 */

// =========================================================
// 1. CONFIGURACIÓN DEL NEGOCIO (Fácil de personalizar)
// =========================================================
const STORE_CONFIG = {
  businessName: 'Flow Mood',
  currency: 'MXN',
  // Sustituir por el número real con código de país (sin signos + ni espacios)
  whatsappNumber: '961 316 0881',
  whatsappDisplay: '+52 961 316 0881',
  email: 'floowmood@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/flowmood.tx/',
    facebook: 'https://www.instagram.com/flowmood.tx/',
    tiktok: 'https://www.instagram.com/flowmood.tx/'
  },
  storageKey: 'tus_tacitas_cart_v1'
};

// =========================================================
// 2. CATÁLOGO DE PRODUCTOS (12 productos independientes)
//    Puedes agregar más objetos siguiendo la misma estructura.
// =========================================================
const PRODUCTS = [
  {
    id: 1,
    name: 'Taza Hello Kitty Moño Rosa',
    category: 'Hello Kitty',
    price: 289,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80',
    description: 'Tierna taza de cerámica en acabado brillante con detalles en rosa pastel inspirada en la estética clásica kawaii.',
    material: 'Cerámica de alta temperatura',
    capacityMl: 350,
    features: ['Apta para microondas', 'Estampado resistente al lavado', 'Asa ergonómica color pastel'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 2,
    name: 'Taza Sakura & Hello Kitty Edition',
    category: 'Hello Kitty',
    price: 349,
    image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=700&q=80',
    description: 'Edición primaveral con pétalos de cerezo y tonalidades crema ideales para tu té o café de la mañana.',
    material: 'Porcelana esmaltada',
    capacityMl: 325,
    features: ['Acabado brillante premium', 'Empaque listo para regalo', 'Diseño panorámico 360°'],
    availability: 'Últimas piezas',
    inStock: true
  },
  {
    id: 3,
    name: 'Taza Ramen & Gatito Anime',
    category: 'Anime',
    price: 269,
    image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=700&q=80',
    description: 'Inspirada en las cafeterías de Tokio, perfecta para acompañarte mientras disfrutas tu serie de anime favorita.',
    material: 'Cerámica gruesa tipo stoneware',
    capacityMl: 380,
    features: ['Conserva el calor por más tiempo', 'Colores vibrantes HD', 'Apta para lavavajillas'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 4,
    name: 'Taza Nube Mágica Shonen',
    category: 'Anime',
    price: 299,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80',
    description: 'Diseño dinámico con contraste oscuro y detalles llamativos que destacan en cualquier escritorio gamer o de estudio.',
    material: 'Cerámica mate exterior',
    capacityMl: 350,
    features: ['Textura suave al tacto', 'Impresión por sublimación premium', 'Libre de plomo'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 5,
    name: 'Taza Osito Dormilón Pastel',
    category: 'Personajes',
    price: 249,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80',
    description: 'Un diseño adorable de personaje animado que transforma cualquier bebida caliente en un abrazo reconfortante.',
    material: 'Cerámica blanca esmaltada',
    capacityMl: 330,
    features: ['Apta para microondas', 'Peso ligero y cómodo', 'Borde redondeado suave'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 6,
    name: 'Taza Aventura Cinéfila Retro',
    category: 'Personajes',
    price: 279,
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=700&q=80',
    description: 'Homenaje a los personajes animados, películas y series que marcaron generaciones enteras.',
    material: 'Cerámica de alta densidad',
    capacityMl: 355,
    features: ['Resistente a cambios de temperatura', 'Acabado satinado', 'Ideal para chocolate caliente'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 7,
    name: 'Taza Floral Vintage 1970',
    category: 'Vintage',
    price: 319,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=700&q=80',
    description: 'Estilo antiguo y romántico con motivos florales en tonos crema y palo de rosa que evocan tardes de té clásicas.',
    material: 'Porcelana fina estilo vintage',
    capacityMl: 300,
    features: ['Detalle clásico en el borde', 'Estética cottagecore', 'Pieza ligera de colección'],
    availability: 'Últimas piezas',
    inStock: true
  },
  {
    id: 8,
    name: 'Taza Café Parisino Antigua',
    category: 'Vintage',
    price: 329,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80',
    description: 'Inspirada en los bistrós europeos antiguos con tipografía clásica y un encantador esmaltado color marfil.',
    material: 'Cerámica artesanal esmaltada',
    capacityMl: 340,
    features: ['Efecto envejecido sutil', 'Base antiderrapante', 'Apta para café y té'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 9,
    name: 'Taza Personalizada con Nombre',
    category: 'Personalizadas',
    price: 239,
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=700&q=80',
    description: 'Agrega tu nombre, inicial o frase favorita en tipografía elegante. El regalo ideal para cumpleaños o aniversarios.',
    material: 'Cerámica AAA sublimable',
    capacityMl: 325,
    features: ['Personalización incluida', 'Envío de vista previa por WhatsApp', 'Apta para microondas'],
    availability: 'Bajo pedido (24-48h)',
    inStock: true
  },
  {
    id: 10,
    name: 'Taza Pareja & Fechas Especiales',
    category: 'Personalizadas',
    price: 259,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80',
    description: 'Crea un diseño único con fechas memorables, iniciales o una dedicatoria especial llena de ternura.',
    material: 'Cerámica de alta calidad',
    capacityMl: 350,
    features: ['Diseño creativo a medida', 'Tinta de alta durabilidad', 'Empaque protector'],
    availability: 'En stock',
    inStock: true
  },
  {
    id: 11,
    name: 'Taza Edición Dorada Minimal',
    category: 'Colección',
    price: 399,
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=700&q=80',
    description: 'Pieza de colección numerada con acentos suaves y silueta contemporánea pensada para verdaderos amantes del diseño.',
    material: 'Porcelana premium',
    capacityMl: 360,
    features: ['Edición limitada', 'Acabado ultra suave', 'Certificado de colección'],
    availability: 'Últimas piezas',
    inStock: true
  },
  {
    id: 12,
    name: 'Taza Galaxia Pastel de Colección',
    category: 'Colección',
    price: 379,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80',
    description: 'Efecto degradado en rosa, crema y destellos sutiles que hace de cada taza una pequeña obra irrepetible.',
    material: 'Gres cerámico esmaltado',
    capacityMl: 400,
    features: ['Esmalte reactivo único', 'Gran capacidad 400 ml', 'Asa ergonómica amplia'],
    availability: 'En stock',
    inStock: true
  }
];

// =========================================================
// 3. ESTADO DE LA APLICACIÓN
// =========================================================
let state = {
  selectedCategory: 'Todas',
  searchQuery: '',
  cart: loadCartFromStorage()
};

// =========================================================
// 4. REFERENCIAS AL DOM
// =========================================================
const dom = {
  header: document.getElementById('siteHeader'),
  menuToggle: document.getElementById('menuToggle'),
  mainNav: document.getElementById('mainNav'),
  searchInput: document.getElementById('searchInput'),
  filterPills: document.getElementById('filterPills'),
  resultsCount: document.getElementById('resultsCount'),
  productsGrid: document.getElementById('productsGrid'),

  // Modal
  modalBackdrop: document.getElementById('productModalBackdrop'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  modalContent: document.getElementById('modalContent'),

  // Carrito
  openCartBtn: document.getElementById('openCartBtn'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartBadge: document.getElementById('cartBadge'),
  cartDrawerCount: document.getElementById('cartDrawerCount'),
  cartItemsContainer: document.getElementById('cartItemsContainer'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartTotal: document.getElementById('cartTotal'),
  checkoutWhatsappBtn: document.getElementById('checkoutWhatsappBtn'),
  clearCartBtn: document.getElementById('clearCartBtn'),

  // Toast
  toastContainer: document.getElementById('toastContainer')
};

// =========================================================
// 5. UTILIDADES
// =========================================================
function formatMXN(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: STORE_CONFIG.currency,
    minimumFractionDigits: 2
  }).format(amount);
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORE_CONFIG.storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('No se pudo leer localStorage:', error);
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(STORE_CONFIG.storageKey, JSON.stringify(state.cart));
  } catch (error) {
    console.warn('No se pudo guardar en localStorage:', error);
  }
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

// =========================================================
// 6. CONFIGURACIÓN DE DATOS DE CONTACTO
// =========================================================
function initContactSection() {
  const businessEl = document.getElementById('contactBusinessName');
  const waDisplay = document.getElementById('contactWhatsappDisplay');
  const emailLink = document.getElementById('contactEmailLink');
  const waBtn = document.getElementById('whatsappBtn');
  const igLink = document.getElementById('socialInstagram');
  const fbLink = document.getElementById('socialFacebook');
  const ttLink = document.getElementById('socialTiktok');
  const yearEl = document.getElementById('currentYear');

  if (businessEl) businessEl.textContent = STORE_CONFIG.businessName;
  if (waDisplay) waDisplay.textContent = STORE_CONFIG.whatsappDisplay;
  if (emailLink) {
    emailLink.textContent = STORE_CONFIG.email;
    emailLink.href = `mailto:${STORE_CONFIG.email}`;
  }
  if (waBtn) {
    const msg = encodeURIComponent(`¡Hola ${STORE_CONFIG.businessName}! Me gustaría recibir información sobre sus tazas de cerámica.`);
    waBtn.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${msg}`;
  }
  if (igLink) igLink.href = STORE_CONFIG.social.instagram;
  if (fbLink) fbLink.href = STORE_CONFIG.social.facebook;
  if (ttLink) ttLink.href = STORE_CONFIG.social.tiktok;
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// =========================================================
// 7. RENDERIZADO DEL CATÁLOGO Y FILTROS
// =========================================================
function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const matchesCategory =
      state.selectedCategory === 'Todas' || product.category === state.selectedCategory;
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  dom.resultsCount.textContent =
    filtered.length === 1
      ? 'Mostrando 1 taza'
      : `Mostrando ${filtered.length} tazas`;

  if (filtered.length === 0) {
    dom.productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No encontramos coincidencias</h3>
        <p>Intenta con otro término de búsqueda o cambia la categoría seleccionada.</p>
        <button class="btn btn-primary" id="resetFiltersBtn">Ver todas las tazas</button>
      </div>
    `;
    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.selectedCategory = 'Todas';
        state.searchQuery = '';
        dom.searchInput.value = '';
        updateActiveFilterButton('Todas');
        renderProducts();
      });
    }
    return;
  }

  dom.productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media" data-action="details" data-id="${product.id}" role="button" tabindex="0" aria-label="Ver detalles de ${product.name}">
          <span class="product-category-badge">${product.category}</span>
          <img src="${product.image}" alt="${product.name} - ${product.category}" loading="lazy" />
        </div>
        <div class="product-body">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${formatMXN(product.price)}</p>
          <div class="product-actions">
            <button class="btn btn-soft" data-action="details" data-id="${product.id}">Ver detalles</button>
            <button class="btn btn-primary" data-action="add" data-id="${product.id}">Añadir</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function updateActiveFilterButton(category) {
  const buttons = dom.filterPills.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

// =========================================================
// 8. MODAL DE DETALLES DEL PRODUCTO
// =========================================================
function openProductModal(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const stockClass = product.availability.toLowerCase().includes('últimas')
    ? 'stock-low'
    : 'stock-in';

  dom.modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-image-wrap">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="modal-details">
        <div class="modal-meta-top">
          <span class="modal-cat">${product.category}</span>
          <span class="stock-badge ${stockClass}">${product.availability}</span>
        </div>
        <h3 class="modal-title" id="modalTitle">${product.name}</h3>
        <p class="modal-price">${formatMXN(product.price)}</p>
        <p class="modal-desc">${product.description}</p>

        <div class="modal-specs">
          <div>
            <span class="spec-label">Material</span>
            <span class="spec-val">${product.material}</span>
          </div>
          <div>
            <span class="spec-label">Capacidad</span>
            <span class="spec-val">${product.capacityMl} ml</span>
          </div>
        </div>

        <div class="modal-features">
          <h4>Características especiales</h4>
          <ul>
            ${product.features.map((feat) => `<li>${feat}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-actions">
          <button class="btn btn-soft" id="modalAddToCartBtn" data-id="${product.id}">Añadir al carrito</button>
          <button class="btn btn-primary" id="modalBuyNowBtn" data-id="${product.id}">Comprar ahora</button>
        </div>
      </div>
    </div>
  `;

  dom.modalBackdrop.classList.add('open');
  dom.modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
    addToCart(product.id);
  });

  document.getElementById('modalBuyNowBtn').addEventListener('click', () => {
    addToCart(product.id);
    closeProductModal();
    openCartDrawer();
  });

  dom.closeModalBtn.focus();
}

function closeProductModal() {
  dom.modalBackdrop.classList.remove('open');
  dom.modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

// =========================================================
// 9. LÓGICA DEL CARRITO DE COMPRAS
// =========================================================
function addToCart(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id: product.id, quantity: 1 });
  }

  saveCartToStorage();
  renderCart();
  showToast(`"${product.name}" se añadió a tu carrito`);
}

function updateQuantity(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }

  saveCartToStorage();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((entry) => entry.id !== productId);
  saveCartToStorage();
  renderCart();
  showToast('Producto eliminado del carrito');
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  saveCartToStorage();
  renderCart();
  showToast('Carrito vaciado');
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  dom.cartBadge.textContent = totalItems;
  dom.cartDrawerCount.textContent = `(${totalItems})`;

  if (state.cart.length === 0) {
    dom.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon" aria-hidden="true">🛍️</div>
        <h3>Tu carrito está vacío</h3>
        <p>Explora nuestro catálogo y elige esa tacita que te representa.</p>
      </div>
    `;
    dom.cartSubtotal.textContent = formatMXN(0);
    dom.cartTotal.textContent = formatMXN(0);
    dom.checkoutWhatsappBtn.disabled = true;
    dom.checkoutWhatsappBtn.style.opacity = '0.6';
    return;
  }

  let subtotal = 0;

  dom.cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return '';
      const itemSubtotal = product.price * entry.quantity;
      subtotal += itemSubtotal;

      return `
        <div class="cart-item" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" class="cart-item-img" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <span class="cart-item-name">${product.name}</span>
              <button class="cart-item-remove" data-cart-action="remove" data-id="${product.id}" aria-label="Eliminar ${product.name}">&times;</button>
            </div>
            <span class="cart-item-price">${formatMXN(product.price)} c/u</span>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button class="qty-btn" data-cart-action="decrease" data-id="${product.id}" aria-label="Disminuir cantidad">−</button>
                <span class="qty-value">${entry.quantity}</span>
                <button class="qty-btn" data-cart-action="increase" data-id="${product.id}" aria-label="Aumentar cantidad">+</button>
              </div>
              <span class="cart-item-subtotal">${formatMXN(itemSubtotal)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  dom.cartSubtotal.textContent = formatMXN(subtotal);
  dom.cartTotal.textContent = formatMXN(subtotal);
  dom.checkoutWhatsappBtn.disabled = false;
  dom.checkoutWhatsappBtn.style.opacity = '1';
}

function openCartDrawer() {
  dom.cartDrawer.classList.add('open');
  dom.cartOverlay.classList.add('open');
  dom.cartDrawer.setAttribute('aria-hidden', 'false');
  dom.openCartBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}

function closeCartDrawer() {
  dom.cartDrawer.classList.remove('open');
  dom.cartOverlay.classList.remove('open');
  dom.cartDrawer.setAttribute('aria-hidden', 'true');
  dom.openCartBtn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
}

function checkoutViaWhatsapp() {
  if (state.cart.length === 0) return;

  let total = 0;
  const lines = state.cart.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return '';
    const sub = product.price * entry.quantity;
    total += sub;
    return `• ${entry.quantity}x ${product.name} (${formatMXN(sub)})`;
  });

  const message = encodeURIComponent(
    `¡Hola ${STORE_CONFIG.businessName}! Quisiera hacer el siguiente pedido:\n\n${lines.join('\n')}\n\nTotal estimado: ${formatMXN(total)}\n¿Me confirman disponibilidad?`
  );

  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
}

// =========================================================
// 10. MENÚ MÓVIL Y EVENTOS GLOBALES
// =========================================================
function toggleMobileMenu() {
  const isOpen = dom.mainNav.classList.toggle('open');
  dom.menuToggle.classList.toggle('active', isOpen);
  dom.menuToggle.setAttribute('aria-expanded', String(isOpen));
}

function closeMobileMenu() {
  dom.mainNav.classList.remove('open');
  dom.menuToggle.classList.remove('active');
  dom.menuToggle.setAttribute('aria-expanded', 'false');
}

function bindEvents() {
  // Sombra en header al hacer scroll
  window.addEventListener('scroll', () => {
    dom.header.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Menú hamburguesa
  dom.menuToggle.addEventListener('click', toggleMobileMenu);
  dom.mainNav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Buscador
  dom.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  // Filtros de categoría
  dom.filterPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.selectedCategory = btn.dataset.category;
    updateActiveFilterButton(state.selectedCategory);
    renderProducts();
  });

  // Delegación de eventos en tarjetas de producto
  dom.productsGrid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-action]');
    if (!trigger) return;
    const id = Number(trigger.dataset.id);
    if (trigger.dataset.action === 'details') {
      openProductModal(id);
    } else if (trigger.dataset.action === 'add') {
      addToCart(id);
    }
  });

  // Accesibilidad con teclado en la imagen de la tarjeta
  dom.productsGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const media = e.target.closest('.product-media');
      if (media) {
        e.preventDefault();
        openProductModal(Number(media.dataset.id));
      }
    }
  });

  // Modal eventos
  dom.closeModalBtn.addEventListener('click', closeProductModal);
  dom.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === dom.modalBackdrop) closeProductModal();
  });

  // Carrito eventos
  dom.openCartBtn.addEventListener('click', openCartDrawer);
  dom.closeCartBtn.addEventListener('click', closeCartDrawer);
  dom.cartOverlay.addEventListener('click', closeCartDrawer);
  dom.clearCartBtn.addEventListener('click', clearCart);
  dom.checkoutWhatsappBtn.addEventListener('click', checkoutViaWhatsapp);

  dom.cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cart-action]');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.cartAction;
    if (action === 'increase') updateQuantity(id, 1);
    if (action === 'decrease') updateQuantity(id, -1);
    if (action === 'remove') removeFromCart(id);
  });

  // Cerrar modales y menús con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dom.modalBackdrop.classList.contains('open')) closeProductModal();
      if (dom.cartDrawer.classList.contains('open')) closeCartDrawer();
      if (dom.mainNav.classList.contains('open')) closeMobileMenu();
    }
  });
}

// =========================================================
// 11. INICIALIZACIÓN
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initContactSection();
  renderProducts();
  renderCart();
  bindEvents();
});