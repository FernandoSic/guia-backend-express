# Paso 03 · Rutas: GET, POST y DELETE

Vamos a hacer una API de **notas**. Por ahora las guardamos en un arreglo; en el paso 04 pasarán a una base de datos.

Reemplaza `src/server.js`:
```js
import express from 'express';

const app = express();
app.use(express.json()); // lee el JSON que manda el cliente y lo deja en req.body

let notas = [];
let siguienteId = 1;

// Leer todas
app.get('/api/notas', (req, res) => {
  res.json(notas);
});

// Guardar una
app.post('/api/notas', (req, res) => {
  const texto = req.body?.texto; // ?. evita que falle si no llega cuerpo
  if (typeof texto !== 'string' || texto.trim() === '') {
    return res.status(400).json({ error: 'El texto es obligatorio' });
  }
  const nota = { id: siguienteId++, texto: texto.trim() };
  notas.push(nota);
  res.status(201).json(nota);
});

// Borrar una
app.delete('/api/notas/:id', (req, res) => {
  const id = Number(req.params.id); // :id llega como texto ('3'); lo pasamos a número
  const nota = notas.find((n) => n.id === id);
  if (!nota) {
    return res.status(404).json({ error: `No existe una nota con id ${req.params.id}` });
  }
  notas = notas.filter((n) => n.id !== id);
  res.json({ mensaje: 'Nota eliminada' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
```

## Ideas clave
- **`req.body`**: los datos que el cliente manda en el `POST`.
- **`req.params.id`**: el valor de `:id` en la ruta. Si llega `/api/notas/3`, entonces `req.params.id` es `'3'`. Llega como **texto**; por eso usamos `Number(...)`.
- **Valida siempre** lo que manda el cliente. Si está mal → `400`. Si no existe → `404`.
- `return res.status(...)` corta la función para no responder dos veces.

## Pruébalo
El navegador solo hace `GET`. Para `POST` y `DELETE` usa la extensión **Thunder Client** de VS Code o `curl` en **Git Bash**:
```bash
curl -X POST http://localhost:3000/api/notas -H "Content-Type: application/json" -d '{"texto":"Comprar pan"}'
curl -X POST http://localhost:3000/api/notas -H "Content-Type: application/json" -d '{}'
curl -X DELETE http://localhost:3000/api/notas/1
```
Mira la lista en <http://localhost:3000/api/notas>.

Guarda cualquier cambio en `server.js` y vuelve a ver la lista: **las notas desaparecieron**, porque el arreglo vive en memoria. Lo resolvemos en el paso 04.
