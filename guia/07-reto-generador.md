# Paso 07 · Reto: backend del generador de números

Crea **desde cero** el backend de tu generador. **El número lo sigue generando tu React**; el backend lo guarda, devuelve el historial y permite borrar.

## Endpoints
| Método | Ruta | Recibe | Responde |
|---|---|---|---|
| `GET` | `/api/numeros` | nada | **200** con el historial, el más reciente primero |
| `POST` | `/api/numeros` | `{ "valor": 42 }` | **201** con el número guardado · **400** si `valor` no es entero |
| `DELETE` | `/api/numeros/:id` | id en la ruta | **200** `{ "mensaje": "..." }` · **404** si no existe |

Tabla:
```sql
CREATE TABLE IF NOT EXISTS numeros (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  valor INTEGER NOT NULL,
  fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)
```

## Requisitos
- [ ] Cuatro capas, igual que en el paso 05: `routes/`, `controllers/`, `services/`, `models/`.
- [ ] Las validaciones (400 y 404) van en el **service**.
- [ ] La tabla y el SQL van en el **model**, y todas las consultas usan `?`.
- [ ] El historial sigue ahí después de reiniciar el servidor.
- [ ] En React: al generar un número, se guarda con `POST`; el historial se muestra con `GET`; cada número tiene un botón para borrarlo con `DELETE`.

## Pruebas (Git Bash o Thunder Client)
```bash
curl -X POST http://localhost:3000/api/numeros -H "Content-Type: application/json" -d '{"valor":42}'   # 201
curl -X POST http://localhost:3000/api/numeros -H "Content-Type: application/json" -d '{"valor":3.5}'  # 400
curl http://localhost:3000/api/numeros                                                                 # 200
curl -X DELETE http://localhost:3000/api/numeros/1                                                     # 200
curl -X DELETE http://localhost:3000/api/numeros/1                                                     # 404
```

## Pistas
<details>
<summary>¿Por dónde empiezo?</summary>

Copia la estructura del paso 05 y cambia `notas` por `numeros` y `texto` por `valor`.
</details>

<details>
<summary>¿Cómo valido un entero?</summary>

Con `Number.isInteger(valor)`: `42` → `true`; `3.5`, `"42"` y `undefined` → `false`.
</details>

<details>
<summary>En React, ¿dónde hago el POST?</summary>

En la función donde hoy usas `Math.random()`: calculas el número, lo muestras, haces el `POST` y luego vuelves a cargar el historial.
</details>

Cuando termines, compara tu código con `solucion-reto/`.
