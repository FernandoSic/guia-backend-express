import db from '../db.js';

db.exec(`
  CREATE TABLE IF NOT EXISTS numeros (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    valor INTEGER NOT NULL,
    fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

export function obtenerTodos() {
  return db.prepare('SELECT * FROM numeros ORDER BY id DESC').all();
}

export function obtenerPorId(id) {
  return db.prepare('SELECT * FROM numeros WHERE id = ?').get(id);
}

export function guardar(valor) {
  const resultado = db.prepare('INSERT INTO numeros (valor) VALUES (?)').run(valor);
  return obtenerPorId(resultado.lastInsertRowid);
}

export function eliminar(id) {
  db.prepare('DELETE FROM numeros WHERE id = ?').run(id);
}
