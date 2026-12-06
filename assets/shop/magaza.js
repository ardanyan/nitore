// Sepet, favoriler ve süzgeç. Her şey yalnızca ziyaretçinin tarayıcısında saklanır.
import { bul, sayfa, fiyat, fiyatYaz, tl, tisort, KALIPLAR, BEDENLER } from './urunler.js';

const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const bellek = {};
const oku = (a) => {
  try { const v = JSON.parse(localStorage.getItem(`nitore-${a}`)); return Array.isArray(v) ? v : bellek[a] || []; } catch { return bellek[a] || []; }
};
const kaydet = (a, v) => {
  bellek[a] = v;
  try { localStorage.setItem(`nitore-${a}`, JSON.stringify(v)); } catch { /* depolama kapalı: bu sayfada kalır */ }
  ciz();
};
const sepetOku = () => oku('sepet').filter((s) => s && bul(s.id) && KALIPLAR.some((k) => k.id === s.kalip) && BEDENLER.includes(s.beden) && Number.isInteger(s.adet) && s.adet > 0 && s.adet < 11);
const favoriOku = () => oku('favori').filter(bul);
const kalipAdi = (id) => KALIPLAR.find((k) => k.id === id).ad;

function toplam(sepet) {
  if (sepet.some((s) => fiyat(bul(s.id)) == null)) return 'Fiyat yakında';
  return tl(sepet.reduce((t, s) => t + fiyat(bul(s.id)) * s.adet, 0));
}

function ciz() {
  const sepet = sepetOku();
  const favori = favoriOku();
  const adet = sepet.reduce((t, s) => t + s.adet, 0);
  const sayac = (ad, n) => $$(`[data-adet="${ad}"]`).forEach((e) => { e.textContent = n; e.hidden = !n; });
  sayac('sepet', adet);
  sayac('favori', favori.length);
  $$('[data-favori]').forEach((b) => b.setAttribute('aria-pressed', favori.includes(b.dataset.favori)));
  const fl = $('[data-favoriler]');
  if (fl) {
    $$('.kart', fl).forEach((k) => { k.hidden = !favori.includes($('[data-favori]', k).dataset.favori); });
    fl.hidden = !favori.length;
    $('[data-yok]').hidden = favori.length > 0;
  }
  const sp = $('[data-sepet]');
  if (sp) sepetCiz(sp, sepet, adet);
  const oz = $('[data-ozet]');
  if (oz) {
    oz.innerHTML = sepet.length
      ? `<ul class="rows">${sepet.map((s) => `<li><span class="rows__name">${bul(s.id).ad}</span><span class="rows__value">${s.adet} adet</span><p>${kalipAdi(s.kalip)}, ${s.beden}</p></li>`).join('')}<li><span class="rows__name">Toplam</span><span class="rows__value">${toplam(sepet)}</span></li></ul>`
      : '<p>Sepetiniz boş.</p>';
  }
}

function sepetCiz(kok, sepet, adet) {
  if (!sepet.length) {
    kok.innerHTML = '<div class="bos"><p>Sepetiniz boş.</p><a class="btn btn--ana" href="tisortler.html">Tişörtleri gör</a></div>';
    return;
  }
  const satir = (s, i) => {
    const u = bul(s.id);
    return `<li class="satir">
      <a class="satir__resim" href="${sayfa(u)}" tabindex="-1" aria-hidden="true">${tisort(u, s.kalip)}</a>
      <div class="satir__ad"><h2><a href="${sayfa(u)}">${u.ad}</a></h2><p>${kalipAdi(s.kalip)} kalıp, ${s.beden} beden</p><p>${fiyatYaz(u)}</p></div>
      <div class="sayi"><button type="button" data-islem="eksi" data-i="${i}" aria-label="${u.ad}: bir azalt"${s.adet === 1 ? ' disabled' : ''}>−</button><span>${s.adet}</span><button type="button" data-islem="arti" data-i="${i}" aria-label="${u.ad}: bir artır"${s.adet === 10 ? ' disabled' : ''}>+</button></div>
      <button class="sil" type="button" data-islem="sil" data-i="${i}" aria-label="Çıkar: ${u.ad}">Çıkar</button></li>`;
  };
  kok.innerHTML = `<div class="iki"><ul class="satirlar">${sepet.map(satir).join('')}</ul>
    <aside class="ozet" aria-labelledby="ozet-h"><h2 id="ozet-h">Özet</h2><ul class="rows"><li><span class="rows__name">Ürün</span><span class="rows__value">${adet} adet</span></li><li><span class="rows__name">Toplam</span><span class="rows__value">${toplam(sepet)}</span></li></ul><a class="btn btn--ana" href="odeme.html">Ödemeye geç</a><p>Satış 2027 yazında başlıyor. Ödeme adımı şimdilik demo.</p></aside></div>`;
}

document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-favori]');
  if (f) {
    const l = favoriOku();
    const id = f.dataset.favori;
    kaydet('favori', l.includes(id) ? l.filter((x) => x !== id) : [...l, id]);
    return;
  }
  const b = e.target.closest('[data-islem]');
  if (!b) return;
  const l = sepetOku();
  const i = +b.dataset.i;
  const is = b.dataset.islem;
  if (is === 'sil') l.splice(i, 1); else l[i].adet += is === 'arti' ? 1 : -1;
  kaydet('sepet', l);
  // Liste yeniden çizildi: klavye odağı kaybolmasın
  const hedef = $(`[data-islem="${is}"][data-i="${i}"]:not([disabled])`) || $(`.sayi [data-i="${i}"]:not([disabled])`) || $('[data-sepet] button:not([disabled]), [data-sepet] .btn');
  hedef?.focus();
});

const urun = $('[data-urun]');
if (urun) {
  const kalipGoster = () => {
    const k = urun.elements.kalip.value;
    $$('[data-kalip]', urun).forEach((d) => { d.hidden = d.dataset.kalip !== k; });
    $('[data-kalip-not]', urun).textContent = KALIPLAR.find((x) => x.id === k).not;
  };
  const durum = $('[data-durum]', urun);
  urun.addEventListener('change', (e) => {
    if (e.target.name === 'kalip') kalipGoster();
    if (e.target.name === 'beden') $('[data-hata]', urun).hidden = true;
    durum.textContent = '';
  });
  kalipGoster();
  urun.addEventListener('submit', (e) => {
    e.preventDefault();
    const beden = urun.elements.beden.value;
    const kalip = urun.elements.kalip.value;
    const id = urun.dataset.urun;
    if (!beden) { $('[data-hata]', urun).hidden = false; $('[name="beden"]', urun).focus(); return; }
    const l = sepetOku();
    const v = l.find((s) => s.id === id && s.kalip === kalip && s.beden === beden);
    if (v && v.adet >= 10) { durum.textContent = 'Aynı üründen en fazla 10 adet eklenebilir.'; return; }
    if (v) v.adet++; else l.push({ id, kalip, beden, adet: 1 });
    kaydet('sepet', l);
    durum.innerHTML = `${kalipAdi(kalip)}, ${beden} beden sepete eklendi. <a href="sepet.html">Sepeti gör</a>`;
  });
}

const suz = $('[data-suzgec]');
if (suz) {
  const p = new URLSearchParams(location.search);
  let tur = ['duz', 'tasarim'].includes(p.get('tur')) ? p.get('tur') : '';
  let renk = $$('[data-renk]', suz).some((b) => b.dataset.renk === p.get('renk')) ? p.get('renk') : '';
  const uygula = () => {
    let n = 0;
    $$('[data-raf] .kart').forEach((k) => {
      k.hidden = !((!tur || k.dataset.tur === tur) && (!renk || k.dataset.renk === renk));
      if (!k.hidden) n++;
    });
    $$('[data-tur]', suz).forEach((b) => b.setAttribute('aria-pressed', b.dataset.tur === tur));
    $$('[data-renk]', suz).forEach((b) => b.setAttribute('aria-pressed', b.dataset.renk === renk));
    $('[data-sonuc]').textContent = `${n} tişört`;
    $('[data-yok]').hidden = n > 0;
    const q = new URLSearchParams();
    if (tur) q.set('tur', tur);
    if (renk) q.set('renk', renk);
    history.replaceState(null, '', location.pathname + (q.toString() ? `?${q}` : ''));
  };
  suz.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if ('tur' in b.dataset) tur = b.dataset.tur; else renk = renk === b.dataset.renk ? '' : b.dataset.renk;
    uygula();
  });
  $('[data-temizle]').addEventListener('click', () => { tur = ''; renk = ''; uygula(); $('[data-tur]', suz).focus(); });
  uygula();
}

const form = $('[data-odeme-form]');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const hatali = $$('input', form).filter((i) => {
      const y = !i.value.trim() || !i.checkValidity();
      i.setAttribute('aria-invalid', y);
      $(`#${i.id}-h`).hidden = !y;
      return y;
    });
    const d = $('[data-durum]', form);
    if (hatali.length) { d.textContent = `${hatali.length} alanı düzeltin.`; hatali[0].focus(); return; }
    d.textContent = sepetOku().length ? 'Form çalışıyor. Bu bir demo olduğu için sipariş oluşmadı ve bilgileriniz gönderilmedi.' : 'Sepetiniz boş. Önce bir tişört ekleyin.';
  });
}
const menuDugme = $('.menu-ac');
const menuAc = (ac) => { $('#menu').classList.toggle('acik', ac); menuDugme.setAttribute('aria-expanded', ac); };
menuDugme.addEventListener('click', () => menuAc(menuDugme.getAttribute('aria-expanded') !== 'true'));
$('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) menuAc(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#menu.acik')) { menuAc(false); menuDugme.focus(); } });
matchMedia('(min-width: 768px)').addEventListener('change', () => menuAc(false));
addEventListener('storage', ciz);
addEventListener('pageshow', (e) => { if (e.persisted) ciz(); });
ciz();
