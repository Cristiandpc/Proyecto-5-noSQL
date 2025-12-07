require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const connectDB = require('./config/db');
const movieRoutes = require('./routes/movie.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Conexión a BD
connectDB();

// Ruta básica de salud
app.get('/', (req, res) => {
    return res.json({message: 'API de películas funcionando'});
});

// Rutas de películas
app.use('/movies', movieRoutes);

// Middleware de 404
app.use((req, res, next) => {
    return res.status(404).json({message: 'Recurso no encontrado'});
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
    console.error('Error:', err);
    return res
        .status(500)
        .json({message: 'Error interno del servidor', error: err.message});
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
