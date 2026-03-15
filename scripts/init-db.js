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

const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
const sql = fs.readFileSync(schemaPath, 'utf8');

async function init() {
  try {
    await pool.query(sql);
    console.log('Veritabanı şeması başarıyla oluşturuldu.');
  } catch (err) {
    console.error('Hata:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

init();
