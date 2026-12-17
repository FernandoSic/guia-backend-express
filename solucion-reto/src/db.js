import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('numeros.db');

export default db;
