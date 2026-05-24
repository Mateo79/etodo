const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const auth = require('../../middleware/auth');

// GET /user/todos → récupère les todos de l'utilisateur connecté
router.get('/user/todos', auth, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM todo WHERE user_id = ?', [req.user.id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Not found' });
    }
    res.json(rows); // Le brief attend un tableau d'objets
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Internal server error' });
  }
});

// POST /todos → crée une nouvelle todo pour l'utilisateur connecté
router.post('/todos', auth, async (req, res) => {
  const { title, description, due_time, status = 'todo' } = req.body;
  const userId = req.user.id;

  // Validation des champs obligatoires
  if (!title || !description || !due_time) {
    return res.status(400).json({ msg: 'Bad parameter' });
  }

  // Vérification du format de due_time (doit être une date valide)
  const dueDate = new Date(due_time);
  if (isNaN(dueDate.getTime())) {
    return res.status(400).json({ msg: 'Bad parameter' });
  }

  try {
    const [result] = await db.execute(
      'INSERT INTO todo (title, description, due_time, status, user_id) VALUES (?, ?, ?, ?, ?)',
      [title, description, due_time, status, userId]
    );
    const [newTodo] = await db.execute('SELECT * FROM todo WHERE id = ?', [result.insertId]);
    res.status(201).json(newTodo[0]); // Le brief attend l'objet todo créé
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Internal server error' });
  }
});

module.exports = router;