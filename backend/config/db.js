require('dotenv').config();
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'negocio_db',
});


const promisePool = pool.promise();

pool.getConnection((error, conexion) => {
  if (error) {
    console.error('Error al conectar a la base de datos:', error.message);
    return;
  }
  console.log('Conexión exitosa a la base de datos MySQL');
  conexion.release(); // Liberar la conexión al pool
});

module.exports = promisePool;
