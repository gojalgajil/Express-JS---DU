import pkg from 'pg';
const { Pool } = pkg;

// konfigurasi koneksi
const pool = new Pool({
  user: 'postgres',         // username PostgreSQL kamu
  host: 'localhost',        // biasanya localhost kalau di PC
  database: 'projects',       // nama database di pgAdmin
  password: 'Gojal3009', // password PostgreSQL
  port: 5432,               // default port PostgreSQL
});

export default pool;