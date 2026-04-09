// ─── DATA ───
const brands = ["Nike","Adidas","Jordan","New Balance","Puma"];
const stylesCat = ["Running","Urban"];
const sizes = ["38","39","40","41","42","43","44"];
const colors = [
    {name:"Negro",hex:"#1a1a1a"},
    {name:"Blanco",hex:"#f5f5f5"},
    {name:"Azul",hex:"#2563eb"},
    {name:"Rojo",hex:"#dc2626"},
    {name:"Gris",hex:"#6b7280"}
];

const brandAssets = {
    "Nike": { logo: "https://cdn.simpleicons.org/nike/ffffff", short: "NK" },
    "Adidas": { logo: "https://cdn.simpleicons.org/adidas/ffffff", short: "AD" },
    "Jordan": { logo: "", short: "JD" },
    "New Balance": { logo: "https://cdn.simpleicons.org/newbalance/ffffff", short: "NB" },
    "Puma": { logo: "https://cdn.simpleicons.org/puma/ffffff", short: "PM" }
};

const imgKeys = [
    '1542291026-7eec264c27ff',
    '1549298916-f52d724204b4',
    '1587563871167-1ee9c731aefb',
    '1606107557195-0e29a4b5b4aa',
    '1608231387042-66d1773070a5',
    '1552346154-21d32810aba3'
];

const modelByBrand = {
    "Nike": ["Vapor Edge","Zoom Drift","Air Pulse","React Nova"],
    "Adidas": ["Adizero Flow","Street Prime","Ultra Rush","Metro Glide"],
    "Jordan": ["Retro High","Flight Core","Jump Legacy","Court Delta"],
    "New Balance": ["Fresh Foam X","997 Street","FuelCell Rush","Urban Track"],
    "Puma": ["Nitro Shift","Suede Motion","Future Rider","Velocity Pro"]
};

const products = Array.from({length:75},(_,i)=>{
    const idx = i + 1;
    const brand = brands[i % brands.length];
    const cat = stylesCat[i % stylesCat.length];
    const model = modelByBrand[brand][i % modelByBrand[brand].length];
    const colorPack = [
        colors[i % colors.length],
        colors[(i + 1) % colors.length],
        colors[(i + 3) % colors.length]
    ];
    return {
        id: idx,
        sku: `NK-2026-${idx<10?'0'+idx:idx}`,
        brand,
        cat,
        name: `${brand} ${model} ${120 + idx}`,
        price: 275000 + (idx * 7600),
        stock: idx % 9 === 0 ? 0 : 3 + (idx % 8),
        imgs: [
            `https://images.unsplash.com/photo-${imgKeys[i % imgKeys.length]}?w=800`,
            `https://images.unsplash.com/photo-${imgKeys[(i + 2) % imgKeys.length]}?w=800`,
            `https://images.unsplash.com/photo-${imgKeys[(i + 4) % imgKeys.length]}?w=800`
        ],
        mat: cat === 'Running' ? "Malla técnica respirable con refuerzo termosellado." : "Cuero premium con acabado urbano resistente.",
        spec: cat === 'Running' ? "Mediasuela de retorno energético y suela anti-deslizante." : "Suela de goma de alto agarre y cámara de impacto lateral.",
        desc: `${brand} ${model}: diseño 2026 para uso diario y performance. Ideal para combinar comodidad, estilo y durabilidad.`,
        sizes: sizes.map((sz,si)=>({sz,available:si!==((i+2)%6)})),
        colors: colorPack
    };
});

// State
let cart = [], wishlist = [], currentDetailId = null, shareId = null;
let filterCat = 'all', filterBrandVal = 'all', filterPriceMax = 705000, filterSizeVal = null, filterColorVal = null;
let currentCatalogPage = 1;
const catalogPageSize = 12;
let addresses = [
    {label:'Casa',address:'Cra 5 # 10-20, Quirinal',city:'Neiva',phone:'3180000000'},
    {label:'Trabajo',address:'Cl 8 # 3-45, Centro',city:'Neiva',phone:'3180000001'}
];
const orders = [
    {id:'NX-2026-047',date:'15 Mar 2026',items:'Nike Vapor 105',total:646500,status:'transit'},
    {id:'NX-2026-031',date:'28 Feb 2026',items:'Jordan Retro High 107, Adidas Classic 112',total:1412000,status:'delivered'},
    {id:'NX-2026-018',date:'10 Feb 2026',items:'Puma Cloud 116',total:416000,status:'delivered'},
    {id:'NX-2026-005',date:'02 Feb 2026',items:'New Balance Nitro 110',total:373500,status:'cancelled'}
];

const faqs = [
    {q:'¿Los tenis son originales?',a:'Sí. Todos nuestros productos cuentan con SKU verificado y caja original de fábrica. No vendemos réplicas.'},
    {q:'¿Cuánto tarda el envío a Neiva?',a:'Si compras antes de las 2pm, recibes el mismo día en el casco urbano. Envío gratis siempre.'},
    {q:'¿Puedo cambiar la talla?',a:'Sí. Tienes 30 días para cambios de talla, sin costo adicional. El producto debe estar sin usar.'},
    {q:'¿Cómo verifico si un par es original?',a:'Cada par incluye código QR en la caja que puedes verificar directamente en la web del fabricante.'},
    {q:'¿Aceptan pagos contra entrega?',a:'Sí, aceptamos pagos en efectivo contra entrega en toda la ciudad de Neiva, sin costo adicional.'},
    {q:'¿Tienen tienda física?',a:'Sí, estamos en el Barrio Quirinal, Neiva. Horario: Lunes a Sábado 9am–7pm.'}
];

const testimonials = [
    {name:'Laura M.', text:'Compré mis Nitro en la mañana y llegaron en la tarde. Calidad brutal y talla perfecta.', city:'Neiva'},
    {name:'Santiago R.', text:'Me ayudaron con cambio de talla sin costo. Atención top y catálogo variado.', city:'Pitalito'},
    {name:'Andrés V.', text:'Busqué por SKU y encontré justo el modelo que quería para entrenar.', city:'Rivera'}
];

// ─── SECTION NAVIGATION ───
function showSection(id){
    document.querySelectorAll('.section-view').forEach(s=>s.classList.remove('active'));
    const el = document.getElementById(id);
    if(el) el.classList.add('active');
    if(id==='checkout') updateCheckout();
    if(id==='wishlist') renderWishlist();
    if(id==='account') renderOrders();
    if(window.location.hash.replace('#','')!==id){
        history.replaceState(null,'',`#${id}`);
    }
    window.scrollTo(0,0);
}

function filterBy(type, value){
    if(type==='cat'){
        filterCat = value;
        const btn = Array.from(document.querySelectorAll('.main-filter')).find(x=>x.textContent.trim()===value);
        if(btn){
            document.querySelectorAll('.main-filter').forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
        }
    }
    if(type==='brand') filterBrandVal = value;
    showSection('store');
    applyFilters();
}

function renderBrandIcon(brand, cls = 'brand-logo-img'){
    const meta = brandAssets[brand] || {logo:'',short:brand.slice(0,2).toUpperCase()};
    if(meta.logo){
        return `<img src="${meta.logo}" alt="${brand}" class="${cls}" loading="lazy" referrerpolicy="no-referrer">`;
    }
    return `<span class="brand-logo-fallback">${meta.short}</span>`;
}

function heartIcon(filled = false){
    return `<i class="${filled ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
}

function toggleSortMenu(){
    const menu = document.getElementById('sort-menu');
    const toggle = document.getElementById('sort-toggle');
    if(menu) menu.classList.toggle('hidden');
    if(toggle && menu){
        toggle.classList.toggle('open', !menu.classList.contains('hidden'));
    }
}

function closeSortMenu(){
    const menu = document.getElementById('sort-menu');
    const toggle = document.getElementById('sort-toggle');
    if(menu) menu.classList.add('hidden');
    if(toggle) toggle.classList.remove('open');
}

function setSortOption(value, label, shouldApply = true){
    const select = document.getElementById('sort-select');
    const sortLabel = document.getElementById('sort-label');
    if(select) select.value = value;
    if(sortLabel) sortLabel.innerText = label;

    document.querySelectorAll('#sort-menu .sort-item').forEach(item=>item.classList.remove('active'));
    const activeBtn = document.querySelector(`#sort-menu .sort-item[data-sort="${value}"]`);
    if(activeBtn) activeBtn.classList.add('active');

    closeSortMenu();
    if(shouldApply) applyFilters();
}

// ─── FILTERS ───
function setCatFilter(val, btn){
    filterCat = val;
    document.querySelectorAll('.main-filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    applyFilters();
}
function filterBrand(b){
    filterBrandVal = b;
    document.querySelectorAll('.brand-chip').forEach(el=>{
        el.classList.toggle('active', el.dataset.brand===b);
    });
    showSection('store');
    applyFilters();
}
function updatePriceLabel(v){
    const k = Math.round(v/1000);
    document.getElementById('price-label').innerText = '$'+k+'K';
    filterPriceMax = parseInt(v);
}
function applyFilters(resetPage = true){
    if(resetPage) currentCatalogPage = 1;

    const sort = document.getElementById('sort-select').value;
    let data = products.filter(p=>{
        if(filterCat!=='all' && p.cat!==filterCat) return false;
        if(filterBrandVal!=='all' && p.brand!==filterBrandVal) return false;
        if(p.price > filterPriceMax) return false;
        if(filterSizeVal && !p.sizes.find(s=>s.sz===filterSizeVal && s.available)) return false;
        if(filterColorVal && !p.colors.find(c=>c.name===filterColorVal)) return false;
        return true;
    });
    if(sort==='price-asc') data.sort((a,b)=>a.price-b.price);
    else if(sort==='price-desc') data.sort((a,b)=>b.price-a.price);
    else if(sort==='name-asc') data.sort((a,b)=>a.name.localeCompare(b.name));

    const total = data.length;
    const totalPages = Math.max(1, Math.ceil(total / catalogPageSize));
    if(currentCatalogPage > totalPages) currentCatalogPage = totalPages;

    const start = (currentCatalogPage - 1) * catalogPageSize;
    const end = start + catalogPageSize;
    const pageData = data.slice(start, end);

    if(total===0){
        document.getElementById('results-count').innerText = '0 productos encontrados';
    }else{
        document.getElementById('results-count').innerText = `${total} productos encontrados · Mostrando ${start + 1}-${Math.min(end, total)}`;
    }

    renderGrid(pageData);
    renderCatalogPagination(total, totalPages, start, end);
    renderActiveTags();
}
function resetFilters(){
    filterCat='all'; filterBrandVal='all'; filterPriceMax=705000; filterSizeVal=null; filterColorVal=null;
    document.getElementById('price-range').value=705000;
    document.getElementById('price-label').innerText='$705K';
    document.querySelectorAll('.main-filter').forEach((b,i)=>{if(i===0)b.classList.add('active');else b.classList.remove('active');});
    document.querySelectorAll('.brand-chip,.size-chip,.color-chip-filter').forEach(c=>c.classList.remove('active'));
    document.querySelectorAll('.color-chip-filter').forEach(x=>x.style.borderColor='transparent');
    setSortOption('default','Ordenar: Relevancia', false);
    closeSortMenu();
    applyFilters();
}
function renderActiveTags(){
    const div = document.getElementById('active-filter-tags');
    const tags = [];
    if(filterCat!=='all') tags.push({label:filterCat, clear:()=>{filterCat='all';applyFilters();}});
    if(filterBrandVal!=='all') tags.push({label:filterBrandVal, clear:()=>{filterBrandVal='all';document.querySelectorAll('.brand-chip').forEach(c=>c.classList.remove('active'));applyFilters();}});
    if(filterSizeVal) tags.push({label:'Talla '+filterSizeVal, clear:()=>{filterSizeVal=null;document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active'));applyFilters();}});
    if(filterColorVal) tags.push({label:'Color '+filterColorVal, clear:()=>{filterColorVal=null;document.querySelectorAll('.color-chip-filter').forEach(x=>x.style.borderColor='transparent');applyFilters();}});
    div.innerHTML = tags.map((t,i)=>`<span class="inline-flex items-center gap-1 bg-blue-600/20 border border-blue-500/30 text-blue-300 px-3 py-1 rounded-full text-[9px] font-black uppercase">${t.label} <span class="cursor-pointer hover:text-white" onclick="activeTags[${i}].clear()"><i class="fa-solid fa-xmark"></i></span></span>`).join('');
    window.activeTags = tags;
}

// ─── GRID ───
function renderGrid(data){
    const g = document.getElementById('grid-store');
    if(!data.length){ g.innerHTML='<div class="col-span-full text-center py-20 text-gray-500 italic">No se encontraron productos con esos filtros.</div>'; return; }
    g.innerHTML = data.map(p=>`
        <div class="glass p-5 rounded-[32px] group cursor-pointer hover:bg-white/5 transition relative" onclick="goDetail(${p.id})">
            <div class="aspect-square bg-white/5 rounded-[24px] overflow-hidden mb-4 relative">
                <img src="${p.imgs[0]}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                ${p.stock===0?'<div class="absolute inset-0 bg-black/60 flex items-center justify-center text-[10px] font-black text-red-500 uppercase">Agotado</div>':''}
                <button class="wish-btn ${wishlist.includes(p.id)?'liked':''}" onclick="event.stopPropagation();toggleWish(${p.id},this)">${heartIcon(wishlist.includes(p.id))}</button>
            </div>
            <div class="flex justify-between items-center text-[8px] font-bold text-blue-500 uppercase mb-1">
                <span class="inline-flex items-center gap-1.5">${renderBrandIcon(p.brand,'w-3.5 h-3.5 object-contain')} ${p.brand}</span>
                <span>${p.sku}</span>
            </div>
            <h4 class="text-sm font-black italic uppercase leading-tight mb-3">${p.name}</h4>
            <div class="flex items-center justify-between">
                <p class="text-lg font-black italic">$ ${p.price.toLocaleString()}</p>
                <button onclick="event.stopPropagation();openShare(${p.id})" class="glass w-8 h-8 rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition hover:bg-white/10"><i class="fa-solid fa-share-nodes"></i></button>
            </div>
        </div>`).join('');
}

function goToCatalogPage(page){
    currentCatalogPage = Math.max(1, page);
    applyFilters(false);
    const storeSection = document.getElementById('store');
    if(storeSection){
        storeSection.scrollIntoView({behavior:'smooth', block:'start'});
    }
}

function renderCatalogPagination(total, totalPages, start, end){
    const wrap = document.getElementById('catalog-pagination');
    if(!wrap) return;

    if(total===0){
        wrap.innerHTML = '';
        return;
    }

    const info = `<p class="text-[10px] font-bold uppercase tracking-widest text-gray-500">Página ${currentCatalogPage} de ${totalPages} · ${start + 1}-${Math.min(end, total)} de ${total}</p>`;

    let buttons = `<button class="pager-btn" ${currentCatalogPage===1?'disabled':''} onclick="goToCatalogPage(${currentCatalogPage - 1})"><i class="fa-solid fa-chevron-left"></i></button>`;
    for(let p=1; p<=totalPages; p++){
        buttons += `<button class="pager-btn ${p===currentCatalogPage?'active':''}" onclick="goToCatalogPage(${p})">${p}</button>`;
    }
    buttons += `<button class="pager-btn" ${currentCatalogPage===totalPages?'disabled':''} onclick="goToCatalogPage(${currentCatalogPage + 1})"><i class="fa-solid fa-chevron-right"></i></button>`;

    wrap.innerHTML = `${info}<div class="flex flex-wrap items-center gap-2">${buttons}</div>`;
}

// ─── DETAIL ───
function goDetail(id){
    const p = products.find(x=>x.id===id);
    currentDetailId = id;
    document.getElementById('det-img').src = p.imgs[0];
    document.getElementById('det-brand-bg').innerText = p.brand;
    document.getElementById('det-title').innerText = p.name;
    document.getElementById('det-price').innerText = '$ '+p.price.toLocaleString();
    document.getElementById('det-mat').innerText = p.mat;
    document.getElementById('det-spec').innerText = p.spec;
    document.getElementById('det-desc').innerText = p.desc;
    document.getElementById('det-qty').value = 1;

    // Thumbnails
    document.getElementById('det-thumbs').innerHTML = p.imgs.map((img,i)=>`
        <div class="thumb-btn ${i===0?'active':''}" onclick="switchImg('${img}',this)">
            <img src="${img}">
        </div>`).join('');

    // Stock
    const tag = document.getElementById('det-stock-tag');
    const btn = document.getElementById('add-btn');
    tag.innerHTML = p.stock>0
        ? `<span class="text-emerald-500 text-[9px] font-black uppercase tracking-widest">● Stock disponible (${p.stock})</span>`
        : `<span class="text-red-500 text-[9px] font-black uppercase tracking-widest">● Referencia agotada</span>`;
    btn.disabled = p.stock===0; btn.style.opacity = p.stock===0?'0.3':'1';

    // Colors
    document.getElementById('det-colors').innerHTML = p.colors.map((c,i)=>`
        <div class="color-swatch ${i===0?'active':''}" style="background:${c.hex}" title="${c.name}"
            onclick="selectColor('${c.name}',this)"></div>`).join('');
    document.getElementById('selected-color-name').innerText = p.colors[0].name;

    // Sizes
    document.getElementById('det-sizes').innerHTML = p.sizes.map(s=>`
        <button class="size-btn ${!s.available?'sold-out':''}" onclick="${s.available?`selectSize('${s.sz}',this)`:''}">${s.sz}${!s.available?' ✕':''}</button>`).join('');

    // Wish button
    const wb = document.getElementById('wish-btn-detail');
    wb.innerHTML = heartIcon(wishlist.includes(id));

    // Related
    const related = products.filter(x=>x.id!==id && x.brand===p.brand).slice(0,4);
    document.getElementById('related-grid').innerHTML = related.map(r=>`
        <div class="glass p-4 rounded-[24px] cursor-pointer hover:bg-white/5 transition" onclick="goDetail(${r.id})">
            <div class="aspect-square bg-white/5 rounded-[18px] overflow-hidden mb-3">
                <img src="${r.imgs[0]}" class="w-full h-full object-cover">
            </div>
            <p class="text-[10px] font-black uppercase leading-tight">${r.name}</p>
            <p class="text-blue-500 font-black text-sm mt-1">$ ${r.price.toLocaleString()}</p>
        </div>`).join('');

    showSection('detail');
}
function switchImg(src, btn){
    document.getElementById('det-img').src = src;
    document.querySelectorAll('.thumb-btn').forEach(t=>t.classList.remove('active'));
    btn.classList.add('active');
}
function selectColor(name, btn){
    document.querySelectorAll('#det-colors .color-swatch').forEach(s=>s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('selected-color-name').innerText = name;
}
function selectSize(sz, btn){
    document.querySelectorAll('#det-sizes .size-btn').forEach(s=>s.classList.remove('active'));
    btn.classList.add('active');
}
function changeQty(d){
    const i = document.getElementById('det-qty');
    i.value = Math.min(10,Math.max(1,parseInt(i.value)+d));
}

// ─── CART ───
function toggleCart(show){
    document.getElementById('cart-drawer').classList.toggle('open',show);
    document.getElementById('cart-overlay').classList.toggle('hidden',!show);
}
function addToCart(id){
    const p = products.find(x=>x.id===id);
    const qty = parseInt(document.getElementById('det-qty').value||1);
    const ex = cart.find(i=>i.id===id);
    if(ex) ex.qty+=qty; else cart.push({...p,qty});
    updateCart(); toggleCart(true);
    showToast(`${p.name} añadido`);
}
function addToCartDirect(id){
    const p = products.find(x=>x.id===id);
    const ex = cart.find(i=>i.id===id);
    if(ex) ex.qty++; else cart.push({...p,qty:1});
    updateCart(); showToast(`${p.name} añadido`);
}
function changeCartQty(i,d){
    cart[i].qty = Math.max(1,cart[i].qty+d);
    updateCart();
}
function removeCart(i){
    if(confirm(`¿Eliminar "${cart[i].name}"?`)){ cart.splice(i,1); updateCart(); }
}
function clearCart(){
    if(!cart.length) return;
    if(confirm('¿Vaciar todo el carrito?')){ cart=[]; updateCart(); }
}
function updateCart(){
    document.getElementById('cart-count').innerText = cart.reduce((a,b)=>a+b.qty,0);
    const total = cart.reduce((a,b)=>a+(b.price*b.qty),0);
    document.getElementById('cart-total').innerText = '$ '+total.toLocaleString();
    document.getElementById('cart-items').innerHTML = cart.length===0
        ? '<p class="text-center text-gray-500 italic text-sm py-10">Tu carrito está vacío.</p>'
        : cart.map((p,i)=>`
            <div class="glass p-4 rounded-2xl flex items-center gap-3">
                <img src="${p.imgs[0]}" class="w-14 h-14 rounded-xl object-cover flex-shrink-0">
                <div class="flex-1 min-w-0">
                    <p class="text-[9px] font-black uppercase truncate">${p.name}</p>
                    <p class="text-blue-500 font-bold text-xs">$ ${p.price.toLocaleString()}</p>
                    <div class="flex items-center gap-0 mt-1.5 border border-white/10 rounded-lg overflow-hidden w-fit">
                        <button onclick="changeCartQty(${i},-1)" class="w-7 h-7 bg-transparent hover:bg-blue-600/20 text-sm font-bold transition">−</button>
                        <span class="w-8 text-center text-xs font-black border-x border-white/10">${p.qty}</span>
                        <button onclick="changeCartQty(${i},1)" class="w-7 h-7 bg-transparent hover:bg-blue-600/20 text-sm font-bold transition">+</button>
                    </div>
                </div>
                <button onclick="removeCart(${i})" class="text-red-400 hover:text-red-300 font-black text-lg flex-shrink-0 transition"><i class="fa-solid fa-xmark"></i></button>
            </div>`).join('');
}
function updateCheckout(){
    const total = cart.reduce((a,b)=>a+(b.price*b.qty),0);
    document.getElementById('check-subtotal').innerText = '$ '+total.toLocaleString();
    document.getElementById('check-total').innerText = '$ '+total.toLocaleString();
    document.getElementById('checkout-list').innerHTML = cart.map(p=>`
        <div class="flex justify-between text-[11px] py-2 border-b border-white/5">
            <span class="text-gray-400 italic font-bold uppercase truncate pr-2">${p.qty}x ${p.name}</span>
            <span class="font-black flex-shrink-0">$ ${(p.price*p.qty).toLocaleString()}</span>
        </div>`).join('');
}
function processOrder(){
    if(!cart.length) return alert("Añade algún par a tu carrito primero.");
    alert("Transacción exitosa. Tu pedido Nexus está siendo preparado para envío en Neiva.");
    cart=[]; updateCart(); showSection('home');
}

// ─── WISHLIST ───
function toggleWish(id,btn){
    const idx = wishlist.indexOf(id);
    if(idx===-1){ wishlist.push(id); if(btn){btn.innerHTML=heartIcon(true);btn.classList.add('liked');} showToast('Añadido a favoritos'); }
    else { wishlist.splice(idx,1); if(btn){btn.innerHTML=heartIcon(false);btn.classList.remove('liked');} showToast('Quitado de favoritos'); }
    document.getElementById('wish-count').innerText = wishlist.length;
    if(currentDetailId===id){ document.getElementById('wish-btn-detail').innerHTML = heartIcon(wishlist.includes(id)); }
}
function toggleWishFromDetail(){
    const wb = document.getElementById('wish-btn-detail');
    toggleWish(currentDetailId, null);
    wb.innerHTML = heartIcon(wishlist.includes(currentDetailId));
}
function renderWishlist(){
    const grid = document.getElementById('wish-grid');
    const empty = document.getElementById('wish-empty');
    if(!wishlist.length){ grid.innerHTML=''; empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');
    const data = products.filter(p=>wishlist.includes(p.id));
    grid.innerHTML = data.map(p=>`
        <div class="glass p-5 rounded-[32px] group cursor-pointer hover:bg-white/5 transition relative" onclick="goDetail(${p.id})">
            <div class="aspect-square bg-white/5 rounded-[24px] overflow-hidden mb-4 relative">
                <img src="${p.imgs[0]}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                <button class="wish-btn liked" onclick="event.stopPropagation();toggleWish(${p.id},this);setTimeout(renderWishlist,100)">${heartIcon(true)}</button>
            </div>
            <p class="text-[8px] font-bold text-blue-500 uppercase mb-1">${p.brand}</p>
            <h4 class="text-sm font-black italic uppercase leading-tight mb-3">${p.name}</h4>
            <div class="flex items-center justify-between">
                <p class="text-lg font-black italic">$ ${p.price.toLocaleString()}</p>
                <button onclick="event.stopPropagation();addToCartDirect(${p.id})" class="bg-blue-600 px-4 py-2 rounded-xl text-[9px] font-black uppercase hover:scale-105 transition ${p.stock===0?'opacity-30 pointer-events-none':''}">+ Carrito</button>
            </div>
        </div>`).join('');
}
function clearWishlist(){
    if(!wishlist.length) return;
    if(confirm('¿Limpiar favoritos?')){ wishlist=[]; document.getElementById('wish-count').innerText=0; renderWishlist(); applyFilters(false); }
}

// ─── SEARCH ───
function openSearchOverlay(){ document.getElementById('search-overlay').classList.add('open'); document.getElementById('overlay-search').focus(); }
function closeSearchOverlay(){ document.getElementById('search-overlay').classList.remove('open'); }
function handleSearch(val){ showNavSuggestions(val); }
function showNavSuggestions(val){
    const box = document.getElementById('nav-suggestions');
    if(!val){ box.classList.add('hidden'); return; }
    const matches = products.filter(p=>p.name.toLowerCase().includes(val.toLowerCase())||p.sku.toLowerCase().includes(val.toLowerCase())).slice(0,5);
    if(!matches.length){ box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    box.innerHTML = matches.map(p=>`
        <div class="suggest-row" onclick="goDetail(${p.id});document.getElementById('nav-search').value='';document.getElementById('nav-suggestions').classList.add('hidden')">
            <img src="${p.imgs[0]}" class="w-10 h-10 rounded-lg object-cover flex-shrink-0">
            <div class="flex-1 min-w-0"><p class="text-xs font-black uppercase truncate">${p.name}</p><p class="text-[9px] text-blue-500">${p.sku}</p></div>
            <p class="text-xs font-black text-blue-500 flex-shrink-0">$ ${p.price.toLocaleString()}</p>
        </div>`).join('');
}
function showSearchSuggestions(){ handleSearch(document.getElementById('nav-search').value); }
document.addEventListener('click',e=>{
    if(!e.target.closest('#nav-search')&&!e.target.closest('#nav-suggestions')){
        document.getElementById('nav-suggestions').classList.add('hidden');
    }
    if(!e.target.closest('#sort-dropdown')){
        closeSortMenu();
    }
});

function handleOverlaySearch(val){
    const box = document.getElementById('overlay-suggestions');
    const grid = document.getElementById('search-results-grid');
    if(!val){ box.innerHTML=''; grid.innerHTML=''; return; }
    const matches = products.filter(p=>p.name.toLowerCase().includes(val.toLowerCase())||p.sku.toLowerCase().includes(val.toLowerCase()));
    box.innerHTML = matches.slice(0,5).map(p=>`
        <div class="glass p-3 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-white/10 transition" onclick="goDetail(${p.id});closeSearchOverlay()">
            <img src="${p.imgs[0]}" class="w-12 h-12 rounded-xl object-cover flex-shrink-0">
            <div class="flex-1"><p class="text-xs font-black uppercase">${p.name}</p><p class="text-[9px] text-blue-500">${p.sku}</p></div>
            <p class="text-sm font-black text-blue-500">$ ${p.price.toLocaleString()}</p>
        </div>`).join('');
    grid.innerHTML = matches.length>5 ? `<p class="col-span-full text-[10px] text-gray-500 font-bold uppercase">${matches.length} resultados encontrados</p>`+matches.slice(5).map(p=>`
        <div class="glass p-4 rounded-[24px] cursor-pointer hover:bg-white/5 transition" onclick="goDetail(${p.id});closeSearchOverlay()">
            <div class="aspect-square rounded-[18px] overflow-hidden mb-3 bg-white/5"><img src="${p.imgs[0]}" class="w-full h-full object-cover"></div>
            <p class="text-[10px] font-black uppercase">${p.name}</p>
            <p class="text-blue-500 font-black text-sm">$ ${p.price.toLocaleString()}</p>
        </div>`).join('') : '';
}

// ─── ACCOUNT ───
function showAccountTab(tab){
    document.querySelectorAll('.account-tab-content').forEach(t=>t.classList.add('hidden'));
    document.getElementById('tab-'+tab).classList.remove('hidden');
    document.querySelectorAll('.account-tab').forEach(b=>{
        b.classList.remove('bg-blue-600'); b.classList.add('glass');
    });
    const idx = ['orders','tracking','addresses','profile'].indexOf(tab);
    const btns = document.querySelectorAll('.account-tab');
    if(btns[idx]){ btns[idx].classList.add('bg-blue-600'); btns[idx].classList.remove('glass'); }
    if(tab==='addresses') renderAddresses();
}
function renderOrders(){
    const statusMap = {delivered:'badge-delivered',transit:'badge-transit',processing:'badge-processing',cancelled:'badge-cancelled'};
    const labelMap = {delivered:'Entregado',transit:'En camino',processing:'Procesando',cancelled:'Cancelado'};
    document.getElementById('orders-list').innerHTML = orders.map(o=>`
        <div class="grid grid-cols-5 gap-3 px-6 py-4 items-center hover:bg-white/2 transition">
            <span class="text-[10px] font-black text-blue-500">${o.id}</span>
            <span class="text-xs text-gray-400">${o.date}</span>
            <span class="text-xs text-gray-300 truncate">${o.items}</span>
            <span class="text-xs font-black">$ ${o.total.toLocaleString()}</span>
            <span class="inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase ${statusMap[o.status]}">${labelMap[o.status]}</span>
        </div>`).join('');
}
function simulateTracking(){
    document.getElementById('track-result').classList.remove('hidden');
    showToast('Rastreo actualizado');
}
function renderAddresses(){
    document.getElementById('addresses-list').innerHTML = addresses.map((a,i)=>`
        <div class="glass p-6 rounded-[28px] space-y-2 relative">
            <p class="text-xs font-black uppercase text-blue-500">${a.label}</p>
            <p class="text-sm">${a.address}</p>
            <p class="text-xs text-gray-400">${a.city} · ${a.phone}</p>
            <button onclick="deleteAddress(${i})" class="absolute top-4 right-4 text-red-400 hover:text-red-300 text-xs font-black uppercase transition">Eliminar</button>
        </div>`).join('');
}
function saveAddress(){
    addresses.push({label:'Nueva',address:'Dirección guardada',city:'Neiva',phone:'---'});
    closeModal('address-modal');
    renderAddresses();
    showToast('Dirección guardada');
}
function deleteAddress(i){
    if(confirm('¿Eliminar esta dirección?')){ addresses.splice(i,1); renderAddresses(); }
}

// ─── INFO TABS ───
function showInfoTab(tab){
    ['about','contact','faq','returns'].forEach(t=>{
        document.getElementById('info-'+t).classList.toggle('hidden', t!==tab);
    });
    document.querySelectorAll('.info-tab-btn').forEach((b,i)=>{
        const tabs=['about','contact','faq','returns'];
        if(tabs[i]===tab){ b.classList.add('border-blue-600','text-white'); b.classList.remove('text-gray-400','border-transparent'); }
        else { b.classList.remove('border-blue-600','text-white'); b.classList.add('text-gray-400','border-transparent'); }
    });
    if(tab==='faq') renderFAQ();
}
function renderFAQ(){
    document.getElementById('faq-list').innerHTML = faqs.map((f,i)=>`
        <div class="faq-item glass rounded-[20px] p-5 cursor-pointer" onclick="toggleFaq(this)">
            <div class="flex justify-between items-center gap-4">
                <p class="text-sm font-black uppercase">${f.q}</p>
                <span class="faq-icon text-blue-500 font-black text-lg flex-shrink-0">+</span>
            </div>
            <div class="faq-body"><p class="text-xs text-gray-400 leading-relaxed pt-3">${f.a}</p></div>
        </div>`).join('');
}
function toggleFaq(el){ el.classList.toggle('open'); }

// ─── SHARE ───
function openShare(id){
    shareId = id;
    const p = products.find(x=>x.id===id);
    document.getElementById('share-name').innerText = p.name+' — $ '+p.price.toLocaleString();
    openModal('share-modal');
}
function shareVia(platform){
    const p = products.find(x=>x.id===shareId);
    const text = `¡Mira este par! ${p.name} por $ ${p.price.toLocaleString()} en Nexus Kickz 🔥`;
    if(platform==='whatsapp') window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    else if(platform==='copy'){ navigator.clipboard.writeText(text); showToast('Enlace copiado'); }
    else if(platform==='instagram'){ navigator.clipboard.writeText(text); showToast('Texto copiado para Instagram'); }
    closeModal('share-modal');
}

// ─── MODALS ───
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

// ─── TOAST ───
function showToast(msg){
    const t = document.getElementById('toast');
    t.innerText = msg; t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'),2500);
}

// ─── INIT ───
function init(){
    const totalByBrand = brands.reduce((acc, b) => {
        acc[b] = products.filter(p=>p.brand===b).length;
        return acc;
    }, {});

    document.getElementById('brand-categories-grid').innerHTML = brands.map(b=>`
        <div onclick="filterBrand('${b}')" class="brand-tile glass p-6 rounded-[28px] text-center cursor-pointer hover:bg-white/5 transition">
            <div class="brand-logo-wrap">${renderBrandIcon(b)}</div>
            <p class="text-xs font-black uppercase">${b}</p>
            <p class="text-[10px] text-gray-500 mt-1">${totalByBrand[b]} modelos</p>
        </div>
    `).join('');

    // Brand filter chips
    document.getElementById('brand-filter-chips').innerHTML = brands.map(b=>`
        <button data-brand="${b}" onclick="filterBrandBtn('${b}',this)" class="brand-chip filter-chip">${b}</button>`).join('');

    // Size filter chips
    document.getElementById('size-filter-chips').innerHTML = sizes.map(s=>`
        <button onclick="filterSizeBtn('${s}',this)" class="size-chip filter-chip text-[9px] px-3 py-1">${s}</button>`).join('');

    // Color filter chips
    document.getElementById('color-filter-chips').innerHTML = colors.map(c=>`
        <div class="color-chip-filter w-6 h-6 rounded-full cursor-pointer border-2 border-transparent hover:border-white transition"
            style="background:${c.hex}" title="${c.name}" onclick="filterColorBtn('${c.name}',this)"></div>`).join('');

    // Trending tags
    const trending = ['Nike Vapor','Jordan Retro','Adidas Classic','New Balance Nitro','Puma Cloud','Running 2026'];
    document.getElementById('trending-tags').innerHTML = trending.map(t=>`
        <button onclick="document.getElementById('overlay-search').value='${t}';handleOverlaySearch('${t}')"
            class="glass px-4 py-2 rounded-full text-[10px] font-black uppercase hover:bg-white/10 transition">${t}</button>`).join('');

    // Featured grid (first 8 products)
    const fg = document.getElementById('featured-grid');
    fg.innerHTML = products.slice(0,8).map(p=>`
        <div class="glass p-4 rounded-[28px] group cursor-pointer hover:bg-white/5 transition relative" onclick="goDetail(${p.id})">
            <div class="aspect-square bg-white/5 rounded-[20px] overflow-hidden mb-3 relative">
                <img src="${p.imgs[0]}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                ${p.stock===0?'<div class="absolute inset-0 bg-black/60 flex items-center justify-center text-[9px] font-black text-red-500 uppercase">Agotado</div>':''}
            </div>
            <p class="text-[8px] font-bold text-blue-500 uppercase mb-1 inline-flex items-center gap-1.5">${renderBrandIcon(p.brand,'w-3.5 h-3.5 object-contain')} ${p.brand}</p>
            <h4 class="text-xs font-black italic uppercase leading-tight mb-2">${p.name}</h4>
            <p class="text-base font-black italic">$ ${p.price.toLocaleString()}</p>
        </div>`).join('');

    document.getElementById('testimonials-grid').innerHTML = testimonials.map(t=>`
        <article class="review-card">
            <p class="text-xs text-gray-300 italic leading-relaxed">“${t.text}”</p>
            <div class="mt-4 flex items-center justify-between">
                <p class="text-[10px] font-black uppercase tracking-widest text-blue-400">${t.name}</p>
                <p class="text-[10px] text-gray-500">${t.city}</p>
            </div>
        </article>
    `).join('');

    updatePriceLabel(705000);
    applyFilters(false);
    document.getElementById('catalog-count').innerText = `${products.length} Items`;
}

function filterBrandBtn(b, btn){
    filterBrandVal = filterBrandVal===b ? 'all' : b;
    document.querySelectorAll('.brand-chip').forEach(c=>c.classList.remove('active'));
    if(filterBrandVal!=='all') btn.classList.add('active');
    applyFilters();
}
function filterSizeBtn(s, btn){
    filterSizeVal = filterSizeVal===s ? null : s;
    document.querySelectorAll('.size-chip').forEach(c=>c.classList.remove('active'));
    if(filterSizeVal) btn.classList.add('active');
    applyFilters();
}
function filterColorBtn(c, btn){
    filterColorVal = filterColorVal===c ? null : c;
    document.querySelectorAll('.color-chip-filter').forEach(x=>x.style.borderColor='transparent');
    if(filterColorVal) btn.style.borderColor='white';
    applyFilters();
}

function handleInitialRoute(){
    const hash = window.location.hash.replace('#','').toLowerCase();
    if(!hash) return;

    const sectionMap = {
        home:'home',
        inicio:'home',
        store:'store',
        catalogo:'store',
        producto:'store',
        detail:'detail',
        carrito:'checkout',
        checkout:'checkout',
        cuenta:'account',
        account:'account',
        favoritos:'wishlist',
        wishlist:'wishlist',
        info:'info',
        informacion:'info'
    };

    const infoTabMap = {
        sobre:'about',
        'sobre-nosotros':'about',
        contacto:'contact',
        faq:'faq',
        'preguntas-frecuentes':'faq',
        devoluciones:'returns',
        'politicas-de-devolucion':'returns'
    };

    if(infoTabMap[hash]){
        showSection('info');
        showInfoTab(infoTabMap[hash]);
        return;
    }

    if(sectionMap[hash]) showSection(sectionMap[hash]);
}

init();
handleInitialRoute();
