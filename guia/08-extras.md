# Paso 08 · Extras (para conocer)

No necesitas esto para el reto, pero lo verás en casi cualquier backend. Cada tema va con una explicación corta y un ejemplo mínimo sobre la API de notas.

## 1. Actualizar: `PUT` y `PATCH`
- **`PUT`** reemplaza el registro completo.
- **`PATCH`** cambia solo algunos campos.

Con una sola columna (`texto`) dan lo mismo. Usamos `PUT`:

```js
// model
export function actualizar(id, texto) {
  db.prepare('UPDATE notas SET texto = ? WHERE id = ?').run(texto, id);
  return obtenerPorId(id);
}

// service: mismas validaciones que guardar y eliminar
export function actualizar(id, texto) {
  if (typeof texto !== 'string' || texto.trim() === '') {
    const error = new Error('El texto es obligatorio');
    error.status = 400;
    throw error;
  }
  if (!notasModel.obtenerPorId(id)) {
    const error = new Error(`No existe una nota con id ${id}`);
    error.status = 404;
    throw error;
  }
  return notasModel.actualizar(id, texto.trim());
}

// controller
export function actualizar(req, res) {
  try {
    const nota = notasService.actualizar(req.params.id, req.body?.texto);
    res.json(nota);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}

// router
router.put('/:id', notasController.actualizar);
```
Los `?` se llenan **en orden**: el primero con `texto` y el segundo con `id`.

## 2. Filtros en la URL: `req.query`
Lo que va después del `?` en la URL es la **query string**: `/api/notas?limite=5`. Sirve para filtrar, ordenar o paginar sin crear otra ruta.

```js
// controller
const notas = notasService.listar(req.query.limite); // '5' (llega como texto)

// service
export function listar(limite) {
  if (limite === undefined) return notasModel.obtenerTodas();
  return notasModel.obtenerUltimas(Number(limite));
}

// model
export function obtenerUltimas(limite) {
  return db.prepare('SELECT * FROM notas ORDER BY id DESC LIMIT ?').all(limite);
}
```
| Usa | Cuando |
|---|---|
| `req.params` (`/notas/3`) | identificas **un** recurso |
| `req.query` (`/notas?limite=5`) | filtras u ordenas una **lista** |
| `req.body` | mandas datos para crear o modificar |

## 3. Middlewares
Un **middleware** es una función que se ejecuta **antes** de llegar a la ruta. Ya usaste dos: `cors()` y `express.json()`.

Uno propio, que anota cada petición en la terminal:
```js
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next(); // "sigue con lo que toca"; sin next() la petición se queda colgada
});
```
Express ejecuta los `app.use` **en el orden en que los escribes**.

## 4. Ruta 404 y manejador central de errores
**Ruta no encontrada.** Va al final, después de todos los routers. Si ninguna ruta coincidió, la petición llega aquí:
```js
app.use((req, res) => {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.url}` });
});
```

**Manejador central de errores.** En vez de repetir `try/catch` en cada controller, Express 5 atrapa cualquier `throw` y lo manda a un middleware especial con **4 parámetros**:
```js
// server.js, al final de todo
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({ error: error.message });
});

// el controller queda sin try/catch
export function guardar(req, res) {
  const nota = notasService.guardar(req.body?.texto);
  res.status(201).json(nota);
}
```
Así el manejo de errores está escrito **una sola vez**.

## 5. Variables de entorno (`.env`)
Hay datos que no deben quedar fijos en el código: el puerto, contraseñas, claves de APIs. Se ponen en un archivo `.env`, que **no se sube** a GitHub (agrégalo a `.gitignore`):
```
PORT=4000
DB_FILE=notas.db
```
Node lo lee solo con `--env-file`. En `package.json`:
```json
"dev": "node --watch --env-file=.env src/server.js"
```
Y en el código se usa `process.env`:
```js
const PUERTO = process.env.PORT || 3000; // si no hay .env, usa 3000
app.listen(PUERTO);
```
Se acostumbra subir un `.env.example` con los nombres de las variables, sin los valores secretos.

## 6. Buenas prácticas REST
**Rutas con sustantivos en plural.** El método ya dice la acción.

| ✅ Bien | ❌ Evitar |
|---|---|
| `GET /api/notas` | `GET /api/obtenerNotas` |
| `POST /api/notas` | `POST /api/crearNota` |
| `DELETE /api/notas/3` | `GET /api/borrarNota?id=3` |

**Códigos HTTP comunes:**
| Código | Cuándo |
|---|---|
| 200 OK | todo bien (con datos) |
| 201 Created | se creó algo |
| 204 No Content | todo bien, sin nada que devolver (a veces se usa en `DELETE`) |
| 400 Bad Request | datos inválidos |
| 401 Unauthorized | no iniciaste sesión |
| 403 Forbidden | iniciaste sesión, pero no tienes permiso |
| 404 Not Found | no existe |
| 500 Internal Server Error | falló el servidor (un bug) |

**`async/await` con otras bases de datos.** `node:sqlite` es **síncrono**: la consulta termina antes de pasar a la siguiente línea. Las bases que corren en otro servidor, como PostgreSQL o MySQL, son **asíncronas**, porque hay que esperar la red. Por eso, con ellas verás `await`:
```js
const notas = await db.query('SELECT * FROM notas'); // ejemplo con otra librería
```

**ORM.** Librerías como **Prisma**, **Sequelize** o **Mongoose** (para MongoDB) escriben el SQL por ti a partir de un model:
```js
await Nota.create({ texto }); // el ORM genera el INSERT
```
Son cómodas, pero conviene saber SQL primero. Por eso esta guía no usa ORM.
