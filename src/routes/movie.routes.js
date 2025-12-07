const express = require('express');
const {
    getAllMovies,
    getMovieById,
    getMovieByTitle,
    getMoviesByGenre,
    getMoviesFromYear,
    createMovie,
    updateMovie,
    deleteMovie,
} = require('../controllers/movie.controller');

const router = express.Router();

// Rutas de lectura
router.get('/', getAllMovies);
router.get('/id/:id', getMovieById);
router.get('/title/:title', getMovieByTitle);
router.get('/genre/:genre', getMoviesByGenre);
router.get('/from/:year', getMoviesFromYear);

// Rutas de escritura (Proyecto 5: NoSQL)
router.post('/', createMovie);
router.put('/:id', updateMovie);
router.delete('/:id', deleteMovie);

module.exports = router;
