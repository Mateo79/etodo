const express = require('express');
const router = express.Router();
const mysql = require('mysql2');
const jwt = require('jsonwebtoken');

const connexion = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_ROOT_USER,
    password: process.env.MYSQL_ROOT_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

function middleware(req, res, next) { //Middleware qui permet de récuperer le token du login pour savoir qui est connecté
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) { //Si y'a pas de token
    return res.status(401).json({ error: "Token missing" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {  //Vérification du token pour savoir si il a bien été signé par la clé
    if (err) return res.status(403).json({ error: "Invalid token" });

    req.user = user;  // Si tout est bon, on renvoie infos utilisateur pour pouvoir réussir les requêtes suivantes
    next();
  });
}

router.get('/user', middleware,(req, res) => {  //route get /user récupère les infos de l'user connecté
    const userId = req.user.id; //On récupère l'ID utilisateur

    connexion.query(    // On se connecte à la DB pour essayer de récuperer les infos
        "SELECT id, email, firstname, name, created_at FROM user WHERE id = ?", [userId], (err, rows) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ msg: "DB error" });
            }

            if (!rows || rows.length === 0) {
                return res.status(404).json({ msg: "Utilisateur introuvable" });
            }const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const auth = require('../../middleware/auth');

// GET /user → récupère les infos de l'utilisateur connecté
router.get('/user', auth, async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, email, name, firstname, created_at FROM user WHERE id = ?',
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Not found' });
    }
    res.json(rows[0]); // Le brief attend un objet utilisateur
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Internal server error' });
  }
});

module.exports = router;

            return res.json(rows[0]);
        }
    );
});

module.exports = router;