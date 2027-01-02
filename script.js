

// ECLIPSOR - CATÁLOGO Y FUNCIONES DE LA TIENDA

const STORE = {
  whatsapp: '573008152266',
  instagram: 'https://www.instagram.com/eclipsor_col?lqvp=MXBncGg5cHZwOWtnbA==',
  currency: 'es-CO',
  currencyCode: 'COP'
};

const products = [
  {
    id: 6,
    name: 'Conjunto deportivo negro técnico',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-negro-tech.webp',
    sizes: ['Por confirmar'],
    colors: ['Negro'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 1,
    name: 'Conjunto deportivo azul eléctrico / negro',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-azul-negro.webp',
    sizes: ['Por confirmar'],
    colors: ['Azul eléctrico / Negro'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 2,
    name: 'Conjunto deportivo gris / carbón',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-gris-carbon.webp',
    sizes: ['Por confirmar'],
    colors: ['Gris / Carbón'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 3,
    name: 'Conjunto deportivo gris / lima',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-gris-lima.webp',
    sizes: ['Por confirmar'],
    colors: ['Gris / Lima / Negro'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 4,
    name: 'Conjunto deportivo negro / rojo',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-negro-rojo.webp',
    sizes: ['Por confirmar'],
    colors: ['Negro / Rojo'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 5,
    name: 'Conjunto deportivo gris claro',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-gris-claro.webp',
    sizes: ['Por confirmar'],
    colors: ['Gris claro'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 7,
    name: 'Conjunto deportivo negro / gris',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-negro-gris.webp',
    sizes: ['Por confirmar'],
    colors: ['Negro / Gris'],
    note: 'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 8,
    name: 'Conjunto deportivo NOCTA gris carbón',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-nocta-gris-fondo-gris.jpg.PNG.jpg',
    sizes: ['XXL (XL)', 'XL (L)', 'L (M)'],
    colors: ['Gris carbón'],
    note: 'Tallaje reducido. Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'
  },
  {
    id: 9,
    name: 'Conjunto deportivo Nike gris / negro',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: 'conjunto-nike-gris-negro.webp.PNG',
    sizes: ['XL'],
    colors: ['Gris / Negro'],
    note: 'Incluye chaqueta y pantalón.'
  },
  {
    id: 10,
    name: 'Conjunto deportivo Supreme negro',
    category: 'conjuntos',
    price: 299000,
    tag: 'NUEVO',
    image: '%20conjunto-supreme-negro.webp.PNG',
    sizes: ['XL'],
    colors: ['Negro'],
    note: 'Incluye chaqueta y pantalón.'
  }
];

// IMAGEN DE RESPALDO
const fallbackImage =
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80';

const money = value =>
  new Intl.NumberFormat(STORE.currency, {
    style: 'currency',
    currency: STORE.currencyCode,
    maximumFractionDigits: 0
  }).format(value);

let activeFilter = 'todos';

let cart = JSON.parse(
  localStorage.getItem('eclipsor_cart_v2') || '[]'
);

const grid = document.getElementById('productGrid');
const toast = document.getElementById('toast');

function safeImage(url) {
  return url;
}


// COLECCIÓN INTERACTIVA ECLIPSOR
let activeCollectionIndex = 0;

function renderCollection() {
  const rail = document.getElementById('collectionRail');
  const image = document.getElementById('collectionImage');
  if (!rail || !image || !products.length) return;

  const current = products[activeCollectionIndex];
  rail.innerHTML = products.map((product, index) => `
    <button
      type="button"
      class="collection-thumb ${index === activeCollectionIndex ? 'active' : ''}"
      data-collection-index="${index}"
      aria-label="Ver ${product.name}"
      aria-pressed="${index === activeCollectionIndex ? 'true' : 'false'}"
    >
      <img src="${safeImage(product.image)}" alt="" loading="lazy"
        onerror="this.onerror=null;this.src='${fallbackImage}'">
      <span>${String(index + 1).padStart(2, '0')}</span>
    </button>
  `).join('');

  image.src = safeImage(current.image);
  image.alt = current.name;
  image.onerror = function () {
    this.onerror = null;
    this.src = fallbackImage;
  };

  document.getElementById('collectionIndex').textContent =
    `${String(activeCollectionIndex + 1).padStart(2, '0')} / ${String(products.length).padStart(2, '0')}`;
  document.getElementById('collectionCategory').textContent =
    current.category.toUpperCase();
  document.getElementById('collectionName').textContent = current.name;
  document.getElementById('collectionNote').textContent = current.note || '';
  document.getElementById('collectionPrice').textContent = money(current.price);
}

function selectCollectionProduct(index) {
  if (!products.length) return;
  activeCollectionIndex = (index + products.length) % products.length;
  renderCollection();
}

document.getElementById('collectionRail')?.addEventListener('click', event => {
  const thumb = event.target.closest('[data-collection-index]');
  if (!thumb) return;
  selectCollectionProduct(Number(thumb.dataset.collectionIndex));
});

document.getElementById('collectionPrev')?.addEventListener('click', () => {
  selectCollectionProduct(activeCollectionIndex - 1);
});

document.getElementById('collectionNext')?.addEventListener('click', () => {
  selectCollectionProduct(activeCollectionIndex + 1);
});

document.getElementById('collectionView')?.addEventListener('click', () => {
  const current = products[activeCollectionIndex];
  activeFilter = current.category;
  document.querySelectorAll('.filter').forEach(button => {
    button.classList.toggle('active', button.dataset.filter === activeFilter);
  });
  renderProducts();
});

// MOSTRAR PRODUCTOS
function renderProducts() {
  const term = (
    document.getElementById('searchInput')?.value || ''
  ).trim().toLowerCase();

  const list = products.filter(p =>
    (activeFilter === 'todos' || p.category === activeFilter) &&
    `${p.name} ${p.category}`.toLowerCase().includes(term)
  );

  document.getElementById('resultsCount').textContent =
    `${list.length} PRODUCTOS`;

  grid.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-image">
        <img
          src="${safeImage(p.image)}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${fallbackImage}'"
        >
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
      </div>

      <div class="product-info">
        <span class="product-category">${p.category}</span>

        <h3 class="product-name">${p.name}</h3>

        <div class="product-price">${money(p.price)}</div>

        <p class="product-note">${p.note}</p>

        <div class="product-controls">
          <select class="size-select" aria-label="Talla de ${p.name}">
            ${p.sizes.map(s =>
              `<option value="${s}">${p.sizes.length === 1 ? 'Talla: ' : ''}${s}</option>`
            ).join('')}
          </select>

          <select class="color-select" aria-label="Color de ${p.name}">
            ${p.colors.map(c =>
              `<option value="${c}">${c}</option>`
            ).join('')}
          </select>
        </div>

        <div class="product-actions">
          <button class="small-action primary add-cart" data-id="${p.id}">
            Agregar al carrito +
          </button>

          <button class="small-action buy-whatsapp" data-id="${p.id}">
            Comprar por WhatsApp
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// GUARDAR CARRITO
function persist() {
  localStorage.setItem(
    'eclipsor_cart_v2',
    JSON.stringify(cart)
  );
  renderCart();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function selection(id) {
  const card = document.querySelector(
    `.product-card[data-id="${id}"]`
  );

  return {
    size: card.querySelector('.size-select').value,
    color: card.querySelector('.color-select').value
  };
}

// AGREGAR AL CARRITO
function addToCart(id) {
  const p = products.find(x => x.id === id);
  const chosen = selection(id);

  const key = `${id}-${chosen.size}-${chosen.color}`;

  const existing = cart.find(x => x.key === key);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      key,
      id,
      size: chosen.size,
      color: chosen.color,
      qty: 1
    });
  }

  persist();
  showToast('Producto agregado a tu carrito');
}

// WHATSAPP
function waLink(message) {
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
}

function buyOne(id) {
  const p = products.find(x => x.id === id);
  const chosen = selection(id);
  const imageUrl = new URL(p.image, window.location.href).href;

  const message =
    `Hola Eclipsor, quiero comprar:\n` +
    `Producto: ${p.name}\n` +
    `Talla: ${chosen.size}\n` +
    `Color: ${chosen.color}\n` +
    `Nota: ${p.note}\n` +
    `Cantidad: 1\n` +
    `Total: ${money(p.price)}\n` +
    `Foto del producto: ${imageUrl}\n\n` +
    `¿Me confirmas disponibilidad y envío?`;

  window.open(waLink(message), '_blank', 'noopener');
}

// ACTUALIZAR CARRITO
function renderCart() {
  const count = cart.reduce((n, x) => n + x.qty, 0);

  document.getElementById('cartCount').textContent = count;
  document.getElementById('drawerCount').textContent = `(${count})`;

  const items = document.getElementById('cartItems');
  const empty = document.getElementById('cartEmpty');
  const footer = document.getElementById('drawerFooter');

  if (!cart.length) {
    items.innerHTML = '';
    empty.style.display = 'block';
    footer.style.display = 'none';
  } else {
    empty.style.display = 'none';
    footer.style.display = 'block';

    items.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);

      return `
        <div class="cart-row">
          <img src="${safeImage(p.image)}" alt="">

          <div>
            <h4>${p.name}</h4>
            <p>${item.size} · ${item.color}</p>
            <strong>${money(p.price * item.qty)}</strong>

            <div class="qty-controls">
              <button data-qty="-1" data-key="${item.key}">−</button>
              <span>${item.qty}</span>
              <button data-qty="1" data-key="${item.key}">+</button>
            </div>
          </div>

          <button
            class="remove-item"
            data-remove="${item.key}"
            aria-label="Eliminar"
          >×</button>
        </div>
      `;
    }).join('');
  }

  document.getElementById('cartTotal').textContent =
    money(
      cart.reduce(
        (n, item) =>
          n + products.find(p => p.id === item.id).price * item.qty,
        0
      )
    );
}

// ABRIR Y CERRAR CARRITO
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('drawerBackdrop').classList.add('open');

  document.getElementById('cartDrawer')
    .setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('drawerBackdrop').classList.remove('open');

  document.getElementById('cartDrawer')
    .setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';
}

// EVENTOS DE PRODUCTOS
grid.addEventListener('click', e => {
  const add = e.target.closest('.add-cart');
  const buy = e.target.closest('.buy-whatsapp');

  if (add) addToCart(Number(add.dataset.id));
  if (buy) buyOne(Number(buy.dataset.id));
});

// FILTROS
document.getElementById('filterList').addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;

  activeFilter = btn.dataset.filter;

  document.querySelectorAll('.filter').forEach(x =>
    x.classList.toggle('active', x === btn)
  );

  renderProducts();
});

document.querySelectorAll('[data-category]').forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.category;

    document.querySelectorAll('.filter').forEach(x =>
      x.classList.toggle('active', x.dataset.filter === activeFilter)
    );

    renderProducts();

    document.getElementById('productos')
      .scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('[data-nav-filter]').forEach(a => {
  a.addEventListener('click', () => {
    activeFilter = a.dataset.navFilter;

    document.querySelectorAll('.filter').forEach(x =>
      x.classList.toggle('active', x.dataset.filter === activeFilter)
    );

    renderProducts();

    document.getElementById('desktopNav')
      ?.classList.remove('mobile-open');
  });
});

// CONTROLES DEL CARRITO
document.getElementById('cartOpen')
  .addEventListener('click', openCart);

document.getElementById('cartClose')
  .addEventListener('click', closeCart);

document.getElementById('drawerBackdrop')
  .addEventListener('click', closeCart);

document.getElementById('continueShopping')
  .addEventListener('click', closeCart);

document.getElementById('cartItems').addEventListener('click', e => {
  const qty = e.target.closest('[data-qty]');
  const remove = e.target.closest('[data-remove]');

  if (qty) {
    const item = cart.find(x => x.key === qty.dataset.key);

    item.qty += Number(qty.dataset.qty);

    if (item.qty <= 0) {
      cart = cart.filter(x => x !== item);
    }

    persist();
  }

  if (remove) {
    cart = cart.filter(x => x.key !== remove.dataset.remove);
    persist();
  }
});

// BUSCADOR
document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchPanel').classList.toggle('open');
  document.getElementById('searchInput').focus();
});

document.getElementById('searchClose').addEventListener('click', () => {
  document.getElementById('searchPanel').classList.remove('open');
});

document.getElementById('searchInput')
  .addEventListener('input', renderProducts);

// MENÚ MÓVIL
document.getElementById('menuToggle').addEventListener('click', () => {
  document.querySelector('.desktop-nav')
    .classList.toggle('mobile-open');
});

// COMBOS
document.getElementById('comboButton').addEventListener('click', () => {
  const msg =
    'Hola Eclipsor, quiero información del combo Street + Time anunciado en la web. ¿Me confirmas referencias y disponibilidad?';

  window.open(waLink(msg), '_blank', 'noopener');
});

// WHATSAPP DEL FOOTER
document.getElementById('footerWhatsapp').href =
  waLink('Hola Eclipsor, quisiera más información sobre sus productos.');

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCart();
});

// FINALIZAR COMPRA POR WHATSAPP
function checkoutByWhatsApp() {
  if (!cart.length) return;

  const lines = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `• ${product.name} | Talla: ${item.size} | Color: ${item.color} | Cantidad: ${item.qty} | ${money(product.price * item.qty)}`;
  });

  const total = cart.reduce(
    (sum, item) =>
      sum + products.find(p => p.id === item.id).price * item.qty,
    0
  );

  // Un único enlace abre una galería con las fotos de todos los productos del pedido.
  // Si el cliente lleva varias unidades de una misma referencia, la foto aparece una sola vez.
  const imageUrls = [...new Set(
    cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return new URL(product.image, window.location.href).href;
    })
  )];

  const galleryUrl = new URL('pedido-fotos.html', window.location.href);
  imageUrls.forEach(url => galleryUrl.searchParams.append('foto', url));

  const message =
    `Hola Eclipsor, quiero realizar este pedido:\n` +
    `${lines.join('\n')}\n` +
    `TOTAL: ${money(total)}\n` +
    `Fotos de los productos: ${galleryUrl.href}\n\n` +
    `¿Me confirman disponibilidad, envío y medios de pago?`;

  window.open(waLink(message), '_blank', 'noopener');
}

document.getElementById('checkoutButton')
  ?.addEventListener('click', checkoutByWhatsApp);

// INICIAR TIENDA
renderCollection();
renderProducts();
renderCart();
