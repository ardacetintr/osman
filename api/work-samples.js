const pool = require('../db/pool');

async function getWorkSamples(req, res) {
  try {
    const { category, translator_id } = req.query;
    let query = `
      SELECT ws.*, t.name as translator_name 
      FROM work_samples ws 
      JOIN translators t ON ws.translator_id = t.id 
      WHERE 1=1
    `;
    const params = [];
    let i = 1;
    if (category) {
      query += ` AND ws.category = $${i}`;
      params.push(category);
      i++;
    }
    if (translator_id) {
      query += ` AND ws.translator_id = $${i}`;
      params.push(translator_id);
      i++;
    }
    query += ' ORDER BY ws.display_order ASC, ws.year DESC';
    const { rows } = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'İş örnekleri yüklenemedi.' });
  }
}

async function getWorkSamplesByTranslator(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      `SELECT ws.*, t.name as translator_name 
       FROM work_samples ws 
       JOIN translators t ON ws.translator_id = t.id 
       WHERE ws.translator_id = $1 
       ORDER BY ws.display_order ASC, ws.year DESC`,
      [id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'İş örnekleri yüklenemedi.' });
  }
}

module.exports = { getWorkSamples, getWorkSamplesByTranslator };
