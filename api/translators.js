const pool = require('../db/pool');

async function getTranslators(req, res) {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM translators ORDER BY display_order ASC, name ASC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Çevirmenler yüklenemedi.' });
  }
}

async function getTranslatorById(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      'SELECT * FROM translators WHERE id = $1',
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Çevirmen bulunamadı.' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Çevirmen yüklenemedi.' });
  }
}

module.exports = { getTranslators, getTranslatorById };
