const { Pool } = require('pg');

// Ortak PG bağlantı ayarları
const baseConfig = {
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
};

// Eğer DATABASE_URL düzgün çalışmıyorsa (örneğin şifre özel karakter içeriyorsa),
// ayrı değişkenler üzerinden bağlanmak için PGUSER / PGPASSWORD vb. kullanılabilir.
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

module.exports = pool;
