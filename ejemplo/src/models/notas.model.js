// MODEL: el esquema de la tabla y todas las consultas SQL.
// No toma decisiones; solo lee y escribe en la base de datos.
import db from '../db.js';

db.exec(`
  CREATE TABLE IF NOT EXISTS notas (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    texto TEXT NOT NULL,
    fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

export function obtenerTodas() {
  return db.prepare('SELECT * FROM notas ORDER BY id DESC').all();
}

export function obtenerPorId(id) {
  return db.prepare('SELECT * FROM notas WHERE id = ?').get(id);
}

export function guardar(texto) {
  const resultado = db.prepare('INSERT INTO notas (texto) VALUES (?)').run(texto);
  return obtenerPorId(resultado.lastInsertRowid);
}

export function eliminar(id) {
  db.prepare('DELETE FROM notas WHERE id = ?').run(id);
}
