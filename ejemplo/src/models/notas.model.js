// MODEL: el esquema de la tabla y todas las consultas SQL.
// No valida ni decide nada: solo lee y escribe en la base de datos.
// Lo usa el service.
import db from '../db.js';

// Se ejecuta una vez al iniciar el servidor.
// IF NOT EXISTS: si la tabla ya existe, no hace nada (no la borra ni da error).
db.exec(`
  CREATE TABLE IF NOT EXISTS notas (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    texto TEXT NOT NULL,
    fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

// .all() → arreglo con todas las filas ([] si no hay ninguna)
export function obtenerTodas() {
  return db.prepare('SELECT * FROM notas ORDER BY id DESC').all(); // DESC: las más nuevas primero
}

// .get() → una sola fila, o undefined si no existe
export function obtenerPorId(id) {
  return db.prepare('SELECT * FROM notas WHERE id = ?').get(id);
}

// .run() → para INSERT, UPDATE y DELETE (no devuelve filas)
export function guardar(texto) {
  // El ? se llena con `texto` por separado: SQLite lo trata como dato, nunca como código.
  // Así se evita la inyección SQL. Nunca pegues el valor dentro del texto del SQL.
  const resultado = db.prepare('INSERT INTO notas (texto) VALUES (?)').run(texto);
  // lastInsertRowid = el id que SQLite le acaba de asignar a la nota
  return obtenerPorId(resultado.lastInsertRowid);
}

export function eliminar(id) {
  db.prepare('DELETE FROM notas WHERE id = ?').run(id);
}
