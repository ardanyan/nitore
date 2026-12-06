// NITORE ürün listesi. Sayfalar (tools/build.mjs) ve mağaza (magaza.js) aynı listeyi kullanır.
import cizimler from './cizimler.js';

// Fiyat belli olunca buraya TL olarak yazın; null iken sitede "Fiyat yakında" yazar.
export const FIYAT = { duz: null, tasarim: null };
export const BEDENLER = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const KALIPLAR = [
  { id: 'regular', ad: 'Regular', not: 'Ne dar ne bol. Omuz dikişi omuzda biter.' },
  { id: 'relax', ad: 'Relax', not: 'Gövdede daha rahat, omuzdan dökümlü.' },
  { id: 'oversize', ad: 'Oversize', not: 'Geniş gövde, düşük omuz, bol kısa kol.' },
];
export const RENKLER = [
  { id: 'kirik-beyaz', ad: 'Kırık Beyaz', hex: '#EEEAE0', yaka: '#E4DFD3' },
  { id: 'komur', ad: 'Kömür', hex: '#1D1D1F', yaka: '#151517' },
  { id: 'kum', ad: 'Kum', hex: '#D8CAB2', yaka: '#CDBEA4' },
  { id: 'gri-melanj', ad: 'Gri Melanj', hex: '#A8A8A3', yaka: '#9C9C97' },
  { id: 'adacayi', ad: 'Adaçayı', hex: '#97A285', yaka: '#8B9679' },
  { id: 'kiremit', ad: 'Kiremit', hex: '#AE644A', yaka: '#A25A41' },
  { id: 'kahve', ad: 'Kahve', hex: '#4A3328', yaka: '#402B21' },
  { id: 'gece-mavisi', ad: 'Gece Mavisi', hex: '#1F2B45', yaka: '#18233A' },
  { id: 'su-yesili', ad: 'Su Yeşili', hex: '#8BCFC2', yaka: '#7EC4B6' },
  { id: 'cini-mavisi', ad: 'Çini Mavisi', hex: '#22509E', yaka: '#1C4689' },
];
const renk = (id) => RENKLER.find((r) => r.id === id);
const tasarim = (id, ad, renkId, yer, teknik, metin) => ({ id, ad: `${ad} Tişört`, tur: 'tasarim', renk: renk(renkId), cizim: ad, yer, teknik, metin });

export const URUNLER = [
  ...RENKLER.map((r) => ({ id: r.id, ad: `${r.ad} Tişört`, tur: 'duz', renk: r, metin: `${r.ad} renginde baskısız, bisiklet yaka tişört.` })),
  tasarim('yaprak-dali', 'Yaprak Dalı', 'kirik-beyaz', 'Göğüs', '2 renk serigrafi', 'Göğüste ince çizgili, yapraklı bir dal.'),
  tasarim('ufuk', 'Ufuk', 'gece-mavisi', 'Sol göğüs', 'Nakış', 'Sol göğüste küçük bir gün batımı ve üç dalga.'),
  tasarim('cini-yildizi', 'Çini Yıldızı', 'kirik-beyaz', 'Sırt', '1 renk serigrafi', 'Sırtta çini desenlerinden çizilmiş sekiz köşeli yıldız.'),
  tasarim('gun-batimi', 'Gün Batımı 19.40', 'komur', 'Ön', '3 renk serigrafi', 'Önde çizgilere bölünen bir güneş ve 19.40 yazısı.'),
  tasarim('cizgi', 'Çizgi', 'kirik-beyaz', 'Tüm gövde', 'Çizgili kumaş, N nakışı', 'Su Yeşili çizgili gövde, Gece Mavisi yaka.'),
  tasarim('n-ritim', 'N Ritim', 'kahve', 'Sırt', 'Tonlu serigrafi', 'Sırtta beş kez yazılan, giderek açılan NITORE.'),
];
export const bul = (id) => URUNLER.find((u) => u.id === id);
export const sayfa = (u) => `urun-${u.id}.html`;
export const fiyat = (u) => FIYAT[u.tur];
export const tl = (n) => `${n.toLocaleString('tr-TR')} TL`;
export const fiyatYaz = (u) => (fiyat(u) == null ? 'Fiyat yakında' : tl(fiyat(u)));

// Kalıp çizimleri: 400 x 440 birim, yaka ortası x = 200; y yakanın derinliği (ön 52, arka 44)
const GOVDE = {
  regular: (y) => `M140 30 C160 ${y} 240 ${y} 260 30 L316 50 C334 57 344 70 350 88 L374 166 L322 184 L304 148 L306 408 C250 415 150 415 94 408 L96 148 L78 184 L26 166 L50 88 C56 70 66 57 84 50 Z`,
  relax: (y) => `M140 30 C160 ${y} 240 ${y} 260 30 L330 52 C350 60 362 72 370 90 L398 168 L338 190 L320 150 L322 420 C260 428 140 428 78 420 L80 150 L62 190 L2 168 L30 90 C38 72 50 60 70 52 Z`,
  oversize: (y) => `M140 30 C160 ${y} 240 ${y} 260 30 L338 56 C358 64 370 80 376 100 L399 206 L350 220 L336 168 L340 424 C268 432 132 432 60 424 L64 168 L50 220 L1 206 L24 100 C30 80 42 64 62 56 Z`,
};
const DIKIS = {
  regular: 'M30 157 L81 174 M370 157 L319 174 M94 398 C150 405 250 405 306 398',
  relax: 'M8 158 L64 179 M392 158 L336 179 M78 410 C140 418 260 418 322 410',
  oversize: 'M4 195 L52 209 M396 195 L348 209 M60 414 C132 422 268 422 340 414',
};
const KOL = {
  regular: 'M88 49 C80 80 84 118 96 148 M312 49 C320 80 316 118 304 148',
  relax: 'M70 52 C62 88 67 122 80 150 M330 52 C338 88 333 122 320 150',
  oversize: 'M54 59 C44 100 50 140 64 168 M346 59 C356 100 350 140 336 168',
};
let sayac = 0;
export function tisort(u, kalip = 'relax') {
  const n = `t${++sayac}`;
  const c = u.renk;
  const koyu = ['komur', 'kahve', 'gece-mavisi'].includes(c.id);
  const on = GOVDE[kalip](52);
  const arka = GOVDE[kalip](44);
  // Kumaş görünümü: yanlarda hafif gölge ve dikişler
  const golge = `<linearGradient id="${n}g"><stop offset=".06" stop-color="#000" stop-opacity=".13"/><stop offset=".24" stop-color="#000" stop-opacity=".02"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset=".76" stop-color="#000" stop-opacity=".02"/><stop offset=".94" stop-color="#000" stop-opacity=".15"/></linearGradient>`;
  const cizgi = koyu ? '#fff' : '#000';
  const kat = `<path d="${on}" fill="url(#${n}g)"/><path d="${DIKIS[kalip]}" fill="none" stroke="${cizgi}" stroke-opacity=".16" stroke-width="1.4"/><path d="${KOL[kalip]}" fill="none" stroke="${cizgi}" stroke-opacity=".2" stroke-width="1.4"/><path d="${on}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="1"/>`;
  let ic;
  if (u.cizim) {
    ic = cizimler[u.cizim]
      .replaceAll(GOVDE.relax(52), on).replaceAll(GOVDE.relax(44), arka)
      .replace(/<path d="M8 158 L64 179 M392 158 L336 179"[^>]*\/>/, '')
      .replace(/<g clip-path="[^"]*" stroke="#1F2B45".*?<\/g>/, '')
      .replace(/id="(sun4|cp5)"/g, `id="${n}$1"`).replace(/url\(#(sun4|cp5)\)/g, `url(#${n}$1)`);
    ic = `<defs>${golge}</defs>${ic}${kat}`;
  } else {
    ic = `<defs>${golge}</defs><path d="${on}" fill="${c.hex}"/>${kat}<path d="M150 28 C168 58 232 58 250 28 C230 38 170 38 150 28 Z" fill="#000" opacity=".3"/><path d="M138 28 C156 72 244 72 262 28 L250 27 C234 58 166 58 150 27 Z" fill="${c.yaka}"/>`;
  }
  const ad = KALIPLAR.find((k) => k.id === kalip).ad;
  const alt = u.tur === 'duz' ? `${c.ad}, ${ad} kalıp tişört` : `${u.cizim} tasarımlı ${c.ad} tişört, ${ad} kalıp`;
  return `<svg class="tisort" viewBox="-4 18 408 420" role="img" aria-label="${alt}">${ic}</svg>`;
}
