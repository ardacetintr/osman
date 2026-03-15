require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { getTranslators, getTranslatorById } = require('./api/translators');
const { getWorkSamples, getWorkSamplesByTranslator } = require('./api/work-samples');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.get('/api/translators', getTranslators);
app.get('/api/translators/:id', getTranslatorById);
app.get('/api/work-samples', getWorkSamples);
app.get('/api/work-samples/translator/:id', getWorkSamplesByTranslator);

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});
