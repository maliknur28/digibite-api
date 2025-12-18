import mysql from 'mysql2';
import 'dotenv/config';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Uji Koneksi
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Koneksi database gagal: ', err.message);
    } else {
        console.log('Koneksi database berhasil');
        connection.release();
    }
});

export default pool.promise();