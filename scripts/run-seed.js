require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const baseConfig = {
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
};
const config =
  process.env.DATABASE_URL
    ? { ...baseConfig, connectionString: process.env.DATABASE_URL }
    : {
        ...baseConfig,
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        host: process.env.PGHOST || 'localhost',
        port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
        database: process.env.PGDATABASE,
      };

const pool = new Pool(config);
const seedPath = path.join(__dirname, '..', 'database', 'seed-ekip.sql');
const sql = fs.readFileSync(seedPath, 'utf8');

async function run() {
  try {
    await pool.query(sql);
    console.log('Ekip verisi (seed-ekip.sql) yüklendi.');
  } catch (err) {
    console.error('Hata:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}
run();
