-- Çevirmen portföy veritabanı şeması
-- PostgreSQL

CREATE TABLE IF NOT EXISTS translators (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  title VARCHAR(150),
  bio TEXT,
  photo_url VARCHAR(500),
  email VARCHAR(255),
  languages TEXT[], -- örn: ['İngilizce', 'Almanca', 'Fransızca']
  specialization TEXT[], -- örn: ['Hukuki', 'Tıbbi', 'Teknik']
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS work_samples (
  id SERIAL PRIMARY KEY,
  translator_id INT REFERENCES translators(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  category VARCHAR(100), -- Hukuki, Tıbbi, Edebiyat, Teknik vb.
  source_lang VARCHAR(50),
  target_lang VARCHAR(50),
  client_name VARCHAR(150),
  image_url VARCHAR(500),
  year INT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Örnek veri (isteğe bağlı)
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
('Ayşe Yılmaz', 'Senior Çevirmen', '15 yılı aşkın deneyim. Hukuki ve ticari metinlerde uzman.', '/images/translator-1.jpg', ARRAY['İngilizce', 'Almanca'], ARRAY['Hukuki', 'Ticari'], 1),
('Mehmet Kaya', 'Teknik Çevirmen', 'Mühendislik ve yazılım alanında teknik çeviri.', '/images/translator-2.jpg', ARRAY['İngilizce', 'Fransızca'], ARRAY['Teknik', 'Yazılım'], 2),
('Zeynep Demir', 'Edebi Çevirmen', 'Roman ve deneme çevirileri. Ödüllü çevirmen.', '/images/translator-3.jpg', ARRAY['İngilizce', 'İspanyolca'], ARRAY['Edebiyat', 'Kültür'], 3);

INSERT INTO work_samples (translator_id, title, description, category, source_lang, target_lang, client_name, year, display_order) VALUES
(1, 'Ticari Sözleşme Çevirisi', 'İngilizce-Türkçe 50 sayfalık ticari sözleşme çevirisi.', 'Hukuki', 'İngilizce', 'Türkçe', 'ABC Ltd.', 2024, 1),
(1, 'Mahkeme Kararı Çevirisi', 'Almanca mahkeme kararının Türkçe çevirisi.', 'Hukuki', 'Almanca', 'Türkçe', 'Anonim', 2023, 2),
(2, 'Yazılım Dokümantasyonu', 'API dokümantasyonu İngilizce-Fransızca çevirisi.', 'Teknik', 'İngilizce', 'Fransızca', 'TechCorp', 2024, 1),
(2, 'Kullanım Kılavuzu', 'Endüstriyel ekipman kullanım kılavuzu çevirisi.', 'Teknik', 'İngilizce', 'Türkçe', 'Endüstri A.Ş.', 2023, 2),
(3, 'Roman Çevirisi', 'Çağdaş İngiliz edebiyatı romanı Türkçe çevirisi.', 'Edebiyat', 'İngilizce', 'Türkçe', 'Yayınevi XYZ', 2024, 1);
