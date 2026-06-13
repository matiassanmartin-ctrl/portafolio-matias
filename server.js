// server.js  –  Backend Node.js + Express  –  Portafolio Matías San Martín
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const db      = require('./db');

const app  = express();
const PORT = 3000;

// ── Middleware ─────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Sirve el frontend desde la carpeta public/
app.use(express.static(path.join(__dirname, 'public')));


// ── POST /api/contacto  ────────────────────────────────
// Recibe { nombre, email, mensaje } y los guarda en MySQL
app.post('/api/contacto', async (req, res) => {
  try {
    const { nombre, email, mensaje } = req.body;

    // Validación en el backend (independiente del frontend)
    if (!nombre || nombre.trim().length < 3) {
      return res.status(400).json({ ok: false, msg: 'Nombre inválido (mínimo 3 caracteres).' });
    }

    const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !reEmail.test(email.trim())) {
      return res.status(400).json({ ok: false, msg: 'Correo electrónico inválido.' });
    }

    if (!mensaje || mensaje.trim().length < 10) {
      return res.status(400).json({ ok: false, msg: 'Mensaje demasiado corto (mínimo 10 caracteres).' });
    }

    // Inserción en la base de datos
    await db.execute(
      'INSERT INTO contactos (nombre, email, mensaje) VALUES (?, ?, ?)',
      [nombre.trim(), email.trim(), mensaje.trim()]
    );

    res.json({ ok: true, msg: 'Mensaje guardado correctamente. ¡Gracias por escribir!' });

  } catch (error) {
    console.error('Error en POST /api/contacto:', error.message);
    res.status(500).json({ ok: false, msg: 'Error interno del servidor. Intenta más tarde.' });
  }
});


// ── GET /api/contactos  (utilidad de revisión) ─────────
// Devuelve todos los mensajes guardados (para verificar en clase)
app.get('/api/contactos', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, nombre, email, mensaje, fecha_creacion FROM contactos ORDER BY id DESC'
    );
    res.json({ ok: true, total: rows.length, contactos: rows });
  } catch (error) {
    console.error('Error en GET /api/contactos:', error.message);
    res.status(500).json({ ok: false, msg: 'Error al consultar registros.' });
  }
});


// ── Fallback: cualquier otra ruta sirve index.html ─────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// ── Iniciar servidor ───────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`   Frontend: http://localhost:${PORT}`);
  console.log(`   API POST: http://localhost:${PORT}/api/contacto`);
  console.log(`   API GET:  http://localhost:${PORT}/api/contactos\n`);
});
