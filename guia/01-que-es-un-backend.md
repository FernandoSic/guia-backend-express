# Paso 01 · ¿Qué es un backend?

Tu generador de números vive solo en el navegador: si recargas la página, el historial se pierde. Un **backend** es un programa que corre aparte, recibe peticiones y puede **guardar datos** para que no se pierdan.

```
  React (navegador)   ── petición ──▶   Express (servidor)   ──▶   SQLite (archivo)
                      ◀── respuesta ──
```

## Petición y respuesta
Cada **petición** lleva:
- un **método**, que dice qué quieres hacer:
  - `GET` para leer;
  - `POST` para crear o guardar;
  - `DELETE` para borrar;
- una **ruta**, que dice sobre qué: `/api/notas`;
- a veces, datos en formato **JSON**: `{ "texto": "Comprar pan" }`.

Cada **respuesta** trae datos (en JSON) y un **código** que resume cómo salió:

| Código | Significa |
|---|---|
| 200 | Todo bien |
| 201 | Se creó |
| 400 | Mandaste datos incorrectos |
| 404 | No existe |

Cada combinación de método y ruta (por ejemplo, `GET /api/notas`) se llama **endpoint**.
