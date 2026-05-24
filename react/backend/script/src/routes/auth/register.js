// Backend/script/src/routes/auth/register.js
const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/', async (req, res) => {
  const { email, name, firstname, password } = req.body;

  if (!email || !name || !firstname || !password) {
    return res.status(400).json({ msg: "Veuillez renseigner tous les champs" });
  }

  try {
    const [existing] = await db.execute('SELECT id FROM user WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ msg: "Account already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const [result] = await db.execute(
      'INSERT INTO user (email, name, firstname, password) VALUES (?, ?, ?, ?)',
      [email, name, firstname, hashedPassword]
    );

    const token = jwt.sign(
      { id: result.insertId, email, name, firstname },
      process.env.SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

module.exports = router;