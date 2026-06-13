/* =====================================================
   app.js  –  Portafolio Matías San Martín
   Incluye: navegación, alertas, validaciones,
            animaciones y envío fetch al backend.
   ===================================================== */

// ── 1. NAVEGACIÓN ENTRE SECCIONES ──────────────────────
const links = document.querySelectorAll('[data-page]');
const pages = document.querySelectorAll('.page');

function irA(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  links.forEach(l => l.classList.remove('active-link'));

  const target = document.getElementById(pageId);
  if (target) target.classList.add('active');

  const activeLink = document.querySelector(`[data-page="${pageId}"]`);
  if (activeLink) activeLink.classList.add('active-link');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    irA(link.dataset.page);
  });
});

// Activa el primer enlace (Inicio) al cargar
document.querySelector('[data-page="inicio"]').classList.add('active-link');


// ── 2. ANIMACIÓN EN TARJETAS DE PROYECTOS ──────────────
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('destacada'));
  card.addEventListener('mouseleave', () => card.classList.remove('destacada'));
});


// ── 3. ALERTAS PERSONALIZADAS ──────────────────────────
/**
 * @param {string} mensaje  - Texto que se mostrará
 * @param {'exito'|'error'|'info'} tipo
 * @param {number} [duracion=3500] - ms antes de ocultarse
 */
function mostrarAlerta(mensaje, tipo = 'info', duracion = 3500) {
  const alerta = document.getElementById('alerta');
  alerta.textContent = mensaje;
  alerta.className = `alerta ${tipo} visible`;

  clearTimeout(alerta._timer);
  alerta._timer = setTimeout(() => {
    alerta.classList.remove('visible');
  }, duracion);
}


// ── 4. VALIDACIONES DEL FORMULARIO ────────────────────
function validarCampo(campo, condicion, mensajeError) {
  if (!condicion) {
    campo.classList.add('input-error');
    campo.classList.remove('input-ok');
    mostrarAlerta(mensajeError, 'error');
    campo.focus();
    return false;
  }
  campo.classList.remove('input-error');
  campo.classList.add('input-ok');
  return true;
}

function limpiarClases(...campos) {
  campos.forEach(c => c.classList.remove('input-error', 'input-ok'));
}


// ── 5. ENVÍO DEL FORMULARIO CON fetch ─────────────────
const form = document.getElementById('contactForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const campoNombre  = document.getElementById('nombre');
  const campoEmail   = document.getElementById('email');
  const campoMensaje = document.getElementById('mensaje');

  const nombre  = campoNombre.value.trim();
  const email   = campoEmail.value.trim();
  const mensaje = campoMensaje.value.trim();

  // Limpiar estado visual previo
  limpiarClases(campoNombre, campoEmail, campoMensaje);

  // Validaciones (se detienen en el primer error)
  if (!validarCampo(campoNombre,  nombre.length >= 3,
      'El nombre debe tener al menos 3 caracteres.')) return;

  const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!validarCampo(campoEmail, reEmail.test(email),
      'Ingresa un correo electrónico válido.')) return;

  if (!validarCampo(campoMensaje, mensaje.length >= 10,
      'El mensaje debe tener al menos 10 caracteres.')) return;

  // Deshabilitar botón para evitar doble envío
  const btnEnviar = form.querySelector('button[type="submit"]');
  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando…';

  try {
    const respuesta = await fetch('/api/contacto', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ nombre, email, mensaje })
    });

    const data = await respuesta.json();

    if (data.ok) {
      mostrarAlerta('✅ ' + data.msg, 'exito', 5000);
      form.reset();
      limpiarClases(campoNombre, campoEmail, campoMensaje);
    } else {
      mostrarAlerta('⚠️ ' + data.msg, 'error');
    }
  } catch (err) {
    mostrarAlerta('❌ No se pudo conectar con el servidor. Verifica que esté activo.', 'error', 6000);
    console.error('Error fetch:', err);
  } finally {
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Enviar mensaje ✉️';
  }
});


// ── 6. ANIMACIÓN EXTRA: SKILL ITEMS ───────────────────
const skillItems = document.querySelectorAll('.skill-item');

skillItems.forEach((item, idx) => {
  item.style.animationDelay = `${idx * 0.05}s`;
});


// ── 7. RESALTAR ENLACE ACTIVO AL INICIAR ──────────────
document.addEventListener('DOMContentLoaded', () => {
  const primera = document.querySelector('.page.active');
  if (primera) {
    const id = primera.id;
    const link = document.querySelector(`[data-page="${id}"]`);
    if (link) link.classList.add('active-link');
  }
});
