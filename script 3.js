// ECLIPSOR — configura aquí los datos reales de tu tienda antes de publicar.
const STORE = {
  whatsapp: '573008152266',
  instagram: 'https://www.instagram.com/eclipsor_col?lqvp=MXBncGg5cHZwOWtnbA==',
  currency: 'es-CO',
  currencyCode: 'COP'
};
const products = [
  {id:6,name:'Conjunto deportivo negro técnico',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-negro-tech.webp',sizes:['Por confirmar'],colors:['Negro'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:1,name:'Conjunto deportivo azul eléctrico / negro',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-azul-negro.webp',sizes:['Por confirmar'],colors:['Azul eléctrico / Negro'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:2,name:'Conjunto deportivo gris / carbón',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-gris-carbon.webp',sizes:['Por confirmar'],colors:['Gris / Carbón'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:3,name:'Conjunto deportivo gris / lima',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-gris-lima.webp',sizes:['Por confirmar'],colors:['Gris / Lima / Negro'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:4,name:'Conjunto deportivo negro / rojo',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-negro-rojo.webp',sizes:['Por confirmar'],colors:['Negro / Rojo'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:5,name:'Conjunto deportivo gris claro',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-gris-claro.webp',sizes:['Por confirmar'],colors:['Gris claro'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:7,name:'Conjunto deportivo negro / gris',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-negro-gris.webp',sizes:['Por confirmar'],colors:['Negro / Gris'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'}
];
// URL de imagen de respaldo para cualquier foto de catálogo que no cargue.
const fallbackImage = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80';
const money = value => new Intl.NumberFormat(STORE.currency,{style:'currency',currency:STORE.currencyCode,maximumFractionDigits:0}).format(value);
let activeFilter='todos'; let cart=JSON.parse(localStorage.getItem('eclipsor_cart_v2')||'[]');
const grid=document.getElementById('productGrid'); const toast=document.getElementById('toast');
function safeImage(url){return url;}
function renderProducts(){const term=(document.getElementById('searchInput')?.value||'').trim().toLowerCase();const list=products.filter(p=>(activeFilter==='todos'||p.category===activeFilter)&&(`${p.name} ${p.category}`).toLowerCase().includes(term));document.getElementById('resultsCount').textContent=`${list.length} PRODUCTOS`;grid.innerHTML=list.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-image"><img src="${safeImage(p.image)}" alt="${p.name}" loading="lazy" onerror="this.src='${fallbackImage}'">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}</div><div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><div class="product-price">${money(p.price)}</div><p class="product-note">${p.note}</p><div class="product-controls"><select class="size-select" aria-label="Talla de ${p.name}">${p.sizes.map(s=>`<option value="${s}">${p.sizes.length===1?'Talla: ':''}${s}</option>`).join('')}</select><select class="color-select" aria-label="Color de ${p.name}">${p.colors.map(c=>`<option value="${c}">${c}</option>`).join('')}</select></div><div class="product-actions"><button class="small-action primary add-cart" data-id="${p.id}">Agregar al carrito +</button><button class="small-action buy-whatsapp" data-id="${p.id}"><svg class="whatsapp-button-icon" viewBox="0 0 32 32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16 3.2a12.1 12.1 0 0 0-10.4 18.3L4 28l6.7-1.7A12.1 12.1 0 1 0 16 3.2Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.1 8.8c-.7.1-1.4.8-1.6 1.5-.4 1.3.1 3.2 1.2 5.1 1.5 2.6 3.7 4.8 6.3 6.3 1.9 1.1 3.8 1.6 5.1 1.2.7-.2 1.4-.9 1.5-1.6l.2-1.5c.1-.5-.2-.9-.6-1.1l-2.8-1.3c-.4-.2-.8-.1-1.1.2l-1.2 1.2c-1.7-.8-3-2.1-3.8-3.8l1.2-1.2c.3-.3.4-.7.2-1.1l-1.3-2.8c-.2-.4-.6-.7-1.1-.6l-2.2.3Z" style="fill:currentColor;stroke:none"/></svg>Comprar por WhatsApp</button></div></div></article>`).join('');}
function persist(){localStorage.setItem('eclipsor_cart_v2',JSON.stringify(cart));renderCart();}
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200);}
function selection(id){const card=document.querySelector(`.product-card[data-id="${id}"]`);return{size:card.querySelector('.size-select').value,color:card.querySelector('.color-select').value};}
function addToCart(id){const p=products.find(x=>x.id===id);const chosen=selection(id);const key=`${id}-${chosen.size}-${chosen.color}`;const existing=cart.find(x=>x.key===key);if(existing)existing.qty++;else cart.push({key,id,size:chosen.size,color:chosen.color,qty:1});persist();showToast('Producto agregado a tu carrito');}
function waLink(message){return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;}
function buyOne(id){const p=products.find(x=>x.id===id);const chosen=selection(id);const message=`Hola Eclipsor, quiero comprar:\nProducto: ${p.name}\nTalla: ${chosen.size}\nColor: ${chosen.color}\nNota: Los tenis de la fotografía son decorativos y no están incluidos.\nCantidad: 1\nTotal: ${money(p.price)}\n\n¿Me confirmas disponibilidad y envío?`;window.open(waLink(message),'_blank','noopener');}
function renderCart(){const count=cart.reduce((n,x)=>n+x.qty,0);document.getElementById('cartCount').textContent=count;document.getElementById('drawerCount').textContent=`(${count})`;const items=document.getElementById('cartItems');const empty=document.getElementById('cartEmpty');const footer=document.getElementById('drawerFooter');if(!cart.length){items.innerHTML='';empty.style.display='block';footer.style.display='none';}else{empty.style.display='none';footer.style.display='block';items.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-row"><img src="${safeImage(p.image)}" alt=""><div><h4>${p.name}</h4><p>${item.size} · ${item.color}</p><strong>${money(p.price*item.qty)}</strong><div class="qty-controls"><button data-qty="-1" data-key="${item.key}">−</button><span>${item.qty}</span><button data-qty="1" data-key="${item.key}">+</button></div></div><button class="remove-item" data-remove="${item.key}" aria-label="Eliminar">×</button></div>`}).join('');}document.getElementById('cartTotal').textContent=money(cart.reduce((n,item)=>n+products.find(p=>p.id===item.id).price*item.qty,0));}
function openCart(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('drawerBackdrop').classList.add('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeCart(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('drawerBackdrop').classList.remove('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','true');document.body.style.overflow='';}
grid.addEventListener('click',e=>{const add=e.target.closest('.add-cart');const buy=e.target.closest('.buy-whatsapp');if(add)addToCart(Number(add.dataset.id));if(buy)buyOne(Number(buy.dataset.id));});
document.getElementById('filterList').addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;activeFilter=btn.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===btn));renderProducts();});
document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{activeFilter=btn.dataset.category;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));renderProducts();document.getElementById('productos').scrollIntoView({behavior:'smooth'});}));
document.querySelectorAll('[data-nav-filter]').forEach(a=>a.addEventListener('click',()=>{activeFilter=a.dataset.navFilter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));renderProducts();document.getElementById('desktopNav')?.classList.remove('mobile-open');}));
document.getElementById('cartOpen').addEventListener('click',openCart);document.getElementById('cartClose').addEventListener('click',closeCart);document.getElementById('drawerBackdrop').addEventListener('click',closeCart);document.getElementById('continueShopping').addEventListener('click',closeCart);
document.getElementById('cartItems').addEventListener('click',e=>{const qty=e.target.closest('[data-qty]');const remove=e.target.closest('[data-remove]');if(qty){const item=cart.find(x=>x.key===qty.dataset.key);item.qty+=Number(qty.dataset.qty);if(item.qty<=0)cart=cart.filter(x=>x!==item);persist();}if(remove){cart=cart.filter(x=>x.key!==remove.dataset.remove);persist();}});
document.getElementById('searchToggle').addEventListener('click',()=>{document.getElementById('searchPanel').classList.toggle('open');document.getElementById('searchInput').focus();});document.getElementById('searchClose').addEventListener('click',()=>document.getElementById('searchPanel').classList.remove('open'));document.getElementById('searchInput').addEventListener('input',renderProducts);
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.desktop-nav').classList.toggle('mobile-open'));
document.getElementById('comboButton').addEventListener('click',()=>{const msg='Hola Eclipsor, quiero información del combo Street + Time anunciado en la web. ¿Me confirmas referencias y disponibilidad?';window.open(waLink(msg),'_blank','noopener');});
document.getElementById('footerWhatsapp').href=waLink('Hola Eclipsor, quisiera más información sobre sus productos.');
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();});
renderProducts();renderCart();


/* ECLIPSOR MEMBERS — integración con el HTML actual (memberOverlay). */
const ECLIP_SUPABASE_CONFIG = window.ECLIPSOR_SUPABASE || {};
const supabaseReady = !!(window.supabase && ECLIP_SUPABASE_CONFIG.url && ECLIP_SUPABASE_CONFIG.anonKey);
const db = supabaseReady ? window.supabase.createClient(ECLIP_SUPABASE_CONFIG.url, ECLIP_SUPABASE_CONFIG.anonKey) : null;
let currentUser = null;
let currentProfile = null;
let memberMode = 'login';

const $ = id => document.getElementById(id);
const memberOverlay = $('memberOverlay');
// Estilos de respaldo para el modal de Mi Cuenta.
// Evita que el panel quede invisible si styles.css no contiene sus reglas.
(function ensureMemberModalStyles() {
  if (document.getElementById('eclipsor-member-modal-fix')) return;
  const style = document.createElement('style');
  style.id = 'eclipsor-member-modal-fix';
  style.textContent = `
    #memberOverlay.member-overlay {
      position: fixed !important; inset: 0 !important; z-index: 9999 !important;
      display: none; align-items: center; justify-content: center;
      padding: 18px; overflow-y: auto; background: rgba(0,0,0,.82);
      opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity .22s ease, visibility .22s ease;
    }
    #memberOverlay.member-overlay.is-open {
      display: flex !important; opacity: 1 !important; visibility: visible !important;
      pointer-events: auto !important;
    }
    #memberOverlay .member-modal {
      position: relative; width: min(520px, 100%); max-height: 90vh;
      overflow-y: auto; margin: auto; padding: 30px 24px;
      color: #f5f5f5; background: #101010; border: 1px solid #333;
      opacity: 1; visibility: visible;
    }
    body.eclipsor-member-open { overflow: hidden !important; }
  `;
  document.head.appendChild(style);
})();
function memberMessage(message = '', type = '') {
  const el = $('memberFeedback');
  if (!el) return;
  el.textContent = message;
  el.dataset.type = type;
  el.classList.toggle('is-error', type === 'error');
  el.classList.toggle('is-success', type === 'success');
}
function openAccount() {
  if (!memberOverlay) return;
  memberOverlay.classList.add('is-open');
  memberOverlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('eclipsor-member-open');
  document.body.style.overflow = 'hidden';
  refreshMemberSession();
}
function closeAccount() {
  if (!memberOverlay) return;
  memberOverlay.classList.remove('is-open');
  memberOverlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('eclipsor-member-open');
  document.body.style.overflow = '';
}
function setMemberMode(mode) {
  memberMode = mode;
  document.querySelectorAll('[data-member-tab]').forEach(button => {
    const active = button.dataset.memberTab === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  $('memberLoginForm').hidden = mode !== 'login';
  $('memberSignupForm').hidden = mode !== 'signup';
  $('memberTitle').textContent = mode === 'signup' ? 'Crea tu cuenta.' : 'Bienvenido.';
  memberMessage('');
}
function showMemberAccount(isLoggedIn) {
  $('memberAuthView').hidden = isLoggedIn;
  $('memberAccountView').hidden = !isLoggedIn;
}
async function loadMemberProfile() {
  if (!db || !currentUser) return;
  const { data, error } = await db.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
  if (error) { console.error('ECLIPSOR profile:', error); return; }
  currentProfile = data || {};
  $('memberUserName').textContent = currentProfile.full_name || currentUser.email || 'Mi cuenta';
  $('memberUserEmail').textContent = currentUser.email || '';
  $('profileName').value = currentProfile.full_name || currentUser.user_metadata?.full_name || '';
  $('profilePhone').value = currentProfile.phone || '';
  $('adminTab').hidden = currentProfile.role !== 'admin';
}
async function loadMemberOrders() {
  const target = $('memberOrdersList');
  if (!db || !currentUser) return;
  target.innerHTML = '<p class="member-muted">Consultando tus pedidos…</p>';
  const { data, error } = await db.from('orders')
    .select('id,created_at,total,status,order_items(product_name,quantity,unit_price)')
    .eq('user_id', currentUser.id).order('created_at', { ascending: false });
  if (error) {
    console.error('ECLIPSOR orders:', error);
    target.innerHTML = '<p class="member-muted">No fue posible cargar tus pedidos. Intenta nuevamente.</p>';
    return;
  }
  if (!data?.length) {
    target.innerHTML = '<p class="member-muted">Aún no tienes pedidos registrados.</p>';
    return;
  }
  target.innerHTML = data.map(order => `<article class="member-order"><strong>Pedido #${order.id.slice(0,8).toUpperCase()}</strong><small>${new Date(order.created_at).toLocaleDateString('es-CO')} · ${order.status}</small><p>${(order.order_items || []).map(item => `${item.quantity} × ${item.product_name}`).join('<br>')}</p><b>${money(Number(order.total))}</b></article>`).join('');
}
async function loadMemberAdmin() {
  const target = $('memberAdminOrders');
  if (!db || currentProfile?.role !== 'admin') return;
  target.innerHTML = '<p class="member-muted">Cargando pedidos…</p>';
  const { data, error } = await db.from('orders')
    .select('id,created_at,customer_email,total,status,order_items(product_name,quantity)')
    .order('created_at', { ascending: false }).limit(100);
  if (error) {
    console.error('ECLIPSOR admin:', error);
    target.innerHTML = '<p class="member-muted">No se pudieron cargar los pedidos administrativos.</p>';
    return;
  }
  target.innerHTML = (data || []).map(order => `<article class="member-order"><strong>Pedido #${order.id.slice(0,8).toUpperCase()}</strong><small>${order.customer_email || 'Cliente'} · ${new Date(order.created_at).toLocaleDateString('es-CO')}</small><p>${(order.order_items || []).map(item => `${item.quantity} × ${item.product_name}`).join('<br>')}</p><b>${money(Number(order.total))} · ${order.status}</b></article>`).join('') || '<p class="member-muted">No hay pedidos todavía.</p>';
}
async function refreshMemberSession() {
  if (!db) {
    currentUser = null;
    showMemberAccount(false);
    memberMessage('No se pudo conectar con Supabase. Revisa la configuración y vuelve a intentar.', 'error');
    return;
  }
  try {
    const { data, error } = await db.auth.getSession();
    if (error) throw error;
    currentUser = data.session?.user || null;
    if (currentUser) {
      showMemberAccount(true);
      await loadMemberProfile();
      await loadMemberOrders();
    } else {
      currentProfile = null;
      showMemberAccount(false);
    }
  } catch (error) {
    console.error('ECLIPSOR session:', error);
    memberMessage(error.message || 'No fue posible consultar tu sesión.', 'error');
  }
}
async function handleMemberLogin(event) {
  event.preventDefault();
  if (!db) { memberMessage('No se pudo conectar con Supabase. Revisa la configuración.', 'error'); return; }
  const button = $('memberLoginForm').querySelector('[type="submit"]');
  button.disabled = true;
  memberMessage('Iniciando sesión…');
  try {
    const { data, error } = await db.auth.signInWithPassword({
      email: $('loginEmail').value.trim(),
      password: $('loginPassword').value
    });
    if (error) throw error;
    currentUser = data.user;
    showMemberAccount(true);
    await loadMemberProfile();
    await loadMemberOrders();
    memberMessage('¡Bienvenido/a a ECLIPSOR!', 'success');
  } catch (error) {
    console.error('ECLIPSOR login:', error);
    memberMessage(error.message || 'No fue posible iniciar sesión.', 'error');
  } finally { button.disabled = false; }
}
async function handleMemberSignup(event) {
  event.preventDefault();
  if (!db) { memberMessage('No se pudo conectar con Supabase. Revisa la configuración.', 'error'); return; }
  const button = $('memberSignupForm').querySelector('[type="submit"]');
  button.disabled = true;
  memberMessage('Creando tu cuenta…');
  try {
    const { data, error } = await db.auth.signUp({
      email: $('signupEmail').value.trim(),
      password: $('signupPassword').value,
      options: { data: { full_name: $('signupName').value.trim() } }
    });
    if (error) throw error;
    if (!data.session) {
      setMemberMode('login');
      memberMessage('Cuenta creada. Revisa tu correo para confirmar el registro y luego inicia sesión.', 'success');
      return;
    }
    currentUser = data.user;
    showMemberAccount(true);
    await loadMemberProfile();
    memberMessage('¡Tu cuenta ECLIPSOR está lista!', 'success');
  } catch (error) {
    console.error('ECLIPSOR signup:', error);
    memberMessage(error.message || 'No fue posible crear la cuenta.', 'error');
  } finally { button.disabled = false; }
}
$('accountOpen')?.addEventListener('click', openAccount);
$('memberClose')?.addEventListener('click', closeAccount);
memberOverlay?.addEventListener('click', event => { if (event.target === memberOverlay) closeAccount(); });
document.querySelectorAll('[data-member-tab]').forEach(button => button.addEventListener('click', () => setMemberMode(button.dataset.memberTab)));
$('memberLoginForm')?.addEventListener('submit', handleMemberLogin);
$('memberSignupForm')?.addEventListener('submit', handleMemberSignup);
$('forgotPassword')?.addEventListener('click', async () => {
  if (!db) { memberMessage('No se pudo conectar con Supabase.', 'error'); return; }
  const email = $('loginEmail').value.trim();
  if (!email) { memberMessage('Escribe tu correo electrónico primero.', 'error'); return; }
  try {
    const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    if (error) throw error;
    memberMessage('Te enviamos un enlace para recuperar tu contraseña.', 'success');
  } catch (error) { memberMessage(error.message || 'No fue posible enviar el enlace.', 'error'); }
});
$('memberProfileForm')?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!db || !currentUser) return;
  const profile = { id: currentUser.id, full_name: $('profileName').value.trim(), phone: $('profilePhone').value.trim(), updated_at: new Date().toISOString() };
  const { error } = await db.from('profiles').upsert(profile);
  memberMessage(error ? error.message : 'Tus datos fueron guardados.', error ? 'error' : 'success');
  if (!error) await loadMemberProfile();
});
document.querySelectorAll('[data-account-tab]').forEach(button => button.addEventListener('click', async () => {
  const tab = button.dataset.accountTab;
  document.querySelectorAll('[data-account-tab]').forEach(item => item.classList.toggle('active', item === button));
  $('memberProfilePanel').hidden = tab !== 'profile';
  $('memberOrdersPanel').hidden = tab !== 'orders';
  $('memberAdminPanel').hidden = tab !== 'admin';
  if (tab === 'orders') await loadMemberOrders();
  if (tab === 'admin') await loadMemberAdmin();
}));
$('memberSignout')?.addEventListener('click', async () => {
  if (db) await db.auth.signOut();
  currentUser = null;
  currentProfile = null;
  showMemberAccount(false);
  setMemberMode('login');
  memberMessage('Sesión cerrada correctamente.', 'success');
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && memberOverlay?.classList.contains('is-open')) closeAccount(); });
if (db) db.auth.onAuthStateChange((_event, session) => { currentUser = session?.user || null; });

/* Checkout de invitado o cliente registrado. */
function openCheckout() {
  const overlay = $('checkoutOverlay');
  if (!overlay) return;
  $('checkoutSummary').innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return `<p>${item.qty} × ${product?.name || 'Producto'} — ${money((product?.price || 0) * item.qty)}</p>`;
  }).join('') + `<strong>Total: ${money(cart.reduce((sum, item) => sum + (products.find(p => p.id === item.id)?.price || 0) * item.qty, 0))}</strong>`;
  $('checkoutFeedback').textContent = '';
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (currentUser) {
    $('checkoutName').value = currentProfile?.full_name || currentUser.user_metadata?.full_name || '';
    $('checkoutEmail').value = currentUser.email || '';
  }
}
function closeCheckout() {
  $('checkoutOverlay')?.classList.remove('open');
  $('checkoutOverlay')?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
$('checkoutButton')?.addEventListener('click', event => {
  event.preventDefault();
  if (!cart.length) return;
  openCheckout();
});
$('checkoutClose')?.addEventListener('click', closeCheckout);
$('checkoutOverlay')?.addEventListener('click', event => { if (event.target === $('checkoutOverlay')) closeCheckout(); });
$('checkoutLoginLink')?.addEventListener('click', () => { closeCheckout(); openAccount(); setMemberMode('login'); });
$('checkoutForm')?.addEventListener('submit', async event => {
  event.preventDefault();
  const feedback = $('checkoutFeedback');
  const button = $('placeOrderButton');
  if (!db) { feedback.textContent = 'No se pudo conectar con el sistema de pedidos.'; return; }
  button.disabled = true;
  feedback.textContent = 'Registrando tu pedido…';
  try {
    const items = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return { product_id: item.id, product_name: product.name, quantity: item.qty, unit_price: product.price, size: item.size, color: item.color };
    });
    const total = cart.reduce((sum, item) => sum + products.find(p => p.id === item.id).price * item.qty, 0);
    const { data, error } = await db.rpc('create_eclipsor_order', {
      p_total: total, p_items: items, p_customer_email: $('checkoutEmail').value.trim()
    });
    if (error) throw error;
    const lines = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return `• ${product.name} | Talla: ${item.size} | Color: ${item.color} | Cantidad: ${item.qty} | ${money(product.price * item.qty)}`;
    });
    const message = `Hola Eclipsor, acabo de registrar mi pedido ${data}.\nNombre: ${$('checkoutName').value.trim()}\nCorreo: ${$('checkoutEmail').value.trim()}\n${lines.join('\n')}\nTOTAL: ${money(total)}\n¿Me confirman disponibilidad, envío y medios de pago?`;
    cart = [];
    persist();
    closeCheckout();
    window.open(waLink(message), '_blank', 'noopener');
  } catch (error) {
    console.error('ECLIPSOR checkout:', error);
    feedback.textContent = error.message || 'No fue posible registrar el pedido. Intenta nuevamente.';
  } finally { button.disabled = false; }
});
if (db) refreshMemberSession();
