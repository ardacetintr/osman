# Çevirmen Portföy Sitesi

Tailwind CSS ve PostgreSQL kullanan, çevirmen grubunun referans ve portföyünü sunan interaktif web sitesi.

## Özellikler

- **Çevirmenler**: Fotoğraf, kısa biyografi, diller ve uzmanlık alanları
- **İş örnekleri**: Kategoriye göre filtreleme (Hukuki, Teknik, Edebiyat)
- **Modal**: İş detayında açıklama, dil çifti, müşteri bilgisi
- **Responsive**: Mobil uyumlu arayüz
- **Interaktif**: Yumuşak scroll, hover efektleri, filtre butonları

## Gereksinimler

- Node.js 18+
- PostgreSQL 14+

## Kurulum

1. Bağımlılıkları yükleyin:

```bash
npm install
```

2. `.env` dosyası oluşturun (`.env.example` dosyasını kopyalayın):

```bash
cp .env.example .env
```

3. `.env` içinde PostgreSQL bağlantı bilgilerinizi girin:

```
PORT=3000
DATABASE_URL=postgresql://kullanici:sifre@localhost:5432/cevirmen_portfolyo
NODE_ENV=development
```

4. PostgreSQL'de veritabanı oluşturun:

```sql
CREATE DATABASE cevirmen_portfolyo;
```

5. Şemayı ve örnek veriyi yükleyin:

```bash
npm run db:init
```

6. Sunucuyu başlatın:

```bash
npm start
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresine gidin.

## Proje Yapısı

```
osman/
├── api/              # API route handlers (çevirmenler, iş örnekleri)
├── db/               # PostgreSQL connection pool
├── database/         # schema.sql
├── public/           # Statik dosyalar
│   ├── css/
│   ├── js/           # Frontend (fetch, filtre, modal)
│   └── index.html
├── scripts/          # db:init script
├── server.js
├── package.json
└── .env.example
```

## API Uçları

| Metot | URL | Açıklama |
|-------|-----|----------|
| GET | `/api/translators` | Tüm çevirmenler |
| GET | `/api/translators/:id` | Tek çevirmen |
| GET | `/api/work-samples` | Tüm iş örnekleri (opsiyonel: `?category=Hukuki`, `?translator_id=1`) |
| GET | `/api/work-samples/translator/:id` | Belirli çevirmenin işleri |

## Özelleştirme

- **Çevirmen fotoğrafları**: `translators.photo_url` alanına gerçek görsel URL'leri ekleyin. Boş bırakırsanız placeholder avatar kullanılır.
- **İş örnekleri görseli**: `work_samples.image_url` ile özel görsel; yoksa otomatik placeholder atanır.
- **Renkler**: `public/index.html` içindeki Tailwind `tailwind.config` bölümünde `accent`, `ink`, `parchment` renkleri değiştirilebilir.

## Lisans

MIT
