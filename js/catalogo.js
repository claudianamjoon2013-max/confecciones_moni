// ============================================================
// BASE DE DATOS DE PRODUCTOS
// Se cambiaron los "emojis" por "url" para imágenes reales
// ============================================================
const productos = [
  {
    id: 1,
    nombre: 'Pijama femenina casual',
    categoria: 'Pijama',
    catLabel: 'Pijama',
    fotos: [
      { url: '../multimedia/pijama_vino_com.avif', fondo: '#FDEEF2', label: 'Vista frontal' },
      { url: '../multimedia/pijama_vino_femenina1.avif', fondo: '#FFF0F5', label: 'Detalle floral' },
      { url: '../multimedia/pijama_vino_femenina2.webp', fondo: '#FEF6E4', label: 'Tejido' }
    ],
    colores: [
      { nombre: 'Rosa', hex: '#E8A0B4' },
      { nombre: 'Lila', hex: '#C9A8E0' },
      { nombre: 'Blanco', hex: '#F5F5F5' },
      { nombre: 'Coral', hex: '#F08070' },
    ],
    tallas: [
      { talla: 'XS' }, { talla: 'S' }, { talla: 'M' },
      { talla: 'L' }, { talla: 'XL', agotada: true },
    ],
    precio: 89900,
    precioAntes: 129900,
    estrellas: 5,
    reviews: 128,
    desc: 'Vestido de gasa con estampado floral, manga corta y escote redondo. Tela fresca y liviana, perfecta para la temporada cálida. Cierre invisible en la espalda.',
    badge: '-30%',
    badgeTipo: '',
  },
  {
    id: 2,
    nombre: 'Blusa Satín Elegance',
    categoria: 'blusas',
    catLabel: 'Blusas',
    fotos: [
      { url: '../multimedia/blusa_blancaComF.avif', fondo: '#EEF3FC', label: 'Vista frontal' },
      { url: '../multimedia/Camisa_blanca_fem1.avif', fondo: '#E8F0FE', label: 'Parte Delantera' },
      { url: '../multimedia/Camisa_blanca_fem2.avif', fondo: '#F0FBF0', label: 'Parte Trasera' }
    ],
    colores: [
      { nombre: 'Azul noche', hex: '#5A7FC0' },
      { nombre: 'Champagne', hex: '#E8D8B8' },
      { nombre: 'Negro', hex: '#333333' },
    ],
    tallas: [
      { talla: 'S' }, { talla: 'M' }, { talla: 'L' }, { talla: 'XL' },
    ],
    precio: 68000,
    precioAntes: null,
    estrellas: 4,
    reviews: 74,
    desc: 'Blusa de satín con escote en V y manga larga. Caída fluida, ideal para combinar con jeans o pantalón de vestir. Lavado a mano recomendado.',
    badge: 'Nuevo',
    badgeTipo: 'nuevo',
  },
  {
    id: 3,
    nombre: 'Conjunto Lino Verano',
    categoria: 'conjuntos',
    catLabel: 'Conjuntos',
    fotos: [
      { url: '../multimedia/conjunto_amarillofemcom.avif', fondo: '#FFF8EC', label: 'Vista frontal' },
      { url: '../multimedia/conjunto_amarillofem1.avif', fondo: '#F0FBF0', label: 'Pantalón' },
      { url: '../multimedia/conjunto_amarillofem2.avif', fondo: '#F0FBF0', label: 'Pantalón' }
    ],
    colores: [
      { nombre: 'Beige', hex: '#D4C5A9' },
      { nombre: 'Verde menta', hex: '#A8D5BA' },
      { nombre: 'Blanco', hex: '#F5F5F5' },
    ],
    tallas: [
      { talla: 'XS', agotada: true }, { talla: 'S' }, { talla: 'M' },
      { talla: 'L' }, { talla: 'XL' },
    ],
    precio: 145000,
    precioAntes: 180000,
    estrellas: 5,
    reviews: 209,
    desc: 'Conjunto de blusa y pantalón en lino 100%. Cintura elástica en el pantalón, corte recto. Transpirable y cómodo para todo el día. Confección artesanal colombiana.',
    badge: '-20%',
    badgeTipo: '',
  },
  {
    id: 4,
    nombre: 'Pijama Satín Luxury',
    categoria: 'pijamas',
    catLabel: 'Pijamas',
    fotos: [
        { url: '../multimedia/pijama_satin_fem3.avif', fondo: '#FFF8EC', label: 'Vista frontal' },
        { url: '../multimedia/pijama_satin_Fem4.avif', fondo: '#F0FBF0', label: 'Pantalón' },
        { url: '../multimedia/pijama_satin_femcom2.avif', fondo: '#F0FBF0', label: 'Pantalón' }
    ],
    colores: [
      { nombre: 'Lavanda', hex: '#C9A8E0' },
      { nombre: 'Rosado', hex: '#F4A7B9' },
      { nombre: 'Azul cielo', hex: '#90CAF9' },
    ],
    tallas: [
      { talla: 'S' }, { talla: 'M' }, { talla: 'L' }, { talla: 'XL' },
    ],
    precio: 95000,
    precioAntes: null,
    estrellas: 5,
    reviews: 316,
    desc: 'Pijama de dos piezas en satín importado. Pantalón recto con banda elástica y camisa de botones. Suave al tacto, temperatura regulada. Empaque regalo disponible.',
    badge: 'Top ventas',
    badgeTipo: 'nuevo',
  },
  {
    id: 5,
    nombre: 'Conjunto Veraniego',
    categoria: 'Conjunto',
    catLabel: 'Conjunto',
    fotos: [
        { url: '../multimedia/pijama_satin_comf.avif', fondo: '#FFF8EC', label: 'Vista frontal' },
        { url: '../multimedia/pijama_satin_Fem1.avif', fondo: '#F0FBF0', label: 'Pantalón' },
        { url: '../multimedia/pijama_satin_fem2.avif', fondo: '#F0FBF0', label: 'Pantalón' }
    ],
    colores: [
      { nombre: 'Terracota', hex: '#C06040' },
      { nombre: 'Mostaza', hex: '#D4A520' },
      { nombre: 'Verde oliva', hex: '#6B7C44' },
    ],
    tallas: [
      { talla: 'XS' }, { talla: 'S' }, { talla: 'M' },
      { talla: 'L' }, { talla: 'XL' }, { talla: 'XXL' },
    ],
    precio: 112000,
    precioAntes: 149000,
    estrellas: 4,
    reviews: 87,
    desc: 'Vestido midi con bordado floral en el escote y mangas abullonadas. Tela viscosa de alta calidad con caída perfecta. Largo hasta la pantorrilla, ideal para ocasiones especiales.',
    badge: '-25%',
    badgeTipo: '',
  },
  {
    id: 6,
    nombre: 'Set Ropa Interior Modal',
    categoria: 'ropa-interior',
    catLabel: 'Ropa Interior',
    fotos: [
      { url: '../multimedia/cachetero_rosado_femCom.avif', fondo: '#FCE4EC', label: 'Vista frontal' },
      { url: '../multimedia/cachetero_rosado_fem1.avif', fondo: '#FCE4EC', label: 'Vista frontal' },
      { url: '../multimedia/cachetero_rosado_fem2.avif', fondo: '#FCE4EC', label: 'Vista frontal' }
    ],
    colores: [
      { nombre: 'Negro', hex: '#333333' },
      { nombre: 'Rosa nude', hex: '#E8B4B8' },
      { nombre: 'Blanco', hex: '#F5F5F5' },
      { nombre: 'Rojo', hex: '#C0392B' },
    ],
    tallas: [
      { talla: 'S' }, { talla: 'M' }, { talla: 'L' }, { talla: 'XL' },
    ],
    precio: 55000,
    precioAntes: 72000,
    estrellas: 5,
    reviews: 441,
    desc: 'Conjunto de brasier y calzón en modal suave. Sin costura visible, sin aros. El brasier tiene relleno desmontable. Lavado a máquina en ciclo delicado.',
    badge: '-24%',
    badgeTipo: '',
  },
  {
    id: 7,
    nombre: 'Blusa Cropped Tropical',
    categoria: 'blusas',
    catLabel: 'Blusas',
    fotos: [
      { url: '../multimedia/blusa_negra_femcom.avif', fondo: '#E8F5E9', label: 'Vista frontal' },
      { url: '../multimedia/blusa_negra_fem1.avif', fondo: '#FCE4EC', label: 'Vista frontal' },
      { url: '../multimedia/blusa_negra_fem2.avif', fondo: '#FCE4EC', label: 'Vista frontal' }
    ],
    colores: [
      { nombre: 'Verde tropical', hex: '#4CAF50' },
      { nombre: 'Naranja', hex: '#FF8C42' },
      { nombre: 'Amarillo', hex: '#FFD54F' },
    ],
    tallas: [
      { talla: 'XS' }, { talla: 'S' }, { talla: 'M' }, { talla: 'L' },
    ],
    precio: 42000,
    precioAntes: null,
    estrellas: 4,
    reviews: 53,
    desc: 'Blusa cropped con estampado tropical, manga sisa y nudo frontal. Tela jersey liviana 95% algodón. Combina perfecto con jeans de tiro alto o faldas midi.',
    badge: 'Nuevo',
    badgeTipo: 'nuevo',
  },
  {
    id: 8,
    nombre: 'Pijama Muselina Flores',
    categoria: 'PIJAMAS',
    catLabel: 'PIJAMAS',
    fotos: [
      { url: '../multimedia/conjunto_balnco_comfem.avif', fondo: '#FFFDE7', label: 'Vista completa' },
      { url: '../multimedia/conjunto_banco_fem1.avif', fondo: '#FCE4EC', label: 'Vista frontal' },
      { url: '../multimedia/conjunto_blanco_fem2.avif', fondo: '#FCE4EC', label: 'Vista frontal' }
    ],
    colores: [
      { nombre: 'Amarillo', hex: '#FFD54F' },
      { nombre: 'Celeste', hex: '#81D4FA' },
      { nombre: 'Blanco', hex: '#FAFAFA' },
    ],
    tallas: [
      { talla: 'S' }, { talla: 'M' }, { talla: 'L' },
      { talla: 'XL' }, { talla: 'XXL' },
    ],
    precio: 72000,
    precioAntes: 89000,
    estrellas: 5,
    reviews: 195,
    desc: 'Pijama de muselina con estampado de flores silvestres. Pantalón con cordón ajustable, camisa con botones nácar. Fresco para clima cálido, suave para toda la noche.',
    badge: '-19%',
    badgeTipo: '',
  },
];

// ============================================================
// ESTADO DEL MODAL Y CARRITO
// ============================================================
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

// ============================================================
// RENDERIZAR GRID DE PRODUCTOS
// Cambiado para usar etiquetas <img> en vez de texto plano
// ============================================================
function renderGrid(lista) {
  const grid = document.getElementById('productos-grid');

  grid.innerHTML = lista.map(p => {
    const fondo = p.fotos[0].fondo;

    const puntos = p.colores.slice(0, 4).map(c =>
      `<div class="color-dot" style="background:${c.hex}" title="${c.nombre}"></div>`
    ).join('');

    const precioAntes = p.precioAntes
      ? `<span class="precio-antes">$${p.precioAntes.toLocaleString('es-CO')}</span>`
      : '';

    return `
      <div class="card" onclick="abrirProducto(${p.id})">
        <div class="card-media" style="background:${fondo}">
          <img class="foto-principal" src="${p.fotos[0].url}" alt="${p.nombre}">
          <img class="foto-alt" src="${p.fotos[1]?.url || p.fotos[0].url}" alt="${p.nombre}">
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

// ============================================================
// FILTRAR POR CATEGORÍA
// ============================================================
function filtrarCategoria(cat, btn) {
  document.querySelectorAll('.nav-cats button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const lista = cat === 'todo' ? productos : productos.filter(p => p.categoria === cat);
  renderGrid(lista);

  const titulos = {
    todo: 'Todos los productos', vestidos: 'Vestidos', blusas: 'Blusas',
    conjuntos: 'Conjuntos', pijamas: 'Pijamas', 'ropa-interior': 'Ropa Interior',
  };
  document.getElementById('titulo-seccion').textContent = titulos[cat];
}

// ============================================================
// ABRIR MODAL DE PRODUCTO
// ============================================================
function abrirProducto(id) {
  productoActual = productos.find(p => p.id === id);
  fotoActual     = 0;
  colorActual    = null;
  tallaActual    = null;
  qtyModal       = 1;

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

  document.getElementById('galeria').style.background = productoActual.fotos[0].fondo;

  renderGaleria();
  renderColores();
  renderTallas();

  document.getElementById('overlay').classList.add('visible');
  document.getElementById('modal').classList.add('abierto');
  document.body.style.overflow = 'hidden';
}

// ============================================================
// RENDERIZAR GALERÍA DEL MODAL
// Corregido para inyectar la URL de la foto en la propiedad src
// ============================================================
function renderGaleria() {
  const fotos = productoActual.fotos;

  // Corregido: Se asigna al atributo src de la imagen principal
  document.getElementById('foto-grande').src = fotos[fotoActual].url;
  document.getElementById('galeria').style.background = fotos[fotoActual].fondo;

  // Corregido: Las miniaturas ahora son etiquetas <img>
  document.getElementById('galeria-thumbs').innerHTML = fotos.map((f, i) => `
    <img class="thumb ${i === fotoActual ? 'activa' : ''}"
         src="${f.url}"
         onclick="seleccionarFoto(${i})"
         title="${f.label}"
         alt="${f.label}">
  `).join('');
}

// ============================================================
// SELECCIONAR FOTO POR MINIATURA
// ============================================================
function seleccionarFoto(idx) {
  if (idx === fotoActual) return;

  const grande = document.getElementById('foto-grande');
  grande.classList.add('saliendo');

  setTimeout(() => {
    fotoActual = idx;
    // Corregido: Actualiza el src de la imagen
    grande.src = productoActual.fotos[fotoActual].url;
    document.getElementById('galeria').style.background = productoActual.fotos[fotoActual].fondo;
    grande.classList.remove('saliendo');

    document.querySelectorAll('.thumb').forEach((t, i) => {
      t.classList.toggle('activa', i === fotoActual);
    });
  }, 200); 
}

function cambiarFoto(delta) {
  const total = productoActual.fotos.length;
  const nuevo = (fotoActual + delta + total) % total;
  seleccionarFoto(nuevo);
}

function renderColores() {
  document.getElementById('color-nombre').textContent = '—';
  document.getElementById('colores-lista').innerHTML = productoActual.colores.map((c, i) => `
    <button class="color-btn" style="background:${c.hex}" title="${c.nombre}" onclick="seleccionarColor(${i})"></button>
  `).join('');
}

function seleccionarColor(idx) {
  colorActual = idx;
  document.getElementById('color-nombre').textContent = productoActual.colores[idx].nombre;
  document.querySelectorAll('.color-btn').forEach((b, i) => {
    b.classList.toggle('seleccionado', i === idx);
  });
}

function renderTallas() {
  document.getElementById('talla-sel').textContent = '—';
  document.getElementById('tallas-lista').innerHTML = productoActual.tallas.map((t, i) => `
    <button class="talla-btn ${t.agotada ? 'agotada' : ''}" ${t.agotada ? 'disabled' : ''} onclick="seleccionarTalla(${i})">
      ${t.talla}
    </button>
  `).join('');
}

function seleccionarTalla(idx) {
  if (productoActual.tallas[idx].agotada) return;
  tallaActual = idx;
  document.getElementById('talla-sel').textContent = productoActual.tallas[idx].talla;
  document.querySelectorAll('.talla-btn').forEach((b, i) => {
    b.classList.toggle('seleccionada', i === idx);
  });
}

function cambiarQty(delta) {
  qtyModal = Math.max(1, Math.min(10, qtyModal + delta));
  document.getElementById('qty-modal').textContent = qtyModal;
}

// ============================================================
// AGREGAR AL CARRITO DESDE EL MODAL
// Guardamos la URL de la imagen en vez de la propiedad emoji vacía
// ============================================================
function agregarDesdeModal() {
  if (colorActual === null) {
    mostrarToast('⚠️ Selecciona un color');
    return;
  }
  if (tallaActual === null) {
    mostrarToast('⚠️ Selecciona una talla');
    return;
  }

  const p = productoActual;
  const color = p.colores[colorActual].nombre;
  const talla = p.tallas[tallaActual].talla;

  const clave = `${p.id}-${color}-${talla}`;
  const existente = carrito.find(i => i.clave === clave);

  if (existente) {
    existente.cantidad += qtyModal;
  } else {
    carrito.push({
      id: ++idCounter,
      clave,
      nombre: p.nombre,
      url: p.fotos[0].url, // Cambiado: guardamos la URL de la imagen
      fondo: p.fotos[0].fondo,
      precio: p.precio,
      meta: `${color} · Talla ${talla}`,
      cantidad: qtyModal,
    });
  }

  renderCarrito();
  animarBadge();
  mostrarToast(`✅ ${p.nombre} agregado (${qtyModal})`);
  cerrarModal();
}

function cerrarModal() {
  document.getElementById('modal').classList.remove('abierto');
  document.getElementById('overlay').classList.remove('visible');
  document.body.style.overflow = '';
}

// ============================================================
// RENDERIZAR CARRITO
// Modificado para pintar una etiqueta img en la miniatura de compra
// ============================================================
function renderCarrito() {
  guardarCarritoLS();
  const contenedor = document.getElementById('carrito-items');

  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  document.getElementById('total-valor').textContent = '$' + total.toLocaleString('es-CO');
  document.getElementById('carrito-count').textContent = carrito.reduce((s, i) => s + i.cantidad, 0);

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="carrito-vacio">
        <div class="empty-icon">🛍️</div>
        <p>Tu carrito está vacío.<br>¡Agrega productos para comenzar!</p>
      </div>`;
    return;
  }

  contenedor.innerHTML = carrito.map(item => `
    <div class="carrito-item">
      <div class="item-img" style="background:${item.fondo}">
        <img src="${item.url}" alt="${item.nombre}" style="width:100%; height:100%; object-fit:cover; border-radius:6px;">
      </div>
      <div class="item-info">
        <div class="item-nombre">${item.nombre}</div>
        <div class="item-meta">${item.meta}</div>
      </div>
      <div class="item-qty">
        <button class="qty-btn" onclick="cambiarCantidadCarrito(${item.id},-1)">−</button>
        <span class="qty-num-c">${item.cantidad}</span>
        <button class="qty-btn" onclick="cambiarCantidadCarrito(${item.id},+1)">+</button>
      </div>
      <span class="item-precio">$${(item.precio*item.cantidad).toLocaleString('es-CO')}</span>
      <button class="item-remove" onclick="eliminarItem(${item.id})">🗑️</button>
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

function eliminarItem(id) {
  carrito = carrito.filter(i => i.id !== id);
  renderCarrito();
}

function abrirCarrito() {
  document.getElementById('drawer-carrito').classList.add('abierto');
  document.getElementById('overlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function cerrarCarrito() {
  document.getElementById('drawer-carrito').classList.remove('abierto');
  if (!document.getElementById('modal').classList.contains('abierto')) {
    document.getElementById('overlay').classList.remove('visible');
    document.body.style.overflow = '';
  }
}

function animarBadge() {
  const badge = document.getElementById('carrito-count');
  badge.classList.remove('bounce');
  void badge.offsetWidth;
  badge.classList.add('bounce');
}

let toastTO;
function mostrarToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTO);
  toastTO = setTimeout(() => t.classList.remove('show'), 2400);
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (document.getElementById('modal').classList.contains('abierto')) cerrarModal();
  else cerrarCarrito();
});

// Inicialización
renderGrid(productos);
renderCarrito();
