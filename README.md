# Guía de backend básico con Express y SQLite

Aprende lo básico del backend con **Node.js**, **Express** y **SQLite**, sin ORM y con consultas parametrizadas. Al final harás el backend de tu generador de números.

## Requisitos
- **Node.js 22.13 o superior.** Revísalo con `node -v`.
- VS Code con la extensión **Thunder Client**, para probar peticiones.

## Pasos
| Paso | Tema |
|---|---|
| [01](guia/01-que-es-un-backend.md) | ¿Qué es un backend? |
| [02](guia/02-primer-servidor.md) | Primer servidor con Express |
| [03](guia/03-rutas.md) | Rutas: GET, POST y DELETE |
| [04](guia/04-sqlite.md) | Guardar en SQLite y consultas con `?` |
| [05](guia/05-capas.md) | Separar en capas: router, controller, service, model |
| [06](guia/06-conectar-con-react.md) | Conectar con React |
| [07](guia/07-reto-generador.md) | **Reto:** backend del generador de números |
| [08](guia/08-extras.md) | Extras para conocer: PUT, filtros, middlewares, errores, `.env`, buenas prácticas |

Escribe el código tú misma en una carpeta `practica/`. Si algo falla, compara con `ejemplo/`.

## Carpetas
- `guia/`: los pasos.
- `ejemplo/`: la API de notas terminada.
- `solucion-reto/`: la solución del reto. Ábrela solo al final.

Para ejecutar `ejemplo/` o `solucion-reto/`:
```bash
cd ejemplo
npm install
npm run dev
```
