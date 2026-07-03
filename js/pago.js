/* ═══════════════════════════════════════════
   CONFECCIONES MONI — pago.js
═══════════════════════════════════════════ */

const URL_PEDIDOS = '../backend/pedidos.php';
const ENVIO = 0; // envío gratis por ahora

const carrito = JSON.parse(localStorage.getItem('moni_carrito') || '[]');
const wrap = document.getElementById('pago-wrap');

function formatoPrecio(n) {
  return '$' + Math.round(n).toLocaleString('es-CO');
}

/* ============================================================
   RENDER: CARRITO VACÍO
============================================================ */
function renderVacio() {
  wrap.innerHTML = `
    <div class="pago-vacio">
      <div class="icono">🛍️</div>
      <h2>Tu carrito está vacío</h2>
      <p>Agrega algunos productos antes de pasar a pagar.</p>
      <a href="index.html">Ir al catálogo</a>
    </div>
  `;
}

/* ============================================================
   RENDER: FORMULARIO + RESUMEN
============================================================ */
function renderCheckout() {
  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const cantidadTotal = carrito.reduce((s, i) => s + i.cantidad, 0);

  wrap.innerHTML = `
    <div class="pago-titulo">Finalizar compra</div>
    <div class="pago-subtitulo">Revisa tu pedido y completa tus datos de envío.</div>

    <div class="pago-grid">
      <div class="card">
        <h2>Datos de envío y pago</h2>
        <form id="form-pago" novalidate>

          <div class="form-group" id="grupo-nombre">
            <label for="nombre">Nombre completo</label>
            <input type="text" id="nombre" name="nombre" placeholder="Ej: Laura Gómez" />
            <span class="error-msg">Escribe tu nombre completo.</span>
          </div>

          <div class="form-row">
            <div class="form-group" id="grupo-telefono">
              <label for="telefono">Teléfono</label>
              <input type="tel" id="telefono" name="telefono" placeholder="Ej: 3001234567" />
              <span class="error-msg">Escribe un teléfono válido.</span>
            </div>
            <div class="form-group" id="grupo-ciudad">
              <label for="ciudad">Ciudad</label>
              <input type="text" id="ciudad" name="ciudad" placeholder="Ej: Medellín" />
              <span class="error-msg">Escribe tu ciudad.</span>
            </div>
          </div>

          <div class="form-group" id="grupo-direccion">
            <label for="direccion">Dirección de envío</label>
            <input type="text" id="direccion" name="direccion" placeholder="Calle, número, barrio..." />
            <span class="error-msg">Escribe tu dirección.</span>
          </div>

          <div class="form-group">
            <label>Método de pago</label>
            <div class="metodo-pago-lista">
              <label class="metodo-pago-opcion">
                <input type="radio" name="metodo_pago" value="contraentrega" checked>
                💵 Pago contraentrega
              </label>
              <label class="metodo-pago-opcion">
                <input type="radio" name="metodo_pago" value="transferencia">
                🏦 Transferencia bancaria
              </label>
              <label class="metodo-pago-opcion">
                <input type="radio" name="metodo_pago" value="nequi_daviplata">
                📱 Nequi / Daviplata
              </label>
            </div>
          </div>

          <button type="submit" class="btn-confirmar" id="btn-confirmar">
            Confirmar pedido · ${formatoPrecio(total)}
          </button>
        </form>
      </div>

      <div class="card">
        <h2>Tu pedido (${cantidadTotal})</h2>
        <div id="resumen-items">
          ${carrito.map(item => `
            <div class="resumen-item">
              <img src="${item.url || ''}" alt="${item.nombre}" style="background:${item.fondo || '#F6F6F8'}">
              <div class="resumen-info">
                <div class="resumen-nombre">${item.nombre}</div>
                ${item.meta ? `<div class="resumen-meta">${item.meta}</div>` : ''}
                <div class="resumen-qty">Cantidad: ${item.cantidad}</div>
              </div>
              <div class="resumen-precio">${formatoPrecio(item.precio * item.cantidad)}</div>
            </div>
          `).join('')}
        </div>

        <div class="resumen-totales">
          <div class="resumen-fila">
            <span>Subtotal</span>
            <span>${formatoPrecio(total)}</span>
          </div>
          <div class="resumen-fila">
            <span>Envío</span>
            <span>${ENVIO === 0 ? 'Gratis' : formatoPrecio(ENVIO)}</span>
          </div>
          <div class="resumen-fila total">
            <span>Total</span>
            <span>${formatoPrecio(total + ENVIO)}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('form-pago').addEventListener('submit', enviarPedido);
}

/* ============================================================
   VALIDACIÓN
============================================================ */
function validarCampo(id, esValido) {
  const grupo = document.getElementById(`grupo-${id}`);
  grupo.classList.toggle('invalid', !esValido);
  return esValido;
}

function validarFormulario(datos) {
  let ok = true;
  if (!validarCampo('nombre', datos.nombre.trim().length >= 3)) ok = false;
  if (!validarCampo('telefono', /^[0-9+\s]{7,15}$/.test(datos.telefono.trim()))) ok = false;
  if (!validarCampo('ciudad', datos.ciudad.trim().length >= 2)) ok = false;
  if (!validarCampo('direccion', datos.direccion.trim().length >= 5)) ok = false;
  return ok;
}

/* ============================================================
   ENVIAR PEDIDO AL BACKEND
============================================================ */
async function enviarPedido(e) {
  e.preventDefault();
  const form = e.target;

  const datos = {
    nombre: form.nombre.value,
    telefono: form.telefono.value,
    ciudad: form.ciudad.value,
    direccion: form.direccion.value,
    metodo_pago: form.metodo_pago.value,
  };

  if (!validarFormulario(datos)) {
    mostrarToast('⚠️ Revisa los campos marcados en rojo');
    return;
  }

  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const resumenProductos = carrito
    .map(i => `${i.nombre}${i.meta ? ' (' + i.meta + ')' : ''} x${i.cantidad}`)
    .join(', ');

  const btn = document.getElementById('btn-confirmar');
  btn.disabled = true;
  btn.textContent = 'Enviando pedido...';

  try {
    const res = await fetch(URL_PEDIDOS + '?action=crear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cliente: datos.nombre.trim(),
        tel: datos.telefono.trim(),
        direccion: `${datos.direccion.trim()}, ${datos.ciudad.trim()}`,
        productos: resumenProductos,
        metodo_pago: datos.metodo_pago,
        total: total,
        estado: 'nuevo',
      }),
    });

    const data = await res.json();

    if (data.status === 'success') {
      localStorage.removeItem('moni_carrito');
      renderConfirmacion(data.id, total);
    } else {
      mostrarToast('❌ ' + (data.message || 'No se pudo registrar el pedido'));
      btn.disabled = false;
      btn.textContent = `Confirmar pedido · ${formatoPrecio(total)}`;
    }
  } catch (err) {
    mostrarToast('❌ No se pudo conectar con el servidor');
    btn.disabled = false;
    btn.textContent = `Confirmar pedido · ${formatoPrecio(total)}`;
  }
}

/* ============================================================
   RENDER: CONFIRMACIÓN
============================================================ */
function renderConfirmacion(idPedido, total) {
  wrap.innerHTML = `
    <div class="pago-confirmado">
      <div class="icono">✓</div>
      <h1>¡Pedido confirmado!</h1>
      <p>Gracias por tu compra. Te contactaremos pronto para coordinar la entrega.</p>
      <div class="num-pedido">Pedido #${idPedido} · ${formatoPrecio(total)}</div>
      <br>
      <a href="index.html">Volver al inicio</a>
    </div>
  `;
}

/* ============================================================
   TOAST
============================================================ */
let toastTO;
function mostrarToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTO);
  toastTO = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ============================================================
   INICIALIZACIÓN
============================================================ */
if (carrito.length === 0) {
  renderVacio();
} else {
  renderCheckout();
}
