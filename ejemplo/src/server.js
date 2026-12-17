import express from 'express';
import cors from 'cors';
import notasRouter from './routes/notas.routes.js';

const app = express();

app.use(cors());          // permite que React (otro puerto) llame a esta API
app.use(express.json());  // convierte el JSON que llega en req.body

app.use('/api/notas', notasRouter);

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
