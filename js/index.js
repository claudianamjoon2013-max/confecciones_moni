document.addEventListener('DOMContentLoaded', () => {
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
navbar.classList.toggle('scrolled', window.scrollY > 40);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
if (hamburger && mobileMenu) {
hamburger.addEventListener('click', () => {
hamburger.classList.toggle('open');
mobileMenu.classList.toggle('open');
});
}

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(i) {
if (slides.length === 0) return;
slides.forEach(s => s.classList.remove('active'));
dots.forEach(d => d.classList.remove('active'));
slides[i].classList.add('active');
if (dots[i]) dots[i].classList.add('active');
currentSlide = i;
}

dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

const arrowLeft = document.querySelector('.slider-arrow.left');
const arrowRight = document.querySelector('.slider-arrow.right');

if (arrowLeft) {
arrowLeft.addEventListener('click', () => {
showSlide((currentSlide - 1 + slides.length) % slides.length);
});
}

if (arrowRight) {
arrowRight.addEventListener('click', () => {
showSlide((currentSlide + 1) % slides.length);
});
}

if (slides.length > 0) {
setInterval(() => showSlide((currentSlide + 1) % slides.length), 6000);
}

const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatOptions = document.querySelectorAll('.chat-option');

if (chatbotToggle) {
chatbotToggle.addEventListener('click', () => {
chatbotWindow.classList.add('activo');
});
}

if (chatbotClose) {
chatbotClose.addEventListener('click', () => {
chatbotWindow.classList.remove('activo');
});
}

const respuestasBot = {
precios: '💰 Nuestros precios varían según la prenda:\n• Vestidos: Desde $80,000 COP\n• Blusas: Desde $45,000 COP\n• Conjuntos: Desde $120,000 COP\n\n¿Te interesa alguna categoría en especial?',
tallas: '📏 Manejamos tabla de tallas estándar desde la S hasta la XL. También realizamos confecciones sobre medidas para un ajuste perfecto de tus prendas.',
envios: '🚚 Hacemos envíos nacionales a toda Colombia mediante Servientrega o Interrapidísimo. El costo del envío corre por cuenta del cliente y tarda entre 2 a 5 días hábiles.',
horario: '🕐 Nuestro horario de atención en el taller es:\nLunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 9:00 AM - 2:00 PM',
ubicacion: '📍 Nos encontramos ubicados en Medellín, Antioquia. Atendemos de forma virtual y presencial bajo cita previa en nuestro taller de confección.'
};

chatOptions.forEach(option => {
option.addEventListener('click', () => {
const respuestaKey = option.getAttribute('data-respuesta');
const textoPregunta = option.textContent;

const userMsg = document.createElement('div');
userMsg.className = 'chat-message user';
userMsg.innerHTML = `<div class="message-bubble">${textoPregunta}</div>`;
chatbotMessages.appendChild(userMsg);

setTimeout(() => {
const botMsg = document.createElement('div');
botMsg.className = 'chat-message bot';
botMsg.innerHTML = `<div class="message-bubble">${respuestasBot[respuestaKey] || 'Lo siento, no entiendo esa opción.'}</div>`;
chatbotMessages.appendChild(botMsg);
chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}, 1000);

chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
});
});

const chatbotInput = document.getElementById('chatbot-input-txt');
const chatbotEnviar = document.getElementById('chatbot-btn-enviar');

function enviarMensajeTexto() {
const texto = chatbotInput.value.trim();
if (texto === '') return;

const userMsg = document.createElement('div');
userMsg.className = 'chat-message user';
userMsg.innerHTML = `<div class="message-bubble">${texto}</div>`;
chatbotMessages.appendChild(userMsg);
chatbotInput.value = '';
chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

const textoLower = texto.toLowerCase();
let respuestaKey = null;
if (textoLower.includes('precio') || textoLower.includes('costo') || textoLower.includes('cuanto') || textoLower.includes('cuánto')) respuestaKey = 'precios';
else if (textoLower.includes('talla')) respuestaKey = 'tallas';
else if (textoLower.includes('envio') || textoLower.includes('envío') || textoLower.includes('domicilio')) respuestaKey = 'envios';
else if (textoLower.includes('horario') || textoLower.includes('hora') || textoLower.includes('abren') || textoLower.includes('cierran')) respuestaKey = 'horario';
else if (textoLower.includes('ubicacion') || textoLower.includes('ubicación') || textoLower.includes('direccion') || textoLower.includes('dirección') || textoLower.includes('donde') || textoLower.includes('dónde')) respuestaKey = 'ubicacion';

setTimeout(() => {
const botMsg = document.createElement('div');
botMsg.className = 'chat-message bot';
const respuestaTexto = respuestasBot[respuestaKey] || 'Gracias por tu mensaje 😊. Para una atención más precisa, usa una de las opciones de arriba o escríbenos directo por WhatsApp.';
botMsg.innerHTML = `<div class="message-bubble">${respuestaTexto}</div>`;
chatbotMessages.appendChild(botMsg);
chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}, 1000);
}

if (chatbotEnviar) {
chatbotEnviar.addEventListener('click', enviarMensajeTexto);
}
if (chatbotInput) {
chatbotInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter') enviarMensajeTexto();
});
}

















const modalAuth = document.getElementById('modal-auth');
const cardLogin = document.getElementById('auth-card-login');
const cardRegister = document.getElementById('auth-card-register');
const btnIrRegistro = document.getElementById('btn-ir-registro');
const btnIrLogin = document.getElementById('btn-ir-login');
const closeLogin = document.getElementById('modal-auth-close-login');
const closeRegister = document.getElementById('modal-auth-close-register');
const btnNavLogin = document.getElementById('navLoginBtn');
const btnMobLogin = document.getElementById('mobLoginBtn');

function verificarSesionCliente() {
const estaLogueado = localStorage.getItem('moni_user_logged') === 'true';
const nombreUsuario = localStorage.getItem('moni_user_name');
if (estaLogueado) {
if (btnNavLogin) btnNavLogin.innerHTML = `👤 ${nombreUsuario || 'Mi Cuenta'}`;
if (btnMobLogin) btnMobLogin.innerHTML = `👤 ${nombreUsuario || 'Mi Cuenta'}`;
const logoutFunc = (e) => {
e.preventDefault();
if (confirm('¿Deseas cerrar tu sesión actual?')) {
localStorage.clear();
window.location.reload();
}
};
if (btnNavLogin) btnNavLogin.addEventListener('click', logoutFunc);
if (btnMobLogin) btnMobLogin.addEventListener('click', logoutFunc);
}
}
verificarSesionCliente();

function abrirElModalDeEntrada(e) {
e.preventDefault();
if (localStorage.getItem('moni_user_logged') === 'true') return;
if (modalAuth) {
modalAuth.style.display = 'flex';
if (cardLogin) cardLogin.style.display = 'block';
if (cardRegister) cardRegister.style.display = 'none';
}
}

if (btnNavLogin) btnNavLogin.addEventListener('click', abrirElModalDeEntrada);
if (btnMobLogin) btnMobLogin.addEventListener('click', abrirElModalDeEntrada);

if (btnIrRegistro) {
btnIrRegistro.addEventListener('click', (e) => {
e.preventDefault();
if (cardLogin) cardLogin.style.display = 'none';
if (cardRegister) cardRegister.style.display = 'block';
});
}

if (btnIrLogin) {
btnIrLogin.addEventListener('click', (e) => {
e.preventDefault();
if (cardRegister) cardRegister.style.display = 'none';
if (cardLogin) cardLogin.style.display = 'block';
});
}

if (closeLogin && modalAuth) {
closeLogin.addEventListener('click', () => modalAuth.style.display = 'none');
}

if (closeRegister && modalAuth) {
closeRegister.addEventListener('click', () => modalAuth.style.display = 'none');
}

if (modalAuth) {
modalAuth.addEventListener('click', (e) => {
if (e.target === modalAuth) modalAuth.style.display = 'none';
});
}

const formLogin = document.getElementById('form-login');
const errorLogin = document.getElementById('auth-error');

if (formLogin) {
formLogin.addEventListener('submit', async (e) => {
e.preventDefault();
const correo = document.getElementById('email').value;
const password = document.getElementById('password').value;

try {
const respuesta = await fetch('../backend/login.php', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ correo, password })
});
const resultado = await respuesta.json();
if (resultado.status === 'success') {
localStorage.setItem('moni_user_logged', 'true');
localStorage.setItem('moni_user_role', resultado.user.rol || 'cliente');
localStorage.setItem('moni_user_name', resultado.user.nombre || 'Usuario');

if (resultado.user.rol === 'admin') {
window.location.href = 'panel.html';
} else {
alert('¡Sesión iniciada correctamente!');
if (modalAuth) modalAuth.style.display = 'none';
verificarSesionCliente();
window.location.reload();
}
} else {
if (errorLogin) {
errorLogin.textContent = resultado.message || 'Credenciales incorrectas';
errorLogin.style.color = 'red';
}
}
} catch (err) {
console.error(err);
if (errorLogin) {
errorLogin.textContent = 'Error de conexión con el servidor';
errorLogin.style.color = 'red';
}
}
});
}

const formRegistro = document.getElementById('form-registro-usuario');
const errorRegistro = document.getElementById('reg-auth-error');

if (formRegistro) {
formRegistro.addEventListener('submit', async (e) => {
e.preventDefault();
const nombre = document.getElementById('reg-nombre').value;
const correo = document.getElementById('reg-email').value;
const clave = document.getElementById('reg-password').value;

if (nombre.trim() === '' || correo.trim() === '' || clave.trim() === '') {
if (errorRegistro) {
errorRegistro.textContent = 'Por favor complete todos los datos';
errorRegistro.style.color = 'red';
}
return;
}

try {
const respuesta = await fetch('../backend/registro.php', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ nombre, correo, clave })
});
const resultado = await respuesta.json();
if (resultado.success) {
alert('¡Registro exitoso! Ya puedes ingresar con tus datos.');
formRegistro.reset();
if (errorRegistro) errorRegistro.textContent = '';
if (cardRegister) cardRegister.style.display = 'none';
if (cardLogin) cardLogin.style.display = 'block';
} else {
if (errorRegistro) {
errorRegistro.textContent = resultado.message || 'Error en el registro';
errorRegistro.style.color = 'red';
}
}
} catch (err) {
console.error(err);
if (errorRegistro) {
errorRegistro.textContent = 'Error en la red o base de datos';
errorRegistro.style.color = 'red';
}
}
});
}

const elementosReveal = document.querySelectorAll('.reveal');
if (elementosReveal.length > 0) {
const observador = new IntersectionObserver((entradas) => {
entradas.forEach((entrada) => {
if (entrada.isIntersecting) {
entrada.target.classList.add('visible');
observador.unobserve(entrada.target);
}
});
}, { threshold: 0.15 });

elementosReveal.forEach((el) => observador.observe(el));
}
});