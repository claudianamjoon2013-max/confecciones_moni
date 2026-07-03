const URL_PRODUCTOS = '../backend/productos.php';
const URL_PEDIDOS = '../backend/pedidos.php';
const URL_LOGIN = '../backend/login.php';
const URL_USUARIOS = '../backend/usuarios.php';

let idProductoEdicion = null;
let todosLosProductos = [];
let todosLosPedidos = [];
let todosLosUsuarios = [];

document.getElementById('btnLogin').addEventListener('click', async () => {
const correo = document.getElementById('loginUser').value;
const password = document.getElementById('loginPass').value;

if (correo.trim() === '' || password.trim() === '') {
alert('Por favor digite sus credenciales');
return;
}

try {
const respuesta = await fetch(URL_LOGIN, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ correo, password })
});
const info = await respuesta.json();

if (info.status === 'success' && info.user && info.user.rol === 'admin') {
localStorage.setItem('moni_user_logged', 'true');
localStorage.setItem('moni_user_role', 'admin');
document.getElementById('loginScreen').style.display = 'none';
document.getElementById('adminPanel').style.display = 'flex';

consultarServidorBD();
} else if (info.status === 'success') {
alert('Esta cuenta no tiene permisos de administrador');
} else {
alert(info.message || 'Datos incorrectos');
}
} catch (error) {
console.error(error);
alert('Error de conexión con el servidor. Revisa que Apache y MySQL estén encendidos en XAMPP.');
}
});
document.getElementById('btnLogout').addEventListener('click', () => {
localStorage.removeItem('moni_user_logged');
document.getElementById('loginScreen').style.display = 'flex';
document.getElementById('adminPanel').style.display = 'none';
});

const secProd = document.getElementById('secProductos');
const secPed = document.getElementById('secPedidos');
const secUsu = document.getElementById('secUsuarios');
const navProd = document.getElementById('navProductos');
const navPed = document.getElementById('navPedidos');
const navUsu = document.getElementById('navUsuarios');

function mostrarSeccion(seccionActiva, navActivo) {
[secProd, secPed, secUsu].forEach(sec => sec.style.display = 'none');
[navProd, navPed, navUsu].forEach(nav => nav.classList.remove('active'));
seccionActiva.style.display = 'block';
navActivo.classList.add('active');
}

navProd.addEventListener('click', () => mostrarSeccion(secProd, navProd));
navPed.addEventListener('click', () => mostrarSeccion(secPed, navPed));
navUsu.addEventListener('click', () => {
mostrarSeccion(secUsu, navUsu);
consultarUsuariosBD();
});

document.getElementById('btnNuevoProd').addEventListener('click', () => {
idProductoEdicion = null;
document.getElementById('modalProdTitulo').textContent = 'Agregar nuevo producto';
document.getElementById('prodNombre').value = '';
document.getElementById('prodPrecio').value = '';
document.getElementById('prodImg').value = '';
document.getElementById('modalProd').style.display = 'flex';
});

document.getElementById('modalClose').addEventListener('click', () => document.getElementById('modalProd').style.display = 'none');
document.getElementById('modalCancelar').addEventListener('click', () => document.getElementById('modalProd').style.display = 'none');

async function consultarServidorBD() {
try {
const respuestaProd = await fetch(URL_PRODUCTOS + '?action=listar&t=' + new Date().getTime());
const listaProductos = await respuestaProd.json();
todosLosProductos = Array.isArray(listaProductos) ? listaProductos : (listaProductos.data || []);
dibujarTablaProductos(todosLosProductos);

const respuestaPed = await fetch(URL_PEDIDOS + '?action=listar&t=' + new Date().getTime());
const listaPedidos = await respuestaPed.json();
todosLosPedidos = Array.isArray(listaPedidos) ? listaPedidos : (listaPedidos.data || []);
dibujarTablaPedidos(todosLosPedidos);

calcularEstadisticasPanel();
} catch (err) {
console.error('Sincronizando con el servidor local...', err);
}
}

async function consultarUsuariosBD() {
try {
const respuesta = await fetch(URL_USUARIOS + '?t=' + new Date().getTime());
const lista = await respuesta.json();
todosLosUsuarios = Array.isArray(lista) ? lista : (lista.data || []);
dibujarTablaUsuarios(todosLosUsuarios);
} catch (err) {
console.error('Error al consultar usuarios:', err);
}
}

function dibujarTablaUsuarios(datos) {
const tabla = document.getElementById('tablaUsuarios');
if (!tabla) return;
tabla.innerHTML = '';

if (!datos || datos.length === 0) {
tabla.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--text-soft); padding:2rem;">No hay usuarios registrados en la tabla usuarios.</td></tr>';
return;
}

datos.forEach(u => {
const nombre = u.nombre_completo;
const correo = u.usuario_correo;
const rol = u.rol;
const fecha = u.fecha_registro;

const fila = document.createElement('tr');
fila.innerHTML = `
<td><strong>${nombre}</strong></td>
<td>${correo}</td>
<td><span style="background:${rol === 'admin' ? 'var(--female-light)' : '#eee'}; color:${rol === 'admin' ? 'var(--female-dark)' : '#555'}; padding:0.25rem 0.6rem; border-radius:20px; font-size:0.85rem; font-weight:600; text-transform:capitalize;">${rol}</span></td>
<td>${fecha}</td>
`;
tabla.appendChild(fila);
});
}

function calcularEstadisticasPanel() {
const totalVentas = todosLosPedidos.reduce((acc, p) => acc + (parseFloat(p.total) || 0), 0);
const totalNuevos = todosLosPedidos.filter(p => p.estado === 'nuevo' || p.estado === 'pendiente').length;
const totalProductos = todosLosProductos.length;

const contenedorStats = document.getElementById('indicadoresStats');
if (contenedorStats) {
contenedorStats.innerHTML = `
<div class="card-stat" style="background:#fff; padding:1.2rem; border-radius:10px; box-shadow:0 2px 5px rgba(0,0,0,0.05); flex:1; min-width:200px;">
<p style="font-size:0.85rem; color:var(--text-soft); margin:0;">💰 Total en Pedidos</p>
<h3 style="font-size:1.6rem; margin:0.4rem 0 0 0; color:var(--male);">$${totalVentas.toLocaleString()} COP</h3>
</div>
<div class="card-stat" style="background:#fff; padding:1.2rem; border-radius:10px; box-shadow:0 2px 5px rgba(0,0,0,0.05); flex:1; min-width:200px;">
<p style="font-size:0.85rem; color:var(--text-soft); margin:0;">📦 Pedidos Pendientes</p>
<h3 style="font-size:1.6rem; margin:0.4rem 0 0 0; color:var(--danger);">${totalNuevos} Nuevos</h3>
</div>
<div class="card-stat" style="background:#fff; padding:1.2rem; border-radius:10px; box-shadow:0 2px 5px rgba(0,0,0,0.05); flex:1; min-width:200px;">
<p style="font-size:0.85rem; color:var(--text-soft); margin:0;">👕 Prendas en Catálogo</p>
<h3 style="font-size:1.6rem; margin:0.4rem 0 0 0; color:#333;">${totalProductos} Items</h3>
</div>
`;
}
}

function dibujarTablaProductos(datos) {
const tabla = document.getElementById('tablaProductos');
if (!tabla) return;
tabla.innerHTML = '';

if (!datos || datos.length === 0) {
tabla.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-soft); padding:2rem;">No hay productos guardados en la tabla productos.</td></tr>';
return;
}

datos.forEach(p => {
const id = p.id;
const nombre = p.nombre;
const precio = p.precio;
const categoria = p.categoria;
const imagen = p.imagen || 'multimedia/default.jpg';

const fila = document.createElement('tr');
fila.innerHTML = `
<td><img src="${imagen}" width="45" height="45" style="object-fit:cover; border-radius:6px;" onerror="this.src='https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=80'"/></td>
<td><strong>${nombre}</strong></td>
<td><span style="background:var(--female-light); color:var(--female-dark); padding:0.25rem 0.6rem; border-radius:20px; font-size:0.85rem; font-weight:600; text-transform:capitalize;">${categoria}</span></td>
<td>$${parseFloat(precio).toLocaleString()} COP</td>
<td>
<button onclick="abrirEditorProducto(${id}, '${nombre}', '${categoria}', ${precio}, '${imagen}')" style="background:transparent; border:none; color:var(--male); cursor:pointer; font-weight:600; margin-right:1rem;">Editar</button>
<button onclick="ejecutarEliminarProducto(${id})" style="background:transparent; border:none; color:var(--danger); cursor:pointer; font-weight:600;">Eliminar</button>
</td>
`;
tabla.appendChild(fila);
});
}

function dibujarTablaPedidos(datos) {
const tabla = document.getElementById('tablaPedidos');
if (!tabla) return;
tabla.innerHTML = '';

if (!datos || datos.length === 0) {
tabla.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-soft); padding:2rem;">No han llegado pedidos a la tabla pedidos.</td></tr>';
return;
}

datos.forEach(p => {
const id = p.id;
const cliente = p.cliente;
const telefono = p.telefono;
const productosComprados = p.productos;
const total = p.total;
const estado = p.estado || 'nuevo';
const celularLimpio = telefono.replace(/[^0-9]/g, '');

const fila = document.createElement('tr');
fila.innerHTML = `
<td><strong>${cliente}</strong></td>
<td><a href="https://wa.me/57${celularLimpio}?text=Hola%20${encodeURIComponent(cliente)},%20recibimos%20tu%20pedido%20en%20Confecciones%20Moni" target="_blank" style="color:var(--male); text-decoration:underline; font-weight:600;">${telefono} 💬</a></td>
<td><p style="max-width:300px; white-space:normal; font-size:0.9rem; color:var(--text-soft); line-height:1.4; margin:0;">${productosComprados}</p></td>
<td><strong>$${parseFloat(total).toLocaleString()} COP</strong></td>
<td>
<select onchange="cambiarEstadoPedidoBD(${id}, this.value)" style="padding:0.4rem; border:1px solid var(--border); border-radius:6px; font-weight:600; cursor:pointer; color:${estado === 'nuevo' || estado === 'pendiente' ? 'var(--male)' : estado === 'proceso' ? 'var(--female)' : 'var(--success)'}">
<option value="nuevo" ${estado === 'nuevo' || estado === 'pendiente' ? 'selected' : ''}>🔵 Nuevo</option>
<option value="proceso" ${estado === 'proceso' ? 'selected' : ''}>💗 En proceso</option>
<option value="completado" ${estado === 'completado' ? 'selected' : ''}>🟢 Completado</option>
</select>
</td>
`;
tabla.appendChild(fila);
});
}

window.abrirEditorProducto = function(id, nombre, categoria, precio, imagen) {
idProductoEdicion = id;
document.getElementById('modalProdTitulo').textContent = 'Editar Producto';
document.getElementById('prodNombre').value = nombre;
document.getElementById('prodCat').value = categoria;
document.getElementById('prodPrecio').value = precio;
document.getElementById('prodImg').value = imagen;
document.getElementById('modalProd').style.display = 'flex';
};

document.getElementById('modalGuardar').addEventListener('click', async () => {
const nombre = document.getElementById('prodNombre').value;
const categoria = document.getElementById('prodCat').value;
const precio = document.getElementById('prodPrecio').value;
const imagen = document.getElementById('prodImg').value;

if (nombre.trim() === '' || precio.trim() === '') {
alert('Los campos Nombre y Precio son obligatorios.');
return;
}

const objetoProducto = { nombre, cat: categoria, precio, img: imagen, tallas: '', badge: '', estado: 'activo' };

if (idProductoEdicion !== null) {
objetoProducto.id = idProductoEdicion;
}

try {
await fetch(URL_PRODUCTOS, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(objetoProducto)
});
document.getElementById('modalProd').style.display = 'none';
idProductoEdicion = null;
consultarServidorBD();
} catch (err) {
console.error('Error al guardar producto:', err);
}
});

window.ejecutarEliminarProducto = async function(id) {
if (!confirm('¿Estás seguro de que deseas eliminar este producto permanentemente?')) return;
try {
await fetch(`${URL_PRODUCTOS}?id=${id}`, { method: 'DELETE' });
consultarServidorBD();
} catch (err) {
console.error('Error al borrar producto:', err);
}
};

window.cambiarEstadoPedidoBD = async function(id, nuevoEstado) {
try {
await fetch(URL_PEDIDOS + '?action=actualizar', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ id, estado: nuevoEstado })
});
consultarServidorBD();
} catch (err) {
console.error('Error al actualizar el estado del pedido:', err);
}
};

function filtrarProductos(busqueda) {
const filtrados = todosLosProductos.filter(p => p.nombre.toLowerCase().includes(busqueda.toLowerCase()) || p.categoria.toLowerCase().includes(busqueda.toLowerCase()));
dibujarTablaProductos(filtrados);
}

function filtrarPedidos(busqueda) {
const filtrados = todosLosPedidos.filter(p => p.cliente.toLowerCase().includes(busqueda.toLowerCase()) || p.productos.toLowerCase().includes(busqueda.toLowerCase()));
dibujarTablaPedidos(filtrados);
}

document.addEventListener('DOMContentLoaded', () => {
if (localStorage.getItem('moni_user_logged') === 'true') {
document.getElementById('loginScreen').style.display = 'none';
document.getElementById('adminPanel').style.display = 'flex';
consultarServidorBD();
}

const mainContent = document.querySelector('.main-content');
if (mainContent) {
const contenedorStats = document.createElement('div');
contenedorStats.id = 'indicadoresStats';
contenedorStats.style.display = 'flex';
contenedorStats.style.gap = '1rem';
contenedorStats.style.marginBottom = '1.5rem';
contenedorStats.style.flexWrap = 'wrap';
mainContent.insertBefore(contenedorStats, mainContent.firstChild);
}

const headerProd = document.querySelector('#secProductos .header-panel');
if (headerProd) {
const buscadorProd = document.createElement('input');
buscadorProd.type = 'text';
buscadorProd.placeholder = '🔍 Buscar prenda...';
buscadorProd.style.padding = '0.5rem';
buscadorProd.style.borderRadius = '6px';
buscadorProd.style.border = '1px solid var(--border)';
buscadorProd.style.marginRight = '1rem';
buscadorProd.addEventListener('input', (e) => filtrarProductos(e.target.value));
headerProd.insertBefore(buscadorProd, headerProd.lastChild);
}

const headerPed = document.querySelector('#secPedidos .header-panel');
if (headerPed) {
const buscadorPed = document.createElement('input');
buscadorPed.type = 'text';
buscadorPed.placeholder = '🔍 Buscar cliente o prenda...';
buscadorPed.style.padding = '0.5rem';
buscadorPed.style.borderRadius = '6px';
buscadorPed.style.border = '1px solid var(--border)';
buscadorPed.addEventListener('input', (e) => filtrarPedidos(e.target.value));
headerPed.appendChild(buscadorPed);
}

setInterval(() => {
if (localStorage.getItem('moni_user_logged') === 'true') {
consultarServidorBD();
if (secUsu.style.display === 'block') {
consultarUsuariosBD();
}
}
}, 6000);
});