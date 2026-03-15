const API_BASE = '';

const translatorsGrid = document.getElementById('translators-grid');
const workGrid = document.getElementById('work-grid');
const workModal = document.getElementById('work-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalMeta = document.getElementById('modal-meta');
const modalClose = document.getElementById('modal-close');
const filterBtns = document.querySelectorAll('.filter-btn');
const nav = document.getElementById('nav');

let allWorkSamples = [];
let currentFilter = 'all';

document.getElementById('year').textContent = new Date().getFullYear();

// Hero loaded state for entrance animation
requestAnimationFrame(() => document.body.classList.add('loaded'));

// Nav: add scrolled class
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Scroll reveal (Apple-style section fade-in)
const revealEls = document.querySelectorAll('.section-reveal');
const reveal = () => {
  const top = window.innerHeight * 0.85;
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < top) el.classList.add('revealed');
  });
};
window.addEventListener('scroll', reveal, { passive: true });
window.addEventListener('load', reveal);
reveal();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Veritabanı yokken gösterilecek yedek ekip verisi
const FALLBACK_TRANSLATORS = [
  { id: 1, name: 'Arda ÇETİN', title: 'Otomotiv-Teknik Çevirmen', bio: 'Çankaya Üniversite\'sinden 2026 yılında mezun oldu. ((?)) Fen-Edebiyat Fakültesi\'nin ilk öğrencilerinden biri olan Arda, sektöre giriş hikayesi Recaizade Mahmut Ekrem\'in Araba Sevdası adlı edebi eserini 20 dakikada çevirmek olmuştur. Sahip olduğu fenotip itibariyle (üstü açık ferrari) ağırlıkla şirketimizin saç ekim firmalarının çoğundan yüksek ücretli işler almıştır. Pro6\'e saç ektirmek amacıyla YANLIŞLIKLA gelmiştir (ucube).', photo_url: '/images/translators/translator-1.png', languages: ['İngilizce', 'Türkçe'], specialization: ['Konstrüktif Cerrahi', 'Otomotiv'] },
  { id: 2, name: 'Aslı KIRIŞ', title: 'Tıp Çevirmeni', bio: '2026 yılında Çankaya Üniversite\'sinden mezun oldu. Söylentilere göre Kastamonulu Peter Newmark kendisinin birinci dereceden dedesi olmaktadır ve çeviri hünerlerini DNA\'larına kalıcı bir miras olarak bırakmıştır. Pro6 şirketine "Bensiz olur mu ayol?" diyerek zorla kendini işe aldırmıştır.', photo_url: '/images/translators/translator-2.png', languages: ['İngilizce', 'Türkçe'], specialization: ['Tıp'] },
  { id: 3, name: 'Emir ÖZEROĞLU', title: 'Marketing Çevirmeni', bio: 'Rodman Dennis gibi hissediyor. Çankaya Üniversitesi\'nden 2026 yılında Birincilik Derecesiyle mezun oldu ve "Bu gurur bana değil, sokaklara ait" diyerek bütün sektörün sevgisini kazanmayı başardı. Günümüzde ise Pro6 şirketinde kendine bir kariyer ısmarladı.', photo_url: '/images/translators/translator-3.png', languages: ['İngilizce', 'Türkçe'], specialization: ['Pazarlama', 'Reklam', 'Motivasyon Konuşmacısı'] },
  { id: 4, name: 'Elif Naz ŞIK', title: 'Cemevi Tercümanı', bio: '2026 yılında Çankaya Üniversitesi\'nden Bektaşi Derecesiyle mezun oldu. Sözlü çeviri alanında sıra dışı bir yeteneği olmasından ötürü şirketler tarafından adeta bulunmaz alevi kumaşı olarak görüldü ve sonunda Pro6 şirketinde yerini aldı.', photo_url: '/images/translators/translator-4.png', languages: ['İngilizce', 'Türkçe'], specialization: ['Cemevi', 'Sözlü Çeviri'] },
  { id: 5, name: 'Hazar ATEŞ', title: 'Operasyon Uzmanı', bio: '2053 yılında Fünun-u Edebiyye ve Ulüm\'dan Fatih derecesiyle mezun olmuştur. Hayattaki ebedi gayesi klavyeleri masadan yürüterek sektörü fethetmek olmuştur. Sektörü Yapay Zındık (YZ)\'tan korumak için sayısız çalışmalar yapmış ve Pro6 şirketine başvurmamış, şirket tarafından özenle aranıp bulunmuştur.', photo_url: '/images/translators/translator-5.png', languages: ['İngilizce', 'Türkçe'], specialization: ['Operasyon', 'Editoryal'] },
  { id: 6, name: 'Eyşan ÇOLAK', title: 'Afacan CEO', bio: 'Çankaya Üniversitesi\'nden 2026 yılında mezun olmuştur. Anladın mı? Öğrencilik süreci onun için efsane olma yolunda geçecek birkaç yıldan ibaret olmuş ve Bafra Pidesi derecesiyle mezun olarak, Anladın mı?, nihai hedefi alanında uzman, yetenekli genç çevirmenleri bir araya getirerek bir çeviri şirketi kurmak olmuştur, anladın mı? ve bu hedefini gerçekleştirerek hayali bir şirket olan ProZZ şirketini kurmuştur. Anladın mı?', photo_url: '/images/translators/translator-6.png', languages: ['İngilizce', 'Türkçe'], specialization: ['Yönetim', 'Strateji'] }
];

async function loadTranslators() {
  if (!translatorsGrid) return;
  try {
    const res = await fetch(`${API_BASE}/api/translators`);
    if (!res.ok) throw new Error('Çevirmenler yüklenemedi');
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) renderTranslators(data);
    // API boş/hata ise sayfadaki statik kartlar kalır, dokunma
  } catch (err) {
    console.error(err);
    // Hata durumunda statik HTML zaten 3 kişiyi gösteriyor
  }
}

function renderTranslators(translators) {
  if (!translators.length) {
    translatorsGrid.innerHTML = '<div class="col-span-full text-center text-apple-gray py-12">Henüz çevirmen eklenmemiş.</div>';
    return;
  }
  translatorsGrid.innerHTML = translators.map((t, i) => {
    const photoUrl = t.photo_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${t.id || i}&backgroundColor=f5f5f7`;
    const langs = Array.isArray(t.languages) ? t.languages.join(', ') : (t.languages || '');
    const specs = Array.isArray(t.specialization) ? t.specialization.join(', ') : (t.specialization || '');
    return `
      <article class="translator-card bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 section-reveal" data-reveal>
        <div class="aspect-[3/4] w-full bg-apple-light overflow-hidden">
          <img src="${photoUrl}" alt="${escapeHtml(t.name)}" class="w-full h-full object-cover" loading="lazy" onerror="this.src='https://api.dicebear.com/7.x/avataaars/svg?seed=${t.id}&backgroundColor=f5f5f7'">
        </div>
        <div class="p-6">
          <h3 class="font-display font-semibold text-xl text-apple-black mb-1">${escapeHtml(t.name)}</h3>
          ${t.title ? `<p class="text-apple-gray text-sm font-medium mb-2">${escapeHtml(t.title)}</p>` : ''}
          ${t.bio ? `<p class="text-apple-gray text-sm leading-relaxed mb-3 line-clamp-3">${escapeHtml(t.bio)}</p>` : ''}
          ${(langs || specs) ? `<div class="text-xs text-apple-gray space-y-1"><span class="font-medium text-apple-black">Diller:</span> ${escapeHtml(langs || '—')}<br><span class="font-medium text-apple-black">Uzmanlık:</span> ${escapeHtml(specs || '—')}</div>` : ''}
        </div>
      </article>
    `;
  }).join('');

  requestAnimationFrame(() => {
    translatorsGrid.querySelectorAll('[data-reveal]').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.06}s`;
    });
  });
  reveal();
}

async function loadWorkSamples() {
  if (!workGrid) return;
  try {
    const res = await fetch(`${API_BASE}/api/work-samples`);
    if (!res.ok) throw new Error('İş örnekleri yüklenemedi');
    allWorkSamples = await res.json();
    applyWorkFilter();
  } catch (err) {
    console.error(err);
    if (workGrid) workGrid.innerHTML = '<div class="col-span-full text-center text-apple-gray py-12">İş örnekleri yüklenirken hata oluştu.</div>';
  }
}

function applyWorkFilter() {
  if (!workGrid) return;
  const list = currentFilter === 'all'
    ? allWorkSamples
    : allWorkSamples.filter(w => w.category === currentFilter);
  renderWorkSamples(list);
  filterBtns.forEach(btn => {
    const filter = btn.getAttribute('data-filter');
    const active = filter === currentFilter;
    btn.classList.toggle('active', active);
    btn.setAttribute('data-active', active ? 'true' : 'false');
  });
}

function renderWorkSamples(samples) {
  if (!workGrid) return;
  if (!samples.length) {
    workGrid.innerHTML = '<div class="col-span-full text-center text-apple-gray py-12">Bu kategoride örnek bulunamadı.</div>';
    return;
  }
  workGrid.innerHTML = samples.map((w, i) => {
    const imgUrl = w.image_url || `https://picsum.photos/400/260?random=${w.id || i}`;
    return `
      <button type="button" class="work-card text-left bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm p-0 cursor-pointer group" data-work-id="${w.id}">
        <div class="aspect-video w-full bg-apple-light overflow-hidden">
          <img src="${imgUrl}" alt="${escapeHtml(w.title)}" class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" loading="lazy" onerror="this.style.display='none'">
        </div>
        <div class="p-5">
          <h3 class="font-display font-semibold text-apple-black mb-1 group-hover:text-apple-blue transition-colors">${escapeHtml(w.title)}</h3>
          <p class="text-sm text-apple-gray">${escapeHtml(w.translator_name || '')}${w.translator_name && w.category ? ' · ' : ''}${w.category ? escapeHtml(w.category) : ''}</p>
        </div>
      </button>
    `;
  }).join('');

  workGrid.querySelectorAll('.work-card').forEach(btn => {
    const id = parseInt(btn.getAttribute('data-work-id'), 10);
    const work = allWorkSamples.find(w => w.id === id);
    if (work) btn.addEventListener('click', () => openWorkModal(work));
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.getAttribute('data-filter');
    applyWorkFilter();
  });
});

function openWorkModal(work) {
  modalTitle.textContent = work.title;
  modalDescription.textContent = work.description || 'Açıklama yok.';
  modalMeta.innerHTML = [
    work.category && `<span class="px-2.5 py-1 rounded-full bg-apple-light text-apple-black text-xs font-medium">${escapeHtml(work.category)}</span>`,
    work.source_lang && work.target_lang && `<span class="text-apple-gray">${escapeHtml(work.source_lang)} → ${escapeHtml(work.target_lang)}</span>`,
    work.client_name && `<span class="text-apple-gray">Müşteri: ${escapeHtml(work.client_name)}</span>`,
    work.year && `<span class="text-apple-gray">${work.year}</span>`,
    work.translator_name && `<span class="text-apple-gray">Çevirmen: ${escapeHtml(work.translator_name)}</span>`,
  ].filter(Boolean).join('');
  workModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeWorkModal() {
  workModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeWorkModal);
workModal.addEventListener('click', (e) => { if (e.target === workModal) closeWorkModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeWorkModal(); });

function escapeHtml(str) {
  if (str == null) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

loadTranslators();
loadWorkSamples();
