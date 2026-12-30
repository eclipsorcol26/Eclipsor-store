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
function persist(){localStorage.setItem('eclipsor_cart_v2',JSON.stringify(cart));renderCart();if(window.eclipsorSession)queueCloudCartSync();}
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
document.getElementById('checkoutButton').addEventListener('click',()=>{if(!cart.length)return;openCheckout();});
document.getElementById('searchToggle').addEventListener('click',()=>{document.getElementById('searchPanel').classList.toggle('open');document.getElementById('searchInput').focus();});document.getElementById('searchClose').addEventListener('click',()=>document.getElementById('searchPanel').classList.remove('open'));document.getElementById('searchInput').addEventListener('input',renderProducts);
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.desktop-nav').classList.toggle('mobile-open'));
document.getElementById('comboButton').addEventListener('click',()=>{const msg='Hola Eclipsor, quiero información del combo Street + Time anunciado en la web. ¿Me confirmas referencias y disponibilidad?';window.open(waLink(msg),'_blank','noopener');});
document.getElementById('footerWhatsapp').href=waLink('Hola Eclipsor, quisiera más información sobre sus productos.');
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();});
renderProducts();renderCart();


/* ============================================================
   ECLIPSOR MEMBERS — autenticación, perfil, carrito y pedidos
   ============================================================ */
const ECLIPSOR_SUPABASE_READY = !!(
  window.supabase &&
  window.ECLIPSOR_SUPABASE &&
  window.ECLIPSOR_SUPABASE.url &&
  window.ECLIPSOR_SUPABASE.anonKey
);
const eclipsorDb = ECLIPSOR_SUPABASE_READY
  ? window.supabase.createClient(window.ECLIPSOR_SUPABASE.url, window.ECLIPSOR_SUPABASE.anonKey)
  : null;
window.eclipsorSession = null;
let eclipsorProfile = null;
let cloudCartTimer = null;

const memberOverlay = document.getElementById('memberOverlay');
const checkoutOverlay = document.getElementById('checkoutOverlay');
const memberFeedback = document.getElementById('memberFeedback');

function memberMessage(message, isError=false) {
  memberFeedback.textContent = message;
  memberFeedback.classList.toggle('is-error', isError);
}
function checkoutMessage(message, isError=false) {
  const el = document.getElementById('checkoutFeedback');
  el.textContent = message;
  el.classList.toggle('is-error', isError);
}
function showOverlay(el) {
  el.classList.add('is-open');
  el.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function hideOverlay(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden','true');
  if (!memberOverlay.classList.contains('is-open') && !checkoutOverlay.classList.contains('is-open')) {
    document.body.style.overflow='';
  }
}
function setMemberTab(tab) {
  document.querySelectorAll('[data-member-tab]').forEach(b=>b.classList.toggle('active',b.dataset.memberTab===tab));
  document.getElementById('memberLoginForm').hidden = tab!=='login';
  document.getElementById('memberSignupForm').hidden = tab!=='signup';
  document.getElementById('memberTitle').textContent = tab==='login'?'Bienvenido.':'Crea tu cuenta.';
  memberMessage('');
}
function openMember() {
  memberMessage('');
  showOverlay(memberOverlay);
  if (window.eclipsorSession) showMemberAccount();
  else showMemberAuth();
}
function showMemberAuth() {
  document.getElementById('memberAuthView').hidden=false;
  document.getElementById('memberAccountView').hidden=true;
  setMemberTab('login');
}
async function showMemberAccount() {
  document.getElementById('memberAuthView').hidden=true;
  document.getElementById('memberAccountView').hidden=false;
  document.getElementById('memberTitle').textContent='Tu espacio.';
  const user=window.eclipsorSession.user;
  document.getElementById('memberUserEmail').textContent=user.email||'';
  const {data,error}=await eclipsorDb.from('profiles').select('full_name,phone,role').eq('id',user.id).maybeSingle();
  if (error) { memberMessage('No pudimos cargar tu perfil: '+error.message,true); return; }
  eclipsorProfile=data||{full_name:user.user_metadata?.full_name||'',phone:'',role:'customer'};
  document.getElementById('memberUserName').textContent=eclipsorProfile.full_name||'Mi cuenta';
  document.getElementById('profileName').value=eclipsorProfile.full_name||'';
  document.getElementById('profilePhone').value=eclipsorProfile.phone||'';
  document.getElementById('adminTab').hidden=eclipsorProfile.role!=='admin';
  setAccountTab('profile');
  await loadCloudCart();
}
function setAccountTab(tab) {
  document.querySelectorAll('[data-account-tab]').forEach(b=>b.classList.toggle('active',b.dataset.accountTab===tab));
  document.getElementById('memberProfilePanel').hidden=tab!=='profile';
  document.getElementById('memberOrdersPanel').hidden=tab!=='orders';
  document.getElementById('memberAdminPanel').hidden=tab!=='admin';
  if(tab==='orders') loadMyOrders();
  if(tab==='admin' && eclipsorProfile?.role==='admin') loadAdminOrders();
}
function requireDb() {
  if (!eclipsorDb) {
    memberMessage('La conexión con Supabase aún no está configurada. Revisa supabase-config.js.',true);
    return false;
  }
  return true;
}
async function loadCloudCart() {
  if(!eclipsorDb || !window.eclipsorSession) return;
  const {data:cartRow,error}=await eclipsorDb.from('carts').select('id').eq('user_id',window.eclipsorSession.user.id).maybeSingle();
  if(error) { showToast('No se pudo sincronizar el carrito'); return; }
  if(!cartRow) return;
  const {data:rows,error:itemError}=await eclipsorDb.from('cart_items').select('product_id,product_name,price,quantity,image_url').eq('cart_id',cartRow.id);
  if(itemError) { showToast('No se pudo cargar el carrito guardado'); return; }
  const restored=[];
  (rows||[]).forEach(row=>{
    const p=products.find(x=>String(x.id)===String(row.product_id));
    if(!p) return;
    const key=`${p.id}-Por confirmar-${p.colors[0]}`;
    restored.push({key,id:p.id,size:p.sizes[0],color:p.colors[0],qty:row.quantity});
  });
  if(restored.length) {
    cart=restored;
    localStorage.setItem('eclipsor_cart_v2',JSON.stringify(cart));
    renderCart();
    showToast('Tu carrito guardado está de vuelta');
  }
}
function queueCloudCartSync() {
  if(!eclipsorDb || !window.eclipsorSession) return;
  clearTimeout(cloudCartTimer);
  cloudCartTimer=setTimeout(syncCloudCart,450);
}
async function syncCloudCart() {
  if(!eclipsorDb || !window.eclipsorSession) return;
  const userId=window.eclipsorSession.user.id;
  const {data:row,error}=await eclipsorDb.from('carts').upsert({user_id:userId},{onConflict:'user_id'}).select('id').single();
  if(error) { console.error('ECLIPSOR cart sync:',error); return; }
  const {error:deleteError}=await eclipsorDb.from('cart_items').delete().eq('cart_id',row.id);
  if(deleteError) { console.error('ECLIPSOR cart clear:',deleteError); return; }
  if(!cart.length) return;
  const payload=cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    return {cart_id:row.id,product_id:String(p.id),product_name:p.name,price:p.price,image_url:p.image,quantity:item.qty};
  });
  const {error:insertError}=await eclipsorDb.from('cart_items').insert(payload);
  if(insertError) console.error('ECLIPSOR cart save:',insertError);
}
async function loadMyOrders() {
  const box=document.getElementById('memberOrdersList');
  box.innerHTML='<p class="member-muted">Cargando pedidos…</p>';
  const {data,error}=await eclipsorDb.from('orders').select('id,total,status,created_at,order_items(product_name,price,quantity)').eq('user_id',window.eclipsorSession.user.id).order('created_at',{ascending:false});
  if(error) { box.innerHTML='<p class="member-feedback is-error">No se pudieron cargar tus pedidos.</p>'; return; }
  if(!data?.length) { box.innerHTML='<p class="member-muted">Todavía no tienes pedidos registrados.</p>'; return; }
  box.innerHTML=data.map(o=>`<article class="member-order"><div><strong>Pedido #${o.id.slice(0,8).toUpperCase()}</strong><span>${new Date(o.created_at).toLocaleDateString('es-CO')}</span></div><b>${money(Number(o.total))}</b><small>Estado: ${o.status}</small><ul>${(o.order_items||[]).map(i=>`<li>${i.quantity} × ${i.product_name}</li>`).join('')}</ul></article>`).join('');
}
async function loadAdminOrders() {
  const box=document.getElementById('memberAdminOrders');
  box.innerHTML='<p class="member-muted">Cargando pedidos…</p>';
  const {data,error}=await eclipsorDb.from('orders').select('id,total,status,created_at,guest_name,guest_email,order_items(product_name,quantity)').order('created_at',{ascending:false}).limit(80);
  if(error) { box.innerHTML='<p class="member-feedback is-error">No se pudieron cargar los pedidos.</p>'; return; }
  if(!data?.length) { box.innerHTML='<p class="member-muted">Aún no hay pedidos.</p>'; return; }
  const statuses=['solicitado','confirmado','pagado','en preparación','enviado','entregado','cancelado'];
  box.innerHTML=data.map(o=>`<article class="member-order admin-order"><div><strong>#${o.id.slice(0,8).toUpperCase()}</strong><span>${new Date(o.created_at).toLocaleDateString('es-CO')}</span></div><b>${money(Number(o.total))}</b><small>${o.guest_name||o.guest_email||(o.user_id?'Cliente registrado':'Cliente')}</small><small>${(o.order_items||[]).map(i=>`${i.quantity} × ${i.product_name}`).join(' · ')}</small><label>Estado<select data-order-status="${o.id}">${statuses.map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></label></article>`).join('');
}
document.getElementById('memberAdminOrders').addEventListener('change',async e=>{
  const id=e.target.dataset.orderStatus;if(!id)return;
  const {error}=await eclipsorDb.from('orders').update({status:e.target.value}).eq('id',id);
  memberMessage(error?'No se pudo actualizar el pedido.':'Estado del pedido actualizado.',!!error);
});
document.getElementById('accountOpen').addEventListener('click',openMember);
document.getElementById('memberClose').addEventListener('click',()=>hideOverlay(memberOverlay));
memberOverlay.addEventListener('click',e=>{if(e.target===memberOverlay)hideOverlay(memberOverlay);});
checkoutOverlay.addEventListener('click',e=>{if(e.target===checkoutOverlay)hideOverlay(checkoutOverlay);});
document.getElementById('checkoutClose').addEventListener('click',()=>hideOverlay(checkoutOverlay));
document.querySelectorAll('[data-member-tab]').forEach(b=>b.addEventListener('click',()=>setMemberTab(b.dataset.memberTab)));
document.querySelectorAll('[data-account-tab]').forEach(b=>b.addEventListener('click',()=>setAccountTab(b.dataset.accountTab)));

document.getElementById('memberSignupForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!requireDb())return;
  const name=document.getElementById('signupName').value.trim();
  const email=document.getElementById('signupEmail').value.trim();
  const password=document.getElementById('signupPassword').value;
  memberMessage('Creando tu cuenta…');
  const {data,error}=await eclipsorDb.auth.signUp({email,password,options:{data:{full_name:name}}});
  if(error){memberMessage(error.message,true);return;}
  if(data.session){window.eclipsorSession=data.session;await showMemberAccount();memberMessage('¡Tu cuenta ECLIPSOR MEMBERS está lista!');}
  else memberMessage('Cuenta creada. Revisa tu correo para confirmar la dirección y luego inicia sesión.');
});
document.getElementById('memberLoginForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!requireDb())return;
  memberMessage('Iniciando sesión…');
  const {data,error}=await eclipsorDb.auth.signInWithPassword({email:document.getElementById('loginEmail').value.trim(),password:document.getElementById('loginPassword').value});
  if(error){memberMessage(error.message,true);return;}
  window.eclipsorSession=data.session;
  await showMemberAccount();
  memberMessage('Sesión iniciada correctamente.');
});
document.getElementById('forgotPassword').addEventListener('click',async()=>{
  if(!requireDb())return;
  const email=document.getElementById('loginEmail').value.trim();
  if(!email){memberMessage('Escribe primero tu correo electrónico.',true);return;}
  const {error}=await eclipsorDb.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});
  memberMessage(error?error.message:'Te enviamos un enlace para restablecer tu contraseña.',!!error);
});
document.getElementById('memberProfileForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!requireDb()||!window.eclipsorSession)return;
  const values={id:window.eclipsorSession.user.id,full_name:document.getElementById('profileName').value.trim(),phone:document.getElementById('profilePhone').value.trim()};
  const {error}=await eclipsorDb.from('profiles').upsert(values);
  if(error){memberMessage('No se pudo guardar el perfil: '+error.message,true);return;}
  eclipsorProfile={...eclipsorProfile,...values};
  document.getElementById('memberUserName').textContent=values.full_name||'Mi cuenta';
  memberMessage('Perfil actualizado.');
});
document.getElementById('memberSignout').addEventListener('click',async()=>{
  if(eclipsorDb) await eclipsorDb.auth.signOut();
  window.eclipsorSession=null;eclipsorProfile=null;
  showMemberAuth();memberMessage('Sesión cerrada.');hideOverlay(memberOverlay);
});
document.getElementById('checkoutLoginLink').addEventListener('click',()=>{
  hideOverlay(checkoutOverlay);openMember();setMemberTab('login');
});
function openCheckout() {
  if(!eclipsorDb){showToast('La tienda aún no está conectada');return;}
  const total=cart.reduce((n,item)=>n+products.find(p=>p.id===item.id).price*item.qty,0);
  document.getElementById('checkoutSummary').innerHTML=`<div><span>${cart.reduce((n,x)=>n+x.qty,0)} artículos</span><strong>${money(total)}</strong></div><small>El envío se confirma por WhatsApp.</small>`;
  document.getElementById('checkoutName').value=eclipsorProfile?.full_name||window.eclipsorSession?.user?.user_metadata?.full_name||'';
  document.getElementById('checkoutEmail').value=window.eclipsorSession?.user?.email||'';
  document.getElementById('checkoutLoginLink').hidden=!!window.eclipsorSession;
  document.getElementById('checkoutIntro').textContent=window.eclipsorSession
    ? 'Tu pedido quedará asociado a tu cuenta ECLIPSOR MEMBERS.'
    : 'Continúa como invitado. Si ya tienes una cuenta, inicia sesión para guardar el pedido en tu historial.';
  checkoutMessage('');
  showOverlay(checkoutOverlay);
}
document.getElementById('checkoutForm').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!requireDb()) { checkoutMessage('No se pudo conectar con la tienda.',true);return; }
  if(!cart.length){checkoutMessage('Tu carrito está vacío.',true);return;}
  const name=document.getElementById('checkoutName').value.trim();
  const email=document.getElementById('checkoutEmail').value.trim();
  const items=cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    return {product_id:String(p.id),product_name:`${p.name} — ${item.size} — ${item.color}`,price:p.price,quantity:item.qty};
  });
  const button=document.getElementById('placeOrderButton');
  button.disabled=true;button.textContent='Registrando pedido…';
  const {data,error}=await eclipsorDb.rpc('create_eclipsor_order',{p_items:items,p_guest_name:window.eclipsorSession?null:name,p_guest_email:window.eclipsorSession?null:email});
  button.disabled=false;button.textContent='Registrar pedido y continuar por WhatsApp';
  if(error){checkoutMessage('No se pudo registrar el pedido: '+error.message,true);return;}
  const orderId=typeof data==='string'?data:data?.id||'';
  const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return`• ${p.name} | Talla: ${item.size} | Color: ${item.color} | Cant: ${item.qty} | ${money(p.price*item.qty)}`;});
  const total=cart.reduce((n,item)=>n+products.find(p=>p.id===item.id).price*item.qty,0);
  const message=`Hola Eclipsor, acabo de registrar el pedido ${orderId?`#${orderId.slice(0,8).toUpperCase()}`:''}.\nNombre: ${name}\nCorreo: ${email}\n${lines.join('\n')}\n\nTOTAL: ${money(total)}\n\n¿Me confirmas disponibilidad, envío y medios de pago?`;
  window.open(waLink(message),'_blank','noopener');
  cart=[];persist();
  hideOverlay(checkoutOverlay);closeCart();
  showToast('Solicitud registrada. Continúa por WhatsApp.');
});
if(eclipsorDb){
  eclipsorDb.auth.getSession().then(async({data})=>{
    window.eclipsorSession=data.session;
    if(window.eclipsorSession) {
      const {data:profile}=await eclipsorDb.from('profiles').select('full_name,phone,role').eq('id',window.eclipsorSession.user.id).maybeSingle();
      eclipsorProfile=profile;
      await loadCloudCart();
    }
  });
  eclipsorDb.auth.onAuthStateChange((_event,session)=>{
    window.eclipsorSession=session;
    if(session) setTimeout(()=>loadCloudCart(),0);
  });
} else {
  console.warn('ECLIPSOR: falta la configuración de Supabase.');
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideOverlay(memberOverlay);hideOverlay(checkoutOverlay);}});
