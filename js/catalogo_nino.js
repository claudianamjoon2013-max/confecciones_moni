// BASE DE DATOS DE PRODUCTOS - EXCLUSIVA NIÑOS
const productos = [
  {
    id: 11,
    nombre: 'Conjunto Camiseta y Bermuda Jogger',
    categoria: 'conjuntos',
    catLabel: 'Niño',
    fotos: [
      { url: '../multimedia/conjunto_nino1.avif', fondo: '#E8F5E9', label: 'Vista completa' }
    ],
    colores: [
      { nombre: 'Verde/Gris', hex: '#4A7C59' },
      { nombre: 'Mostaza/Negro', hex: '#D4A520' }
    ],
    tallas: [
      { talla: '6' }, { talla: '8' }, { talla: '12' }
    ],
    precio: 79900,
    precioAntes: 99900,
    estrellas: 5,
    reviews: 31,
    desc: 'Conjunto de dos piezas para niño: camiseta 100% algodón estampada y bermuda tipo jogger con cordón ajustable. Perfecto para jugar con total comodidad.',
    badge: '-20%',
    badgeTipo: '',
  }
  // Podés meter más productos de niño aquí abajo siguiendo el mismo formato
];

let productoActual = null;  
let fotoActual    = 0;      
let colorActual   = null;   
let tallaActual   = null;   
let qtyModal      = 1;      
let carrito = JSON.parse(localStorage.getItem('moni_carrito') || '[]');
let idCounter = carrito.reduce((max, i) => Math.max(max, i.id), 0);

function guardarCarritoLS() {
  localStorage.setItem('moni_carrito', JSON.stringify(carrito));
}

function renderGrid(lista) {
  const grid = document.getElementById('productos-grid');
  if (lista.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #777; padding: 2rem;">No hay productos en esta categoría por el momento.</p>';
    return;
  }
  grid.innerHTML = lista.map(p => {
    const puntos = p.colores.map(c => `<div class="color-dot" style="background:${c.hex}" title="${c.nombre}"></div>`).join('');
    const precioAntes = p.precioAntes ? `<span class="precio-antes">$${p.precioAntes.toLocaleString('es-CO')}</span>` : '';
    return `
      <div class="card" onclick="abrirProducto(${p.id})">
        <div class="card-media" style="background:${p.fotos[0].fondo}">
          <img class="foto-principal" src="${p.fotos[0].url}" alt="${p.nombre}">
          ${p.badge ? `<div class="card-badge ${p.badgeTipo}">${p.badge}</div>` : ''}
          <button class="card-hover-btn">Ver producto</button>
        </div>
        <div class="card-body">
          <div class="card-cat">${p.catLabel}</div>
          <div class="card-nombre">${p.nombre}</div>
          <div class="card-colores">${puntos}</div>
          <div class="card-precios">
            <span class="precio-actual">$${p.precio.toLocaleString('es-CO')}</span>
            ${precioAntes}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filtrarCategoria(cat, btn) {
  document.querySelectorAll('.nav-cats button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const lista = cat === 'todo' ? productos : productos.filter(p => p.categoria === cat);
  renderGrid(lista);
  
  const titulos = { todo: 'Moda Niños', conjuntos: 'Conjuntos Niño', camisetas: 'Camisetas Niño', pijamas: 'Pijamas Niño' };
  document.getElementById('titulo-seccion').textContent = titulos[cat] || 'Productos';
}

function abrirProducto(id) {
  productoActual = productos.find(p => p.id === id);
  fotoActual = 0; colorActual = null; tallaActual = null; qtyModal = 1;

  document.getElementById('m-cat').textContent     = productoActual.catLabel.toUpperCase();
  document.getElementById('m-nombre').textContent  = productoActual.nombre;
  document.getElementById('m-precio').textContent  = '$' + productoActual.precio.toLocaleString('es-CO');
  document.getElementById('m-desc').textContent    = productoActual.desc;
  document.getElementById('m-reviews').textContent = `(${productoActual.reviews} reseñas)`;
  document.getElementById('qty-modal').textContent = '1';
  document.getElementById('m-estrellas').textContent = '★'.repeat(productoActual.estrellas) + '☆'.repeat(5 - productoActual.estrellas);

  if (productoActual.precioAntes) {
    document.getElementById('m-antes').textContent  = '$' + productoActual.precioAntes.toLocaleString('es-CO');
    document.getElementById('m-tag').style.display = 'inline-block';
    document.getElementById('m-tag').textContent   = productoActual.badge;
  } else {
    document.getElementById('m-antes').textContent  = '';
    document.getElementById('m-tag').style.display = 'none';
  }

  renderGaleria(); renderColores(); renderTallas();
  document.getElementById('overlay').classList.add('visible');
  document.getElementById('modal').classList.add('abierto');
}

function renderGaleria() {
  document.getElementById('foto-grande').src = productoActual.fotos[fotoActual].url;
  document.getElementById('galeria').style.background = productoActual.fotos[fotoActual].fondo;
  document.getElementById('galeria-thumbs').innerHTML = productoActual.fotos.map((f, i) => `
    <img class="thumb ${i === fotoActual ? 'activa' : ''}" src="${f.url}" onclick="fotoActual=${i};renderGaleria();">
  `).join('');
}

function renderColores() {
  document.getElementById('color-nombre').textContent = '—';
  document.getElementById('colores-lista').innerHTML = productoActual.colores.map((c, i) => `
    <button class="color-btn" style="background:${c.hex}" onclick="colorActual=${i};document.getElementById('color-nombre').textContent='${c.nombre}';"></button>
  `).join('');
}

function renderTallas() {
  document.getElementById('talla-sel').textContent = '—';
  document.getElementById('tallas-lista').innerHTML = productoActual.tallas.map((t, i) => `
    <button class="talla-btn" onclick="tallaActual=${i};document.getElementById('talla-sel').textContent='${t.talla}';">${t.talla}</button>
  `).join('');
}

function cambiarQty(delta) {
  qtyModal = Math.max(1, qtyModal + delta);
  document.getElementById('qty-modal').textContent = qtyModal;
}

function agregarDesdeModal() {
  if (colorActual === null || tallaActual === null) { mostrarToast('⚠️ Selecciona opciones'); return; }
  const p = productoActual;
  const color = p.colores[colorActual].nombre;
  const talla = p.tallas[tallaActual].talla;
  const clave = `${p.id}-${color}-${talla}`;
  const existente = carrito.find(i => i.clave === clave);

  if (existente) { existente.cantidad += qtyModal; } 
  else {
    carrito.push({
      id: ++idCounter, clave, nombre: p.nombre, url: p.fotos[0].url, fondo: p.fotos[0].fondo,
      precio: p.precio, meta: `${color} · Talla ${talla}`, cantidad: qtyModal
    });
  }
  renderCarrito(); cerrarModal(); mostrarToast('✅ Agregado al carrito');
}

function renderCarrito() {
  guardarCarritoLS();
  const contenedor = document.getElementById('carrito-items');
  document.getElementById('carrito-count').textContent = carrito.reduce((s, i) => s + i.cantidad, 0);
  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  document.getElementById('total-valor').textContent = '$' + total.toLocaleString('es-CO');
  
  if(carrito.length === 0) {
    contenedor.innerHTML = '<div class="carrito-vacio"><p>Tu carrito está vacío.</p></div>';
    return;
  }
  contenedor.innerHTML = carrito.map(item => `
    <div class="carrito-item">
      <div class="item-img" style="background:${item.fondo}"><img src="${item.url}" style="width:100%;height:100%;object-fit:cover;border-radius:6px;"></div>
      <div class="item-info"><div class="item-nombre">${item.nombre}</div><div class="item-meta">${item.meta}</div></div>
      <div class="item-qty">
        <button class="qty-btn" onclick="cambiarCantidadCarrito(${item.id},-1)">−</button>
        <span class="qty-num-c">${item.cantidad}</span>
        <button class="qty-btn" onclick="cambiarCantidadCarrito(${item.id},+1)">+</button>
      </div>
      <span class="item-precio">$${(item.precio*item.cantidad).toLocaleString('es-CO')}</span>
    </div>
  `).join('');
}

function cambiarCantidadCarrito(id, delta) {
  const idx = carrito.findIndex(i => i.id === id);
  if (idx === -1) return;
  carrito[idx].cantidad += delta;
  if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
  renderCarrito();
}

function cerrarModal() { document.getElementById('modal').classList.remove('abierto'); document.getElementById('overlay').classList.remove('visible'); document.body.style.overflow = ''; }
function abrirCarrito() { document.getElementById('drawer-carrito').classList.add('abierto'); document.getElementById('overlay').classList.add('visible'); document.body.style.overflow = 'hidden'; }
function cerrarCarrito() { document.getElementById('drawer-carrito').classList.remove('abierto'); if(!document.getElementById('modal').classList.contains('abierto')) document.getElementById('overlay').classList.remove('visible'); document.body.style.overflow = ''; }
function mostrarToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2000); }

renderGrid(productos);
renderCarrito();
