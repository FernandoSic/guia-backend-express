# Paso 04 · Guardar en SQLite (sin ORM)

- **SQLite** guarda la base de datos en **un solo archivo** (`notas.db`).
- Usamos **`node:sqlite`**, que ya viene con Node 22.13 o superior. No hay que instalar nada.
- **Sin ORM** significa que escribimos el SQL a mano, para aprender cómo funciona.

## Lo que vas a usar
| Código | Para qué |
|---|---|
| `db.exec(sql)` | crear la tabla |
| `db.prepare(sql).all(...)` | `SELECT` que devuelve varias filas (un arreglo) |
| `db.prepare(sql).get(...)` | `SELECT` que devuelve una fila (o `undefined`) |
| `db.prepare(sql).run(...)` | `INSERT` o `DELETE`; devuelve `lastInsertRowid`, el id que se acaba de crear |

## Código
Reemplaza `src/server.js`:
```js
import express from 'express';
import { DatabaseSync } from 'node:sqlite';

const app = express();
app.use(express.json());

const db = new DatabaseSync('notas.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS notas (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    texto TEXT NOT NULL,
    fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

app.get('/api/notas', (req, res) => {
  const notas = db.prepare('SELECT * FROM notas ORDER BY id DESC').all();
  res.json(notas);
});

app.post('/api/notas', (req, res) => {
  const texto = req.body?.texto;
  if (typeof texto !== 'string' || texto.trim() === '') {
    return res.status(400).json({ error: 'El texto es obligatorio' });
  }
  // El ? se llena con el valor por separado (ver "¿Por qué el ?" más abajo)
  const resultado = db.prepare('INSERT INTO notas (texto) VALUES (?)').run(texto.trim());
  // lastInsertRowid = el id que SQLite le acaba de asignar
  const nota = db.prepare('SELECT * FROM notas WHERE id = ?').get(resultado.lastInsertRowid);
  res.status(201).json(nota);
});

app.delete('/api/notas/:id', (req, res) => {
  const nota = db.prepare('SELECT * FROM notas WHERE id = ?').get(req.params.id);
  if (!nota) {
    return res.status(404).json({ error: `No existe una nota con id ${req.params.id}` });
  }
  db.prepare('DELETE FROM notas WHERE id = ?').run(req.params.id);
  res.json({ mensaje: 'Nota eliminada' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
```
- `AUTOINCREMENT`: SQLite numera las filas solo.
- `DEFAULT CURRENT_TIMESTAMP`: guarda la fecha automáticamente (en hora UTC).
- `ORDER BY id DESC`: las notas más nuevas salen primero.

## ¿Por qué el `?`? (consultas parametrizadas)
Podrías pensar en pegar el valor directamente en el SQL:
```js
// ❌ NUNCA
db.prepare(`SELECT * FROM notas WHERE texto = '${texto}'`).all();
```
Si alguien manda como texto `' OR '1'='1`, el SQL queda así:
```sql
SELECT * FROM notas WHERE texto = '' OR '1'='1'
```
Como `'1'='1'` siempre es verdadero, la consulta devuelve **todas** las notas. Esto se llama **inyección SQL**: el usuario logró meter su propio código en tu consulta.

```js
// ✅ SIEMPRE
db.prepare('SELECT * FROM notas WHERE texto = ?').all(texto);
```
Con `?`, el SQL y el dato viajan **por separado**. SQLite trata lo que va en el `?` **siempre como dato**, nunca como código.

> **Regla:** todo valor que venga del cliente (`req.body`, `req.params`) va en un `?`.

## Pruébalo
1. Guarda dos o tres notas con `POST`.
2. Detén el servidor (`Ctrl + C`) y vuelve a iniciarlo.
3. Abre <http://localhost:3000/api/notas>: **las notas siguen ahí**.
4. Apareció el archivo `notas.db`. Puedes verlo con la extensión **SQLite Viewer** de VS Code.
