const mongoose = require('mongoose');
const Movie = require('../models/Movie');

// GET /movies
const getAllMovies = async (req, res, next) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies);
    } catch (error) {
        return next(error);
    }
};

// GET /movies/id/:id
const getMovieById = async (req, res, next) => {
    try {
        const {id} = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({message: 'ID de película no válido'});
        }

        const movie = await Movie.findById(id);

        if (!movie) {
            return res.status(404).json({message: 'Película no encontrada'});
        }

        return res.status(200).json(movie);
    } catch (error) {
        return next(error);
    }
};

// GET /movies/title/:title
const getMovieByTitle = async (req, res, next) => {
    try {
        const {title} = req.params;

        // Búsqueda case-insensitive
        const movie = await Movie.findOne({
            title: {$regex: new RegExp(`^${title}$`, 'i')},
        });

        if (!movie) {
            return res.status(404).json({message: 'Película no encontrada por título'});
        }

        return res.status(200).json(movie);
    } catch (error) {
        return next(error);
    }
};

// GET /movies/genre/:genre
const getMoviesByGenre = async (req, res, next) => {
    try {
        const {genre} = req.params;

        const movies = await Movie.find({
            genre: {$regex: new RegExp(`^${genre}$`, 'i')},
        });

        return res.status(200).json(movies);
    } catch (error) {
        return next(error);
    }
};

// GET /movies/from/:year
const getMoviesFromYear = async (req, res, next) => {
    try {
        const {year} = req.params;
        const parsedYear = parseInt(year, 10);

        if (Number.isNaN(parsedYear)) {
            return res.status(400).json({message: 'El año debe ser numérico'});
        }

        const movies = await Movie.find({year: {$gte: parsedYear}});

        return res.status(200).json(movies);
    } catch (error) {
        return next(error);
    }
};

// POST /movies
const createMovie = async (req, res, next) => {
    try {
        const {title, director, year, genre} = req.body;

        if (!title || !director || !year || !genre) {
            return res.status(400).json({
                message: 'title, director, year y genre son obligatorios',
            });
        }

        const newMovie = new Movie({title, director, year, genre});
        const savedMovie = await newMovie.save();

        return res.status(201).json(savedMovie);
    } catch (error) {
        return next(error);
    }
};

// PUT /movies/:id
const updateMovie = async (req, res, next) => {
    try {
        const {id} = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({message: 'ID de película no válido'});
        }

        const updatedMovie = await Movie.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updatedMovie) {
            return res.status(404).json({message: 'Película no encontrada'});
        }

        return res.status(200).json(updatedMovie);
    } catch (error) {
        return next(error);
    }
};

// DELETE /movies/:id
const deleteMovie = async (req, res, next) => {
    try {
        const {id} = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({message: 'ID de película no válido'});
        }

        const deletedMovie = await Movie.findByIdAndDelete(id);

        if (!deletedMovie) {
            return res.status(404).json({message: 'Película no encontrada'});
        }

        return res.status(200).json({
            message: 'Película eliminada correctamente',
            movie: deletedMovie,
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    getAllMovies,
    getMovieById,
    getMovieByTitle,
    getMoviesByGenre,
    getMoviesFromYear,
    createMovie,
    updateMovie,
    deleteMovie,
};
