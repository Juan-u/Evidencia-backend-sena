import express from 'express';
import routesUsuario from './app/routes/routes.usuario.js';
import routesAuth from './app/routes/routes.auth.js';

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// rutas autenticacion
app.use('/api', routesAuth);

// ruta crud
app.use('/api', routesUsuario);

// ruta prueba
app.get('/', (req, res) => {
    res.json({ message: 'Servidor funcionando' });
});

// iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});