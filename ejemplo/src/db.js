import { DatabaseSync } from 'node:sqlite';

// Abre (o crea, si no existe) el archivo notas.db
const db = new DatabaseSync('notas.db');

export default db;
