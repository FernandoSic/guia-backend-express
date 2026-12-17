# Paso 02 · Tu primer servidor con Express

## 1. Crear el proyecto
```bash
mkdir practica
cd practica
npm init -y
npm install express
```

En `package.json` agrega `"type": "module"`, para poder usar `import`, y el script `dev`:
```json
{
  "name": "practica",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
```
`--watch` reinicia el servidor cada vez que guardas un archivo.

## 2. El servidor
Crea `src/server.js`:
```js
import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola desde el backend' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
```
- `app.get('/', ...)`: cuando llegue un **GET** a **/**, se ejecuta la función.
- `req` es la petición que llegó; `res` es la respuesta que envías.
- `res.json(...)` responde con JSON.
- `app.listen(3000)` deja el servidor esperando en el puerto 3000.

## Pruébalo
```bash
npm run dev
```
Abre <http://localhost:3000>. Para detener el servidor, presiona `Ctrl + C`.
