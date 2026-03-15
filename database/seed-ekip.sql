-- Çeviri ekibi: 6 kişi (veritabanına eklenecek)
-- Çalıştırmak için: psql veya npm run db:seed (scripts/run-seed.js)

-- Eski örnek veriyi temizle
DELETE FROM work_samples;
DELETE FROM translators;

-- Sıra 1: Arda ÇETİN
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
(
  'Arda ÇETİN',
  'Otomotiv-Teknik Çevirmen',
  'Çankaya Üniversite''sinden 2026 yılında mezun oldu. ((?)) Fen-Edebiyat Fakültesi''nin ilk öğrencilerinden biri olan Arda, sektöre giriş hikayesi Recaizade Mahmut Ekrem''in Araba Sevdası adlı edebi eserini 20 dakikada çevirmek olmuştur. Sahip olduğu fenotip itibariyle (üstü açık ferrari) ağırlıkla şirketimizin saç ekim firmalarının çoğundan yüksek ücretli işler almıştır. Pro6''e saç ektirmek amacıyla YANLIŞLIKLA gelmiştir (ucube).',
  '/images/translators/translator-1.png',
  ARRAY['İngilizce', 'Türkçe'],
  ARRAY['Konstrüktif Cerrahi', 'Otomotiv'],
  1
);

-- Sıra 2: Aslı KIRIŞ
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
(
  'Aslı KIRIŞ',
  'Tıp Çevirmeni',
  '2026 yılında Çankaya Üniversite''sinden mezun oldu. Söylentilere göre Kastamonulu Peter Newmark kendisinin birinci dereceden dedesi olmaktadır ve çeviri hünerlerini DNA''larına kalıcı bir miras olarak bırakmıştır. Pro6 şirketine "Bensiz olur mu ayol?" diyerek zorla kendini işe aldırmıştır.',
  '/images/translators/translator-2.png',
  ARRAY['İngilizce', 'Türkçe'],
  ARRAY['Tıp'],
  2
);
 
-- Sıra 3: Emir ÖZEROĞLU
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
(
  'Emir ÖZEROĞLU',
  'Marketing Çevirmeni',
  'Rodman Dennis gibi hissediyor. Çankaya Üniversitesi''nden 2026 yılında Birincilik Derecesiyle mezun oldu ve \"Bu gurur bana değil, sokaklara ait\" diyerek bütün sektörün sevgisini kazanmayı başardı. Günümüzde ise Pro6 şirketinde kendine bir kariyer ısmarladı.',
  '/images/translators/translator-3.png',
  ARRAY['İngilizce', 'Türkçe'],
  ARRAY['Pazarlama', 'Reklam', 'Motivasyon Konuşmacısı'],
  3
);

-- Sıra 4: Elif Naz ŞIK
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
(
  'Elif Naz ŞIK',
  'Cemevi Tercümanı',
  '2026 yılında Çankaya Üniversitesi''nden Bektaşi Derecesiyle mezun oldu. Sözlü çeviri alanında sıra dışı bir yeteneği olmasından ötürü şirketler tarafından adeta bulunmaz alevi kumaşı olarak görüldü ve sonunda Pro6 şirketinde yerini aldı.',
  '/images/translators/translator-4.png',
  ARRAY['İngilizce', 'Türkçe'],
  ARRAY['Cemevi', 'Sözlü Çeviri'],
  4
);
 
-- Sıra 5: Hazar ATEŞ
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
(
  'Hazar ATEŞ',
  'Operasyon Uzmanı',
  '2053 yılında Fünun-u Edebiyye ve Ulüm''dan Fatih derecesiyle mezun olmuştur. Hayattaki ebedi gayesi klavyeleri masadan yürüterek sektörü fethetmek olmuştur. Sektörü Yapay Zındık (YZ)''tan korumak için sayısız çalışmalar yapmış ve Pro6 şirketine başvurmamış, şirket tarafından özenle aranıp bulunmuştur.',
  '/images/translators/translator-5.png',
  ARRAY['İngilizce', 'Türkçe'],
  ARRAY['Operasyon', 'Editoryal'],
  5
);
 
-- Sıra 6: Eyşan ÇOLAK
INSERT INTO translators (name, title, bio, photo_url, languages, specialization, display_order) VALUES
(
  'Eyşan ÇOLAK',
  'Afacan CEO',
  'Çankaya Üniversitesi''nden 2026 yılında mezun olmuştur. Anladın mı? Öğrencilik süreci onun için efsane olma yolunda geçecek birkaç yıldan ibaret olmuş ve Bafra Pidesi derecesiyle mezun olarak, Anladın mı?, nihai hedefi alanında uzman, yetenekli genç çevirmenleri bir araya getirerek bir çeviri şirketi kurmak olmuştur, anladın mı? ve bu hedefini gerçekleştirerek hayali bir şirket olan ProZZ şirketini kurmuştur. Anladın mı?',
  '/images/translators/translator-6.png',
  ARRAY['İngilizce', 'Türkçe'],
  ARRAY['Yönetim', 'Strateji'],
  6
);
