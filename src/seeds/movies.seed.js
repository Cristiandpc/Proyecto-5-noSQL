require('dotenv').config();

const mongoose = require('mongoose');
const Movie = require('../models/Movie');

const DB_URL = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/moviesdb';

const movies = [
    {
        title: 'The Matrix',
        director: 'Lana Wachowski, Lilly Wachowski',
        year: 1999,
        genre: 'Sci-Fi',
    },
    {
        title: 'The Matrix Reloaded',
        director: 'Lana Wachowski, Lilly Wachowski',
        year: 2003,
        genre: 'Sci-Fi',
    },
    {
        title: 'El viaje de Chihiro',
        director: 'Hayao Miyazaki',
        year: 2001,
        genre: 'Animación',
    },
    {
        title: 'Harry Potter y la piedra filosofal',
        director: 'Chris Columbus',
        year: 2001,
        genre: 'Fantasía',
    },
    {
        title: 'El Señor de los Anillos: La Comunidad del Anillo',
        director: 'Peter Jackson',
        year: 2001,
        genre: 'Fantasía',
    },
    {
        title: 'Creed',
        director: 'Ryan Coogler',
        year: 2015,
        genre: 'Deporte',
    },
];

const seedMovies = async () => {
    try {
        const conn = await mongoose.connect(DB_URL);
        console.log(`Conectado a MongoDB: ${conn.connection.name}`);

        const allMovies = await Movie.find();
        if (allMovies.length) {
            console.log('🗑Eliminando colección movies existente...');
            await Movie.collection.drop();
        }

        console.log('Insertando películas de ejemplo...');
        await Movie.insertMany(movies);

        console.log('Seed completado correctamente');
        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error('Error en el seed:', error);
        await mongoose.disconnect();
        process.exit(1);
    }
};

seedMovies();
