import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { authorizeModification } from '../middleware/authorize.js';
import { getWatchlist, addMovie, updateMovie, deleteMovie } from '../utils/db.js';

const router = express.Router();
router.use(authenticate);

router.get('/:userId', (req, res) => {
  const movies = getWatchlist(Number(req.params.userId));
  if (!movies) return res.status(404).json({ error: 'User not found.' });
  return res.json(movies);
});

router.post('/:userId/movies', authorizeModification, (req, res) => {
  const { title, genre } = req.body ?? {};
  if (typeof title !== 'string' || !title.trim() || (genre !== undefined && typeof genre !== 'string')) {
    return res.status(400).json({ error: 'A valid movie title is required.' });
  }
  const movie = addMovie(Number(req.params.userId), { title: title.trim(), genre });
  if (!movie) return res.status(404).json({ error: 'User not found.' });
  return res.status(201).json(movie);
});

router.put('/:userId/movies/:movieId', authorizeModification, (req, res) => {
  const { title, genre, watched } = req.body ?? {};
  const updates = {};
  if (typeof title === 'string' && title.trim()) updates.title = title.trim();
  if (typeof genre === 'string') updates.genre = genre;
  if (typeof watched === 'boolean') updates.watched = watched;
  const movie = updateMovie(Number(req.params.userId), Number(req.params.movieId), updates);
  if (!movie) return res.status(404).json({ error: 'Movie not found.' });
  return res.json(movie);
});

router.delete('/:userId/movies/:movieId', authorizeModification, (req, res) => {
  const removed = deleteMovie(Number(req.params.userId), Number(req.params.movieId));
  if (!removed) return res.status(404).json({ error: 'Movie not found.' });
  return res.json({ message: 'Movie removed.' });
});

export default router;
