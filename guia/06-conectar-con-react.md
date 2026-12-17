# Paso 06 · Conectar con React

## 1. CORS
React corre en un puerto (Vite usa el `5173`) y el backend en otro (`3000`). Por seguridad, el navegador bloquea esas llamadas, a menos que el backend las permita. Ese permiso se llama **CORS**.

En la carpeta del backend:
```bash
npm install cors
```
En `server.js`:
```js
import cors from 'cors';

app.use(cors()); // ponlo antes de express.json()
```

## 2. `fetch` desde React
Ejemplo con las notas:
```jsx
import { useEffect, useState } from 'react';

const API = 'http://localhost:3000/api/notas';

export default function Notas() {
  const [notas, setNotas] = useState([]);
  const [texto, setTexto] = useState('');

  // GET: leer
  async function cargar() {
    const respuesta = await fetch(API);
    setNotas(await respuesta.json());
  }

  // POST: guardar
  async function guardar() {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto }),
    });
    setTexto('');
    cargar();
  }

  // DELETE: borrar
  async function eliminar(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    cargar();
  }

  useEffect(() => {
    cargar();
  }, []);

  return (
    <div>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button onClick={guardar}>Guardar</button>
      <ul>
        {notas.map((n) => (
          <li key={n.id}>
            {n.texto} <button onClick={() => eliminar(n.id)}>Borrar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```
- En el `POST` hay que mandar el header `'Content-Type': 'application/json'`. Sin él, `req.body` llega vacío.
- `JSON.stringify(...)` convierte el objeto a texto JSON.
- Después de guardar o borrar, `cargar()` vuelve a pedir la lista actualizada.

## Pruébalo
Deja el backend corriendo en una terminal y React en otra. Guarda una nota y recarga la página: sigue ahí.
