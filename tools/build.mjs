// Bütün HTML sayfalarını üretir:  node tools/build.mjs
// Ürün, renk ve fiyatlar assets/shop/urunler.js içinde; HTML dosyalarını elle değiştirmeyin.
import { writeFileSync } from 'node:fs';
import { URUNLER, RENKLER, KALIPLAR, BEDENLER, bul, sayfa, fiyatYaz, tisort } from '../assets/shop/urunler.js';

const V = '22';
const YAYIN = 'https://ardanyan.github.io/nitore/';
const kalp = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z"/></svg>';
const canta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Zm4 0V7a3 3 0 0 1 6 0v1"/></svg>';

const altbilgi = `<footer class="alt"><div class="wrap">
  <div class="alt__ic">
    <div><img class="alt__logo" src="assets/nitore-wordmark.png" alt="NITORE" width="167" height="22" loading="lazy"><p>Unisex pamuklu tişörtler.<br>2027 yazında Türkiye'nin her yerine.</p></div>
    <nav aria-labelledby="alt-m"><h2 id="alt-m">Mağaza</h2><ul><li><a href="tisortler.html">Tüm tişörtler</a></li><li><a href="secki.html">Tasarımlı seçki</a></li></ul></nav>
    <nav aria-labelledby="alt-b"><h2 id="alt-b">Bilgi</h2><ul><li><a href="index.html#kaliplar">Kalıplar</a></li><li><a href="index.html#kumas">Kumaş</a></li></ul></nav>
  </div>
  <div class="alt__son"><span>&copy; 2026 NITORE. Renkler ekranda yaklaşık görünür.</span><a href="fotograflar.html">Fotoğraf kaynakları</a></div>
</div></footer>`;

const menu = (dosya, href, ad, sinif = '') => `<a${sinif} href="${href}"${dosya === href ? ' aria-current="page"' : ''}>${ad}</a>`;
const arac = (dosya, href, ad, svg, tur) => `<a class="arac" href="${href}"${dosya === href ? ' aria-current="page"' : ''}>${svg}<span class="gizli">${ad}</span><span class="adet" data-adet="${tur}" hidden></span></a>`;
const bas = ({ baslik, aciklama, dosya, govde, ana = false }) => `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${baslik}</title>
<meta name="description" content="${aciklama}">
<meta property="og:type" content="website">
<meta property="og:title" content="${baslik}">
<meta property="og:description" content="${aciklama}">
<meta property="og:image" content="${YAYIN}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="assets/nitore-n.png" type="image/png">
<link rel="canonical" href="${YAYIN}${ana ? '' : dosya}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/shop/tema.css?v=${V}">
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="cubuk"><div class="wrap cubuk__ic">
  <div>
    <button class="arac menu-ac" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menü"><svg class="ac" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5h16M4 15.5h16"/></svg><svg class="kapat" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <nav class="menu" id="menu" aria-label="Ana menü">${menu(dosya, 'tisortler.html', 'Tişörtler')}${menu(dosya, 'secki.html', 'Seçki')}${menu(dosya, 'index.html#kaliplar', 'Kalıplar')}${menu(dosya, 'index.html#kumas', 'Kumaş')}${menu(dosya, 'favoriler.html', 'Favoriler', ' class="menu__fav"')}</nav>
  </div>
  <a class="cubuk__logo" href="index.html"><img src="assets/nitore-wordmark.png" alt="NITORE ana sayfa" width="167" height="22"></a>
  <div class="araclar">${arac(dosya, 'favoriler.html', 'Favoriler', kalp, 'favori')}${arac(dosya, 'sepet.html', 'Sepet', canta, 'sepet')}</div>
</div></header>
<main id="icerik"${ana ? '' : ' class="magaza"'}>
${govde}
</main>
${altbilgi}
<script type="module" src="assets/shop/magaza.js?v=${V}"></script>
</body>
</html>
`;

const kart = (u, sinif = '') => `<article class="kart ${sinif}" data-tur="${u.tur}" data-renk="${u.renk.id}">
  <a class="kart__link" href="${sayfa(u)}"><div class="kart__resim">${tisort(u, u.tur === 'duz' ? 'regular' : 'relax')}</div>
  <h3>${u.ad}</h3><p>${u.tur === 'duz' ? 'Üç kalıp, 200 g/m²' : u.teknik}</p><p class="kart__fiyat">${fiyatYaz(u)}</p></a>
  <button class="kalp" type="button" data-favori="${u.id}" aria-pressed="false" aria-label="${u.ad}: favori">${kalp}</button></article>`;
const kartlar = (liste, sinif) => liste.map((u) => kart(u, sinif)).join('\n');
const spek = (ciftler) => `<ul class="rows">${ciftler.map(([a, b]) => `<li><span class="rows__name">${a}</span><span class="rows__value">${b}</span></li>`).join('')}</ul>`;

/* ---------- Ana sayfa ---------- */
// Renk duvarı: her tişört kendi renginin açık tonunda; yazı rengi kontrasta göre seçilir
const acik = (hex) => [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.8 + 51));
const parlaklik = (c) => c.map((x) => { const v = x / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
const duvar = (r) => { const z = acik(r.hex); return `<a href="urun-${r.id}.html" style="--c:rgb(${z});--y:${parlaklik(z) > 0.179 ? '#111' : '#fff'}">${tisort(bul(r.id), 'relax')}<span>${r.ad}</span></a>`; };

const anaGovde = `
<section class="acilis" aria-labelledby="acilis-h">
  <picture><source media="(max-width: 767px)" srcset="assets/img/hero-tel.webp"><img src="assets/img/hero.webp" alt="Düz beyaz, bol kesim tişört giymiş biri, açık havada" width="1920" height="1200" fetchpriority="high"></picture>
  <div class="acilis__metin"><h1 id="acilis-h">On renkte unisex tişört</h1><p>%100 pamuk, 200 g/m². Regular, Relax ve Oversize kalıplarda. 2027 yazında satışta.</p><a class="btn btn--ana" href="tisortler.html">Tişörtleri gör</a></div>
</section>

<section class="bolum wrap" aria-labelledby="renk-h">
  <div class="bolum__bas"><h2 id="renk-h">On renk</h2><a class="link" href="tisortler.html?tur=duz">Düz tişörtleri gör</a></div>
  <div class="duvar">${RENKLER.map(duvar).join('')}</div>
</section>

<section class="bolum wrap" id="kaliplar" aria-labelledby="kalip-h">
  <div class="bolum__bas"><div><h2 id="kalip-h">Üç kalıp</h2><p>Her tişört üç kalıpta da seçilebilir.</p></div></div>
  <div class="kaliplar">${KALIPLAR.map((k) => `<div class="kalip"><div class="kalip__resim">${tisort(bul('komur'), k.id)}</div><h3>${k.ad}</h3><p>${k.not}</p></div>`).join('')}</div>
</section>

<section class="bolum wrap" aria-labelledby="secki-h">
  <div class="bolum__bas"><div><h2 id="secki-h">Tasarımlı seçki</h2><p>Altı çizim, her biri tek bir tişört renginde.</p></div><a class="link" href="secki.html">Seçkiyi gör</a></div>
  <div class="raf raf--uc">${kartlar(URUNLER.filter((u) => u.tur === 'tasarim'))}</div>
</section>

<section class="bolum wrap kumas" id="kumas" aria-labelledby="kumas-h">
  <img src="assets/img/renk.webp" alt="Ahşap askılarda yan yana duran tişörtler" width="1600" height="1000" loading="lazy">
  <div class="kumas__metin"><h2 id="kumas-h">Düz tişörtlerin kumaşı</h2><p>On rengin hepsi aynı kumaştan: metrekaresi 200 gram gelen pamuk süprem.</p>${spek([['İçerik', '%100 pamuk'], ['Ağırlık', '200 g/m²'], ['Yaka', 'Ribana bisiklet yaka']])}</div>
</section>`;

/* ---------- Mağaza sayfaları ---------- */
const turDugme = (id, ad, s) => `<button type="button" data-tur="${id}" aria-pressed="${s}">${ad}</button>`;
const liste = `<div class="wrap">
  <div class="baslik"><h1>Tişörtler</h1><p>Unisex, pamuklu, üç kalıpta.</p></div>
  <div class="suzgec" data-suzgec>
    <div class="secenek" role="group" aria-label="Tür">${turDugme('', 'Hepsi', true)}${turDugme('duz', 'Düz', false)}${turDugme('tasarim', 'Tasarımlı', false)}</div>
    <div class="noktalar" role="group" aria-label="Renk">${RENKLER.map((r) => `<button class="nokta" type="button" data-renk="${r.id}" aria-pressed="false" aria-label="${r.ad}" title="${r.ad}" style="--c:${r.hex}"></button>`).join('')}</div>
    <p class="sonuc" role="status" data-sonuc>${URUNLER.length} tişört</p>
  </div>
  <h2 class="gizli">Ürünler</h2>
  <div class="raf" data-raf>${kartlar(URUNLER)}</div>
  <div class="bos" data-yok hidden><p>Bu renkte tasarımlı tişört yok.</p><button class="btn btn--iki" type="button" data-temizle>Süzgeci temizle</button></div>
</div>`;

const secki = `<div class="wrap">
  <div class="baslik"><h1>Tasarımlı seçki</h1><p>Altı çizim, her biri tek bir tişört renginde. Çizimler taslak; son halleri koleksiyonla gelecek.</p></div>
  <h2 class="gizli">Tasarımlar</h2>
  <div class="raf raf--uc">${kartlar(URUNLER.filter((u) => u.tur === 'tasarim'))}</div>
</div>`;

const urunSayfasi = (u) => {
  const duz = u.tur === 'duz';
  const ilk = duz ? 'regular' : 'relax';
  const tasarimlar = URUNLER.filter((x) => x.tur === 'tasarim' && x !== u);
  const sira = URUNLER.indexOf(u);
  const benzer = duz ? [1, 2, 3, 4].map((i) => URUNLER[(sira + i) % RENKLER.length]) : tasarimlar.slice(0, 4);
  const renkler = `<div class="alan"><p class="alan__ad">Renk: ${u.renk.ad}</p><div class="noktalar">${RENKLER.map((r) => `<a class="nokta" href="urun-${r.id}.html"${r === u.renk ? ' aria-current="true"' : ''} aria-label="${r.ad}" title="${r.ad}" style="--c:${r.hex}"></a>`).join('')}</div></div>`;
  const ozellik = duz
    ? [['Kumaş', '%100 pamuk, 200 g/m²'], ['Yaka', 'Ribana bisiklet yaka'], ['Satış', 'Yaz 2027']]
    : [['Kumaş', u.id === 'cizgi' ? 'Çizgili pamuk' : '%100 pamuk, 200 g/m²'], ['Uygulama', u.teknik], ['Yeri', u.yer], ['Renk', u.renk.ad], ['Satış', 'Yaz 2027']];
  return `<div class="wrap">
  <nav class="yol" aria-label="Konum"><a href="${duz ? 'tisortler.html' : 'secki.html'}">${duz ? 'Tişörtler' : 'Seçki'}</a><span aria-hidden="true">/</span><span>${u.ad}</span></nav>
  <form class="urun" data-urun="${u.id}">
    <div class="urun__resim">${KALIPLAR.map((k) => `<div data-kalip="${k.id}"${k.id === ilk ? '' : ' hidden'}>${tisort(u, k.id)}</div>`).join('')}</div>
    <div class="urun__bilgi">
      <div class="urun__ust"><h1>${u.ad}</h1><p class="urun__fiyat">${fiyatYaz(u)}</p></div><p>${u.metin}</p>
      ${duz ? renkler : ''}
      <fieldset class="alan"><legend class="alan__ad">Kalıp</legend><div class="secenek">${KALIPLAR.map((k) => `<label><input type="radio" name="kalip" value="${k.id}"${k.id === ilk ? ' checked' : ''}><span>${k.ad}</span></label>`).join('')}</div><p class="alan__not" data-kalip-not>${KALIPLAR.find((k) => k.id === ilk).not}</p></fieldset>
      <fieldset class="alan"><legend class="alan__ad">Beden</legend><div class="secenek bedenler">${BEDENLER.map((b) => `<label><input type="radio" name="beden" value="${b}"><span>${b}</span></label>`).join('')}</div><p class="hata" data-hata role="alert" hidden>Sepete eklemek için beden seçin.</p></fieldset>
      <div class="urun__al"><button class="btn btn--ana" type="submit">Sepete ekle</button><button class="kalp kalp--buyuk" type="button" data-favori="${u.id}" aria-pressed="false" aria-label="${u.ad}: favori">${kalp}</button></div>
      <p class="durum" role="status" data-durum></p>
      ${spek(ozellik)}
    </div>
  </form>
  <div class="benzer"><h2>Diğer tişörtler</h2><div class="raf">${kartlar(benzer)}</div></div>
</div>`;
};

const alan = (id, ad, tip, oto, hata, ek = '') => `<div class="field ${ek}"><label for="${id}">${ad}</label><input id="${id}" name="${id}" type="${tip}" autocomplete="${oto}" required aria-describedby="${id}-h"><p class="field__error" id="${id}-h" hidden>${hata}</p></div>`;
const odeme = `<div class="wrap">
  <div class="baslik"><h1>Ödeme</h1><p>Bu sayfa bir demo. Satış başlamadı; yazdıklarınız kaydedilmez ve hiçbir yere gönderilmez.</p></div>
  <div class="iki">
    <form class="odeme" data-odeme-form novalidate>
      <h2>Teslimat bilgileri</h2>
      <div class="odeme__alanlar">${alan('ad', 'Ad soyad', 'text', 'name', 'Adınızı ve soyadınızı yazın.', 'tam')}${alan('eposta', 'E-posta', 'email', 'email', 'İçinde @ olan bir e-posta adresi yazın.', 'tam')}${alan('adres', 'Adres', 'text', 'street-address', 'Mahalle, sokak ve kapı numarasını yazın.', 'tam')}${alan('ilce', 'İlçe', 'text', 'address-level2', 'İlçenizi yazın.')}${alan('il', 'İl', 'text', 'address-level1', 'İlinizi yazın.')}</div>
      <h2>Ödeme yöntemi</h2><p>Kart bilgisi bu demoda istenmiyor.</p>
      <button class="btn btn--ana" type="submit">Demo siparişi dene</button>
      <p class="durum" role="status" data-durum></p>
    </form>
    <aside class="ozet" aria-labelledby="ozet-h"><h2 id="ozet-h">Sepetiniz</h2><div data-ozet></div><a class="link" href="sepet.html">Sepeti düzenle</a></aside>
  </div></div>`;

const kaynak = (ad, dosya, kim) => `<li><span class="rows__name">${ad}</span><a class="rows__value" href="https://commons.wikimedia.org/wiki/File:${dosya}">${kim}</a></li>`;
const foto = `<div class="wrap dar"><div class="baslik"><h1>Fotoğraf kaynakları</h1><p>Fotoğraflar geçicidir; NITORE'nin kendi çekimleriyle değişecek. Hepsi CC0 lisanslıdır ve kırpılmıştır.</p></div>
<ul class="rows">${kaynak('Beyaz tişört', 'Serge_2017-05-10_(Unsplash).jpg', 'serge, Unsplash')}${kaynak('Askıda tişörtler', 'Jeff_Sheldon_2014-11-18_(Unsplash_Lj1S1_KD61k).jpg', 'Jeff Sheldon, Unsplash')}</ul></div>`;

const favoriler = `<div class="wrap"><div class="baslik"><h1>Favoriler</h1><p>Favoriler yalnızca bu tarayıcıda saklanır.</p></div><h2 class="gizli">Favori ürünler</h2>
<div class="raf" data-favoriler hidden>${kartlar(URUNLER)}</div>
<div class="bos" data-yok><p>Henüz favoriniz yok. Beğendiğiniz tişörtün üstündeki kalbe dokunun.</p><a class="btn btn--ana" href="tisortler.html">Tişörtleri gör</a></div></div>`;

let n = 0;
const yaz = (dosya, baslik, aciklama, govde, ana) => { writeFileSync(new URL(`../${dosya}`, import.meta.url), bas({ dosya, baslik, aciklama, govde, ana })); n++; };
yaz('index.html', 'NITORE: on renkte unisex pamuklu tişört', '200 g/m² %100 pamuktan, Regular, Relax ve Oversize kalıplarda unisex tişörtler. 2027 yazında satışta.', anaGovde, true);
yaz('tisortler.html', 'Düz ve tasarımlı tişörtler | NITORE', 'On düz renk ve altı tasarım. Unisex, pamuklu, üç kalıpta tişörtler.', liste);
yaz('secki.html', 'Tasarımlı tişört seçkisi | NITORE', 'Her biri tek bir tişört rengi için çizilen altı tasarım.', secki);
for (const u of URUNLER) yaz(sayfa(u), `${u.ad} | NITORE`, `${u.metin} Unisex, ${u.id === 'cizgi' ? 'pamuklu' : '%100 pamuk, 200 g/m²'}, üç kalıp.`, urunSayfasi(u));
yaz('sepet.html', 'Sepet | NITORE', 'Sepetinizdeki NITORE tişörtleri.', '<div class="wrap"><div class="baslik"><h1>Sepet</h1></div><div data-sepet></div></div>');
yaz('favoriler.html', 'Favoriler | NITORE', 'Ayırdığınız NITORE tişörtleri.', favoriler);
yaz('odeme.html', 'Ödeme (demo) | NITORE', 'NITORE ödeme sayfasının demosu. Sipariş alınmaz.', odeme);
yaz('fotograflar.html', 'Fotoğraf kaynakları | NITORE', 'Sitede kullanılan geçici fotoğrafların kaynakları ve lisansları.', foto);
console.log(`${n} sayfa hazır`);
