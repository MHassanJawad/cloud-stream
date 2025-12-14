const pool = require('./src/config/db');

pool.query('SELECT NOW()', (err, res) => {
  if (err) console.error(err);
  else console.log('DB Connected:', res.rows[0]);
  pool.end();
});

