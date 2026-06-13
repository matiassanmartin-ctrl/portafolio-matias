# 🚀 Portafolio Personal – Matías San Martín

Portafolio web interactivo desarrollado para la asignatura **Programación Web (IEI054)**.  
Incluye frontend con HTML, CSS y JavaScript, backend con Node.js + Express y persistencia en MySQL.

---

## 📋 Descripción

Portafolio personal que funciona como carta de presentación técnica. Permite navegar por distintas secciones, visualizar proyectos realizados y enviar un mensaje de contacto que queda registrado en una base de datos local.

**Características:**
- Navegación entre secciones sin recargar la página (SPA-like)
- Diseño responsivo adaptable a distintos tamaños de pantalla
- Validaciones de formulario en frontend y backend
- Alertas visuales personalizadas (éxito, error, info)
- Animaciones CSS al cambiar de sección y al interactuar con tarjetas
- Formulario de contacto conectado a Node.js + MySQL

---

## 🛠️ Tecnologías utilizadas

| Capa | Tecnología |
|------|-----------|
| Frontend | HTML5, CSS3, JavaScript (vanilla) |
| Backend  | Node.js, Express.js, CORS |
| Base de datos | MySQL (mysql2/promise) |
| Control de versiones | Git + GitHub |
| Editor | Visual Studio Code |

---

## 📁 Estructura del proyecto

```
portafolio-personal/
├── public/
│   ├── index.html          # Página principal
│   ├── css/
│   │   └── styles.css      # Estilos y responsividad
│   └── js/
│       └── app.js          # Navegación, validaciones, fetch
├── server.js               # Servidor Express + rutas API
├── db.js                   # Conexión MySQL (pool)
├── setup.sql               # Script para crear BD y tabla
├── package.json
└── README.md
```

---

## ⚙️ Instalación y ejecución

### Requisitos previos
- [Node.js](https://nodejs.org/) instalado
- [XAMPP](https://www.apachefriends.org/) (o Laragon) con MySQL activo
- Git instalado

### Paso 1: Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/portafolio-personal.git
cd portafolio-personal
```

### Paso 2: Instalar dependencias
```bash
npm install
```

### Paso 3: Crear la base de datos
Abrir **phpMyAdmin** (http://localhost/phpmyadmin) o la consola de MySQL y ejecutar:
```sql
-- Copiar y ejecutar el contenido de setup.sql
```
O desde la terminal:
```bash
mysql -u root -p < setup.sql
```

### Paso 4: Iniciar el servidor
```bash
npm start
```
El servidor queda disponible en **http://localhost:3000**

### Paso 5: Probar el proyecto
1. Abrir http://localhost:3000 en el navegador
2. Navegar por las secciones con el menú
3. Ir a **Contacto**, llenar el formulario y enviarlo
4. Verificar en MySQL que el registro fue guardado:
   ```sql
   USE portafolio_db;
   SELECT * FROM contactos;
   ```

---

## 🔌 API endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/contacto` | Recibe y guarda un mensaje de contacto |
| GET  | `/api/contactos` | Lista todos los mensajes guardados |

### Ejemplo de petición POST
```json
{
  "nombre": "Ana García",
  "email": "ana@ejemplo.com",
  "mensaje": "Hola Matías, me interesa tu perfil para prácticas."
}
```

### Respuesta exitosa
```json
{ "ok": true, "msg": "Mensaje guardado correctamente. ¡Gracias por escribir!" }
```

---

## 🗄️ Base de datos

```sql
CREATE TABLE contactos (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  nombre         VARCHAR(100) NOT NULL,
  email          VARCHAR(100) NOT NULL,
  mensaje        TEXT         NOT NULL,
  fecha_creacion TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);
```

---

## 👨‍💻 Autor

**Matías San Martín**  
Estudiante de Programación Web – IEI054  
Santiago, Chile

---

## 📌 Notas importantes

- Si MySQL tiene contraseña, actualizarla en `db.js` en el campo `password`.
- El servidor corre por defecto en el puerto `3000`.
- Todos los avances están registrados mediante commits en este repositorio.
