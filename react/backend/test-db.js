// test-db.js
const mysql = require('mysql2');
const pool = mysql.createPool({
  host: '127.0.0.1',      // ✅ localhost (ou 127.0.0.1)
  port: 3307,             // ✅ car tu as mappé 3307:3306 dans docker-compose
  user: 'root',
  password: 'Ghai91!uj',
  database: 'etodo'
});

pool.execute('SELECT 1', (err, results) => {
  if (err) {
    console.error('DB connection failed:', err);
    return;
  }
  console.log('✅ DB connected!');
  process.exit();
});