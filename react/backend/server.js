// Backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

console.log('MYSQL_HOST:', process.env.MYSQL_HOST);
console.log('MYSQL_USER:', process.env.MYSQL_USER);
console.log('MYSQL_DATABASE:', process.env.MYSQL_DATABASE);

// Middleware CORS
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Routes publiques
app.use('/register', require('./script/src/routes/auth/register'));
app.use('/login', require('./script/src/routes/auth/login'));

// Routes protégées
app.use('/user', require('./script/src/middleware/auth'), require('./script/src/routes/user/user'));
app.use('/user', require('./script/src/middleware/auth'), require('./script/src/routes/user/delete'));
app.use('/user/todos', require('./script/src/middleware/auth'), require('./script/src/routes/todos/todos'));
app.use('/todos', require('./script/src/middleware/auth'), require('./script/src/routes/todos/todos'));

// Middleware d'erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: "Internal server error" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Backend running on port ${PORT}`);
});