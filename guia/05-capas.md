# Paso 05 · Separar en capas

Ahora `server.js` mezcla todo: rutas, validaciones, SQL y respuestas. Vamos a separarlo en **capas**, cada una con **una sola tarea**.

```
petición → ROUTER → CONTROLLER → SERVICE → MODEL → SQLite
```

| Capa | Su única tarea |
|---|---|
| **router** | decir qué función atiende cada ruta |
| **controller** | recibir la petición (`req`), llamar al service y responder (`res`) |
| **service** | la **lógica de negocio**: validar y decidir (¿está bien el dato? ¿existe?) |
| **model** | la tabla y **las consultas SQL**; no toma decisiones |

> **Regla para recordar:** si escribes un `if` sobre los datos, va en el **service**. El SQL va en el **model**.

> **¿Y si usara un ORM?** Con un ORM (Sequelize, Mongoose…) el model solo describe la tabla y el ORM escribe el SQL por ti. Como aquí no usamos ORM, el SQL lo escribimos nosotros y lo dejamos en el model, para no mezclarlo con la lógica del service.

## Estructura
```
practica/src/
├─ server.js
├─ db.js
├─ routes/notas.routes.js
├─ controllers/notas.controller.js
├─ services/notas.service.js
└─ models/notas.model.js
```

## `db.js`: abre la conexión
```js
import { DatabaseSync } from 'node:sqlite';

// Abre (o crea, si no existe) el archivo notas.db
const db = new DatabaseSync('notas.db');

export default db;
```

## Model: la tabla y el SQL
```js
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
```

## Service: la lógica
Si algo está mal, el service **lanza un error** (`throw`) con el código que corresponde (`400` o `404`).
```js
// SERVICE: la lógica de negocio (validar y decidir).
// No conoce req ni res, y no escribe SQL: le pide los datos al model.
import * as notasModel from '../models/notas.model.js';

export function listar() {
  return notasModel.obtenerTodas();
}

export function guardar(texto) {
  if (typeof texto !== 'string' || texto.trim() === '') {
    const error = new Error('El texto es obligatorio');
    error.status = 400;
    throw error;
  }
  return notasModel.guardar(texto.trim());
}

export function eliminar(id) {
  const nota = notasModel.obtenerPorId(id);
  if (!nota) {
    const error = new Error(`No existe una nota con id ${id}`);
    error.status = 404;
    throw error;
  }
  notasModel.eliminar(id);
}
```

## Controller: petición y respuesta
Atrapa el error del service con `try/catch` y lo responde con su código. Si el error no trae código, es un fallo inesperado y se responde `500`.
```js
// CONTROLLER: recibe la petición (req), llama al service y responde (res).
import * as notasService from '../services/notas.service.js';

export function listar(req, res) {
  const notas = notasService.listar();
  res.json(notas);
}

export function guardar(req, res) {
  try {
    const nota = notasService.guardar(req.body?.texto);
    res.status(201).json(nota);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}

export function eliminar(req, res) {
  try {
    notasService.eliminar(req.params.id);
    res.json({ mensaje: 'Nota eliminada' });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}
```

## Router: rutas → controller
```js
// ROUTER: qué controller atiende cada método + ruta.
import { Router } from 'express';
import * as notasController from '../controllers/notas.controller.js';

const router = Router();

router.get('/', notasController.listar);
router.post('/', notasController.guardar);
router.delete('/:id', notasController.eliminar);

export default router;
```
Las rutas son `'/'` y `'/:id'` porque el prefijo `/api/notas` se agrega en `server.js`.

## `server.js`: une todo
```js
import express from 'express';
import notasRouter from './routes/notas.routes.js';

const app = express();

app.use(express.json());  // convierte el JSON que llega en req.body

app.use('/api/notas', notasRouter);

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
```

## Pruébalo
Repite las pruebas del paso 04. Todo debe funcionar **igual que antes**: solo cambiamos la organización, no el comportamiento.
