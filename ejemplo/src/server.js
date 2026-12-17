// SERVER: crea la app, activa los middlewares y conecta los routers.
import express from 'express';
import cors from 'cors';
import notasRouter from './routes/notas.routes.js';

const app = express();

// Sin cors(), el navegador bloquea las llamadas desde React (otro puerto).
// El error solo se ve en la consola del navegador (F12), no en la terminal.
app.use(cors());

// Sin express.json(), req.body llega undefined en los POST
app.use(express.json());

// Todas las rutas de notasRouter quedan bajo /api/notas
app.use('/api/notas', notasRouter);

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
