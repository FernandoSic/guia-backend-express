// CONEXIÓN: abre la base de datos una sola vez y la comparte con los models.
import { DatabaseSync } from 'node:sqlite';

// Crea el archivo notas.db (si no existe) en la carpeta donde ejecutas `npm run dev`
const db = new DatabaseSync('notas.db');

export default db;
