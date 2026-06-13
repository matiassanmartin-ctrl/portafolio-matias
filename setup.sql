-- =====================================================
--  setup.sql  –  Base de datos para portafolio
--  Ejecutar en phpMyAdmin o consola MySQL
-- =====================================================

-- 1. Crear base de datos
CREATE DATABASE IF NOT EXISTS portafolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portafolio_db;

-- 2. Crear tabla de contactos
CREATE TABLE IF NOT EXISTS contactos (
  id              INT           AUTO_INCREMENT PRIMARY KEY,
  nombre          VARCHAR(100)  NOT NULL,
  email           VARCHAR(100)  NOT NULL,
  mensaje         TEXT          NOT NULL,
  fecha_creacion  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- 3. Verificar creación
SELECT 'Tabla contactos creada correctamente.' AS resultado;
DESCRIBE contactos;
