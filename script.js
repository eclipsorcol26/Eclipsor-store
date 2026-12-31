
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
  {id:7,name:'Conjunto deportivo negro / gris',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-negro-gris.webp',sizes:['Por confirmar'],colors:['Negro / Gris'],note:'Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'},
  {id:8,name:'Conjunto deportivo NOCTA gris carbón',category:'ropa',price:299000,tag:'NUEVO',image:'conjunto-nocta-gris-fondo-gris.jpg.PNG.jpg',sizes:['XXL (XL)','XL (L)','L (M)'],colors:['Gris carbón'],note:'Tallaje reducido. Incluye chaqueta y pantalón. Tenis solo decorativos; no incluidos.'}

  {id:9,name:'Conjunto deportivo Nike gris / negro',category:'ropa',price:290000,tag:'NUEVO',image:'conjunto-nike-gris-negro.webp',sizes:['XL'],colors:['Gris / Negro'],note:'Incluye chaqueta y pantalón.'},
  {id:10,name:'Conjunto deportivo Supreme negro',category:'ropa',price:290000,tag:'NUEVO',image:'conjunto-supreme-negro.webp',sizes:['XL'],colors:['Negro'],note:'Incluye chaqueta y pantalón.'},
];

// URL de imagen de respaldo para cualquier foto de catálogo que no cargue.
const fallbackImage = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80';
const money = value => new Intl.NumberFormat(STORE.currency,{style:'currency',currency:STORE.currencyCode,maximumFractionDigits:0}).format(value);
let activeFilter='todos';
let cart=JSON.parse(localStorage.getItem('eclipsor_cart_v2')||'[]');
const grid=document.getElementById('productGrid');
const toast=document.getElementById('toast');

function safeImage(url){return url;}

function renderProducts(){
  const term=(document.getElementById('searchInput')?.value||'').trim().toLowerCase();
  const list=products.filter(p=>(activeFilter==='todos'||p.category===activeFilter)&&(`${p.name} ${p.category}`).toLowerCase().includes(term));
  document.getElementById('resultsCount').textContent=`${list.length} PRODUCTOS`;
  grid.innerHTML=list.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-image"><img src="${safeImage(p.image)}" alt="${p.name}" loading="lazy" onerror="this.src='${fallbackImage}'">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}</div><div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><div class="product-price">${money(p.price)}</div><p class="product-note">${p.note}</p><div class="product-controls"><select class="size-select" aria-label="Talla de ${p.name}">${p.sizes.map(s=>`<option value="${s}">${p.sizes.length===1?'Talla: ':''}${s}</option>`).join('')}</select><select class="color-select" aria-label="Color de ${p.name}">${p.colors.map(c=>`<option value="${c}">${c}</option>`).join('')}</select></div><div class="product-actions"><button class="small-action primary add-cart" data-id="${p.id}">Agregar al carrito +</button><button class="small-action buy-whatsapp" data-id="${p.id}"><svg class="whatsapp-button-icon" viewBox="0 0 32 32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M16 3.2a12.1 12.1 0 0 0-10.4 18.3L4 28l6.7-1.7A12.1 12.1 0 1 0 16 3.2Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.1 8.8c-.7.1-1.4.8-1.6 1.5-.4 1.3.1 3.2 1.2 5.1 1.5 2.6 3.7 4.8 6.3 6.3 1.9 1.1 3.8 1.6 5.1 1.2.7-.2 1.4-.9 1.5-1.6l.2-1.5c.1-.5-.2-.9-.6-1.1l-2.8-1.3c-.4-.2-.8-.1-1.1.2l-1.2 1.2c-1.7-.8-3-2.1-3.8-3.8l1.2-1.2c.3-.3.4-.7.2-1.1l-1.3-2.8c-.2-.4-.6-.7-1.1-.6l-2.2.3Z" style="fill:currentColor;stroke:none"/></svg>Comprar por WhatsApp</button></div></div></article>`).join('');
}

function persist(){
  localStorage.setItem('eclipsor_cart_v2',JSON.stringify(cart));
  renderCart();
}

function showToast(message){
  toast.textContent=message;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),2200);
}

function selection(id){
  const card=document.querySelector(`.product-card[data-id="${id}"]`);
  return{size:card.querySelector('.size-select').value,color:card.querySelector('.color-select').value};
}

function addToCart(id){
  const p=products.find(x=>x.id===id);
  const chosen=selection(id);
  const key=`${id}-${chosen.size}-${chosen.color}`;
  const existing=cart.find(x=>x.key===key);
  if(existing)existing.qty++;
  else cart.push({key,id,size:chosen.size,color:chosen.color,qty:1});
  persist();
  showToast('Producto agregado a tu carrito');
}

function waLink(message){
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
}

function buyOne(id){
  const p=products.find(x=>x.id===id);
  const chosen=selection(id);
  const message=`Hola Eclipsor, quiero comprar:\nProducto: ${p.name}\nTalla: ${chosen.size}\nColor: ${chosen.color}\nNota: Los tenis de la fotografía son decorativos y no están incluidos.\nCantidad: 1\nTotal: ${money(p.price)}\n\n¿Me confirmas disponibilidad y envío?`;
  window.open(waLink(message),'_blank','noopener');
}

function renderCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0);
  document.getElementById('cartCount').textContent=count;
  document.getElementById('drawerCount').textContent=`(${count})`;
  const items=document.getElementById('cartItems');
  const empty=document.getElementById('cartEmpty');
  const footer=document.getElementById('drawerFooter');
  if(!cart.length){
    items.innerHTML='';
    empty.style.display='block';
    footer.style.display='none';
  }else{
    empty.style.display='none';
    footer.style.display='block';
    items.innerHTML=cart.map(item=>{
      const p=products.find(x=>x.id===item.id);
      return `<div class="cart-row"><img src="${safeImage(p.image)}" alt=""><div><h4>${p.name}</h4><p>${item.size} · ${item.color}</p><strong>${money(p.price*item.qty)}</strong><div class="qty-controls"><button data-qty="-1" data-key="${item.key}">−</button><span>${item.qty}</span><button data-qty="1" data-key="${item.key}">+</button></div></div><button class="remove-item" data-remove="${item.key}" aria-label="Eliminar">×</button></div>`
    }).join('');
  }
  document.getElementById('cartTotal').textContent=money(cart.reduce((n,item)=>n+products.find(p=>p.id===item.id).price*item.qty,0));
}

function openCart(){
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}

function closeCart(){
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}

grid.addEventListener('click',e=>{
  const add=e.target.closest('.add-cart');
  const buy=e.target.closest('.buy-whatsapp');
  if(add)addToCart(Number(add.dataset.id));
  if(buy)buyOne(Number(buy.dataset.id));
});

document.getElementById('filterList').addEventListener('click',e=>{
  const btn=e.target.closest('[data-filter]');
  if(!btn)return;
  activeFilter=btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===btn));
  renderProducts();
});

document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{
  activeFilter=btn.dataset.category;
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));
  renderProducts();
  document.getElementById('productos').scrollIntoView({behavior:'smooth'});
}));

document.querySelectorAll('[data-nav-filter]').forEach(a=>a.addEventListener('click',()=>{
  activeFilter=a.dataset.navFilter;
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));
  renderProducts();
  document.getElementById('desktopNav')?.classList.remove('mobile-open');
}));

document.getElementById('cartOpen').addEventListener('click',openCart);
document.getElementById('cartClose').addEventListener('click',closeCart);
document.getElementById('drawerBackdrop').addEventListener('click',closeCart);
document.getElementById('continueShopping').addEventListener('click',closeCart);

document.getElementById('cartItems').addEventListener('click',e=>{
  const qty=e.target.closest('[data-qty]');
  const remove=e.target.closest('[data-remove]');
  if(qty){
    const item=cart.find(x=>x.key===qty.dataset.key);
    item.qty+=Number(qty.dataset.qty);
    if(item.qty<=0)cart=cart.filter(x=>x!==item);
    persist();
  }
  if(remove){
    cart=cart.filter(x=>x.key!==remove.dataset.remove);
    persist();
  }
});

document.getElementById('searchToggle').addEventListener('click',()=>{
  document.getElementById('searchPanel').classList.toggle('open');
  document.getElementById('searchInput').focus();
});
document.getElementById('searchClose').addEventListener('click',()=>document.getElementById('searchPanel').classList.remove('open'));
document.getElementById('searchInput').addEventListener('input',renderProducts);

document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.desktop-nav').classList.toggle('mobile-open'));

document.getElementById('comboButton').addEventListener('click',()=>{
  const msg='Hola Eclipsor, quiero información del combo Street + Time anunciado en la web. ¿Me confirmas referencias y disponibilidad?';
  window.open(waLink(msg),'_blank','noopener');
});

document.getElementById('footerWhatsapp').href=waLink('Hola Eclipsor, quisiera más información sobre sus productos.');
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();});

renderProducts();
renderCart();

/* ECLIPSOR — compra como invitado por WhatsApp. No requiere cuenta ni registro. */
function checkoutByWhatsApp(){
  if(!cart.length)return;
  const lines=cart.map(item=>{
    const product=products.find(p=>p.id===item.id);
    return `• ${product.name} | Talla: ${item.size} | Color: ${item.color} | Cantidad: ${item.qty} | ${money(product.price*item.qty)}`;
  });
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  const message=`Hola Eclipsor, quiero realizar este pedido:\n${lines.join('\n')}\nTOTAL: ${money(total)}\n\n¿Me confirman disponibilidad, envío y medios de pago?`;
  window.open(waLink(message),'_blank','noopener');
}
document.getElementById('checkoutButton')?.addEventListener('click',checkoutByWhatsApp);
