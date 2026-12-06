// Bütün HTML sayfalarını üretir:  node tools/build.mjs
// Ürün, renk ve fiyatlar assets/shop/urunler.js içinde; HTML dosyalarını elle değiştirmeyin.
import { writeFileSync } from 'node:fs';
import { URUNLER, RENKLER, KALIPLAR, BEDENLER, bul, sayfa, fiyatYaz, tisort } from '../assets/shop/urunler.js';

const V = '17';
const YAYIN = 'https://ardanyan.github.io/nitore/';
const ok = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const kalp = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z"/></svg>';

const linkler = `<div class="closing__links">
      <div class="grid">
        <div class="span-6 stack-4"><img class="alt-logo" src="assets/nitore-wordmark.png" alt="NITORE" loading="lazy"><p class="footer__lede">Unisex pamuklu tişörtler. Yaz 2027.</p></div>
        <div class="span-3 footer__col"><h3>Mağaza</h3><ul><li><a href="tisortler.html">Tüm tişörtler</a></li><li><a href="secki.html">Tasarımlı seçki</a></li></ul></div>
        <div class="span-3 footer__col"><h3>Bilgi</h3><ul><li><a href="index.html#kumas">Kumaş</a></li><li><a href="index.html#kaliplar">Kalıplar</a></li></ul></div>
      </div>
      <div class="footer__legal"><span>&copy; 2026 NITORE. Renkler ekranda yaklaşık görünür.</span>
        <a class="credits" href="fotograflar.html">Fotoğraflar: Wikimedia Commons</a></div>
    </div>`;
const kapanis = `<footer class="footer closing" id="satis" aria-labelledby="close-h"><div class="wrap">
    <div class="closing__cta close--photo">
      <div class="section-head--split"><div><h2 id="close-h">Tişörtler 2027 yazında satışta</h2><p class="t-lead">Türkiye'nin her yerine gönderilecek.</p></div>
      <a class="btn btn--primary" href="tisortler.html">Tişörtleri gör${ok}</a></div>
      <div class="close__media"><img src="assets/img/renk.webp" alt="Ahşap askılarda yan yana duran tişörtler" width="1600" height="1000" loading="lazy" data-source="stand-in" data-subject="askıda tişörtler"></div>
    </div>
    ${linkler}
  </div></footer>`;
const altbilgi = `<footer class="footer alt"><div class="wrap">${linkler}</div></footer>`;

const menu = (dosya, href, ad, ek = '') => `href="${href}"${dosya === href ? ' aria-current="page"' : ''}>${ad}${ek}</a>`;
const bas = ({ baslik, aciklama, dosya, govde, ana = false }) => `<!doctype html>
<html lang="tr" data-type="product" data-radius="sharp" data-buttons="solid" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${baslik}</title>
<meta name="description" content="${aciklama}">
<meta property="og:type" content="website">
<meta property="og:title" content="${baslik}">
<meta property="og:description" content="${aciklama}">
<meta property="og:image" content="${YAYIN}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/nitore-n.png" type="image/png">
<meta name="theme-color" content="#eeeae0">
<link rel="canonical" href="${YAYIN}${ana ? '' : dosya}">
<meta name="site-kind" content="other">
<meta name="page-type" content="product">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..700,0..100,0..1&family=Figtree:wght@400..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<link rel="stylesheet" href="assets/shop/magaza.css?v=${V}">
${ana ? `<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>` : ''}
</head>
<body>
<header class="nav nav--split">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">İçeriğe geç</a>
    <a class="nav__logo" href="${ana ? '#top' : 'index.html'}"><img src="assets/nitore-wordmark.png" alt="NITORE"></a>
    <nav class="nav__links" aria-label="Ana menü">
      <div class="nav__item"><a class="nav__link" ${menu(dosya, 'tisortler.html', 'Tişörtler')}</div>
      <div class="nav__item"><a class="nav__link" ${menu(dosya, 'secki.html', 'Seçki')}</div>
      <div class="nav__item"><a class="nav__link" href="${ana ? '' : 'index.html'}#kumas">Kumaş</a></div>
      <div class="nav__item"><a class="nav__link" href="${ana ? '' : 'index.html'}#kaliplar">Kalıplar</a></div>
    </nav>
    <div class="nav__actions">
      <a class="nav__link" ${menu(dosya, 'favoriler.html', 'Favoriler', '<span class="adet" data-adet="favori"></span>')}
      <a class="nav__link nav__sepet" ${menu(dosya, 'sepet.html', 'Sepet', '<span class="adet" data-adet="sepet"></span>')}
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menü"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</header>
<main id="top"${ana ? '' : ' class="magaza"'}>
${govde}
</main>
${ana ? kapanis : altbilgi}
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
${ana ? '<script type="module" src="assets/layout/layout.js"></script>\n' : ''}<script type="module" src="assets/shop/magaza.js?v=${V}"></script>
</body>
</html>
`;

const kart = (u, sinif = '') => `<article class="kart ${sinif}" data-tur="${u.tur}" data-renk="${u.renk.id}">
  <a class="kart__link" href="${sayfa(u)}"><div class="kart__resim">${tisort(u, u.tur === 'duz' ? 'regular' : 'relax')}</div>
  <h3>${u.ad}</h3><p>${u.tur === 'duz' ? '3 kalıp, 200 g/m²' : u.teknik}</p><p>${fiyatYaz(u)}</p></a>
  <button class="kalp" type="button" data-favori="${u.id}" aria-pressed="false" aria-label="${u.ad}: favori">${kalp}</button></article>`;
const kartlar = (liste, sinif) => liste.map((u) => kart(u, sinif)).join('\n');
const spek = (ciftler) => `<ul class="rows rows--spec">${ciftler.map(([a, b]) => `<li><span class="rows__name">${a}</span><span class="rows__value">${b}</span></li>`).join('')}</ul>`;

/* ---------- Ana sayfa ---------- */
const anaGovde = `
<section class="hero hero--photo" data-enter data-calm="right" aria-labelledby="hero-h">
  <picture class="hero__bg" style="--ly-pos: 50% 40%; --ly-pos-phone: 50% 12%"><source media="(max-width: 1023px)" srcset="assets/img/hero-tel.webp"><img src="assets/img/hero.webp" alt="Düz beyaz, bol kesim tişört giymiş biri, açık havada" width="1920" height="1200" fetchpriority="high" data-source="stand-in" data-subject="düz beyaz tişört"></picture>
  <div class="wrap"><div class="hero-text"><div class="hero__text">
    <h1 id="hero-h">On renkte unisex tişört</h1>
    <p class="hero__lead">200 g/m², %100 pamuk. Regular, Relax ve Oversize olmak üzere üç kalıp. 2027 yazında satışta.</p>
    <div class="btn-row"><a class="btn btn--primary" href="tisortler.html">Tişörtleri gör${ok}</a><a class="btn btn--secondary" href="#kaliplar">Kalıpları karşılaştır</a></div>
  </div></div></div>
</section>

<section class="section" id="temel" aria-labelledby="temel-h"><div class="wrap">
  <div class="section-head section-head--row"><div><h2 id="temel-h">Düz tişörtler</h2></div><a class="link" href="tisortler.html?tur=duz">10 rengi gör</a></div>
  <div class="grid fill vitrin">${kartlar(['kirik-beyaz', 'komur', 'kum', 'adacayi'].map(bul), 'span-3')}</div>
</div></section>

<section class="section" id="kumas" aria-labelledby="kumas-h"><div class="wrap grid grid--top">
  <div class="span-5">
    <div class="section-head"><h2 id="kumas-h">Pamuklu tişört kumaşı</h2><p>Düz tişörtlerin on rengi de aynı kumaştan: metrekaresi 200 gram gelen pamuk süprem.</p></div>
    ${spek([['İçerik', '%100 pamuk'], ['Ağırlık', '200 g/m²'], ['Yaka', 'Ribana bisiklet yaka']])}
  </div>
  <figure class="develop span-6 start-7" data-moment="picture-develops"><img src="assets/img/pamuk.webp" alt="Dalında açılmış beyaz pamuk kozası" width="1600" height="1000" loading="lazy" data-source="stand-in" data-subject="pamuk"></figure>
</div></section>

<section class="section ground-surface" id="kaliplar" aria-labelledby="kalip-h"><div class="wrap">
  <div class="section-head"><h2 id="kalip-h">Üç tişört kalıbı</h2></div>
  <div class="grid fill vitrin">${KALIPLAR.map((k, i) => `<div class="kalip span-4">${tisort(bul(['gece-mavisi', 'kiremit', 'su-yesili'][i]), k.id)}<h3>${k.ad}</h3><p>${k.not}</p></div>`).join('\n')}</div>
</div></section>

<section class="section ground-brand" id="secki" aria-labelledby="secki-h"><div class="wrap">
  <div class="section-head section-head--row"><div><h2 id="secki-h">Tasarımlı tişörtler</h2></div><a class="link" href="secki.html">6 tasarımı gör</a></div>
  <div class="grid fill vitrin">${kartlar(['yaprak-dali', 'ufuk', 'gun-batimi', 'n-ritim'].map(bul), 'span-3')}</div>
</div></section>`;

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
  <div class="bos" data-yok hidden><p>Bu renkte tasarımlı tişört yok.</p><button class="btn btn--secondary" type="button" data-temizle>Süzgeci temizle</button></div>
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
      <h1>${u.ad}</h1><p class="urun__fiyat">${fiyatYaz(u)}</p><p>${u.metin}</p>
      ${duz ? renkler : ''}
      <fieldset class="alan"><legend class="alan__ad">Kalıp</legend><div class="secenek">${KALIPLAR.map((k) => `<label><input type="radio" name="kalip" value="${k.id}"${k.id === ilk ? ' checked' : ''}><span>${k.ad}</span></label>`).join('')}</div><p class="alan__not" data-kalip-not>${KALIPLAR.find((k) => k.id === ilk).not}</p></fieldset>
      <fieldset class="alan"><legend class="alan__ad">Beden</legend><div class="secenek">${BEDENLER.map((b) => `<label><input type="radio" name="beden" value="${b}"><span>${b}</span></label>`).join('')}</div><p class="hata" data-hata role="alert" hidden>Sepete eklemek için beden seçin.</p></fieldset>
      <div class="urun__al"><button class="btn btn--primary" type="submit">Sepete ekle</button><button class="kalp kalp--buyuk" type="button" data-favori="${u.id}" aria-pressed="false" aria-label="${u.ad}: favori">${kalp}</button></div>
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
    <form class="odeme-form" data-odeme-form novalidate>
      <h2>Teslimat bilgileri</h2>
      <div class="odeme-iki">${alan('ad', 'Ad soyad', 'text', 'name', 'Adınızı ve soyadınızı yazın.', 'tam')}${alan('eposta', 'E-posta', 'email', 'email', 'İçinde @ olan bir e-posta adresi yazın.', 'tam')}${alan('adres', 'Adres', 'text', 'street-address', 'Mahalle, sokak ve kapı numarasını yazın.', 'tam')}${alan('ilce', 'İlçe', 'text', 'address-level2', 'İlçenizi yazın.')}${alan('il', 'İl', 'text', 'address-level1', 'İlinizi yazın.')}</div>
      <h2>Ödeme yöntemi</h2><p>Kart bilgisi bu demoda istenmiyor.</p>
      <button class="btn btn--primary" type="submit">Demo siparişi dene</button>
      <p class="durum" role="status" data-durum></p>
    </form>
    <aside class="ozet" aria-labelledby="ozet-h"><h2 id="ozet-h">Sepetiniz</h2><div data-ozet></div><a class="link" href="sepet.html">Sepeti düzenle</a></aside>
  </div></div>`;

const kaynak = (ad, dosya, kim) => `<li><span class="rows__name">${ad}</span><a class="rows__value" href="https://commons.wikimedia.org/wiki/File:${dosya}">${kim}</a></li>`;
const foto = `<div class="wrap dar"><div class="baslik"><h1>Fotoğraf kaynakları</h1><p>Fotoğraflar geçicidir; NITORE'nin kendi çekimleriyle değişecek. Hepsi CC0 lisanslıdır ve kırpılmıştır.</p></div>
<ul class="rows">${kaynak('Beyaz tişört', 'Serge_2017-05-10_(Unsplash).jpg', 'serge, Unsplash')}${kaynak('Pamuk kozası', 'COTTON_open_boll_bloom_(48948371196).jpg', 'Alabama Extension')}${kaynak('Askıda tişörtler', 'Jeff_Sheldon_2014-11-18_(Unsplash_Lj1S1_KD61k).jpg', 'Jeff Sheldon, Unsplash')}</ul></div>`;

const favoriler = `<div class="wrap"><div class="baslik"><h1>Favoriler</h1><p>Favoriler yalnızca bu tarayıcıda saklanır.</p></div><h2 class="gizli">Favori ürünler</h2>
<div class="raf" data-favoriler hidden>${kartlar(URUNLER)}</div>
<div class="bos" data-yok><p>Henüz favoriniz yok. Beğendiğiniz tişörtün üstündeki kalbe dokunun.</p><a class="btn btn--primary" href="tisortler.html">Tişörtleri gör</a></div></div>`;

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
