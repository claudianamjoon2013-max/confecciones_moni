// BASE DE DATOS EXCLUSIVA DE HOMBRE
const productos = [
  {
    id: 9,
    nombre: 'Camisa Lino Slim Fit',
    categoria: 'camisas',
    catLabel: 'Camisas',
    fotos: [
      { url: '../multimedia/camisa_hombre1.avif', fondo: '#EEF2F6', label: 'Vista frontal' },
      { url: '../multimedia/camisa_hombre2.avif', fondo: '#EEF2F6', label: 'Detalle' }
    ],
    colores: [
      { nombre: 'Azul Claro', hex: '#A9C6E2' },
      { nombre: 'Blanco', hex: '#F5F5F5' }
    ],
    tallas: [{ talla: 'S' }, { talla: 'M' }, { talla: 'L' }, { talla: 'XL' }],
    precio: 98000,
    precioAntes: 135000,
    estrellas: 5,
    reviews: 42,
    desc: 'Camisa casual para hombre en lino premium, corte slim fit ideal para climas cálidos.',
    badge: 'Tendencia',
    badgeTipo: 'nuevo',
  }
  // Poné aquí los demás productos de hombre...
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
  grid.innerHTML = lista.map(p => {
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
    document.getElementById('m-antes').textContent   = '$' + productoActual.precioAntes.toLocaleString('es-CO');
    document.getElementById('m-tag').style.display  = 'inline-block';
    document.getElementById('m-tag').textContent    = productoActual.badge;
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
  document.getElementById('galeria-thumbs').innerHTML = productoActual.fotos.map((f, i) => `
    <img class="thumb ${i === fotoActual ? 'activa' : ''}" src="${f.url}" onclick="fotoActual=${i};renderGaleria();">
  `).join('');
}

function renderColores() {
  document.getElementById('colores-lista').innerHTML = productoActual.colores.map((c, i) => `
    <button class="color-btn" style="background:${c.hex}" onclick="colorActual=${i};document.getElementById('color-nombre').textContent='${c.nombre}';"></button>
  `).join('');
}

function renderTallas() {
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
  const item = {
    id: ++idCounter,
    nombre: productoActual.nombre,
    precio: productoActual.precio,
    cantidad: qtyModal,
    url: productoActual.fotos[0].url,
    meta: `${productoActual.colores[colorActual].nombre} · Talla ${productoActual.tallas[tallaActual].talla}`
  };
  carrito.push(item);
  renderCarrito(); cerrarModal(); mostrarToast('✅ Agregado al carrito');
}

function renderCarrito() {
  guardarCarritoLS();
  const contenedor = document.getElementById('carrito-items');
  document.getElementById('carrito-count').textContent = carrito.reduce((s, i) => s + i.cantidad, 0);
  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  document.getElementById('total-valor').textContent = '$' + total.toLocaleString('es-CO');
  
  if(carrito.length === 0) { contenedor.innerHTML = '<p class="p-3 text-center">Vacío</p>'; return; }
  contenedor.innerHTML = carrito.map(i => `
    <div class="carrito-item" style="display:flex; justify-content:space-between; margin-bottom:10px;">
      <span>${i.nombre} (${i.cantidad})</span>
      <span>$${(i.precio * i.cantidad).toLocaleString('es-CO')}</span>
    </div>
  `).join('');
}

function cerrarModal() { document.getElementById('modal').classList.remove('abierto'); document.getElementById('overlay').classList.remove('visible'); }
function abrirCarrito() { document.getElementById('drawer-carrito').classList.add('abierto'); document.getElementById('overlay').classList.add('visible'); }
function cerrarCarrito() { document.getElementById('drawer-carrito').classList.remove('abierto'); document.getElementById('overlay').classList.remove('visible'); }
function mostrarToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2000); }

renderGrid(productos);
renderCarrito();
