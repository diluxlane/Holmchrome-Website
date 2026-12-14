/* Credits card for the HOLMCHROME concept project. Adds an "i" control next to
   the menu's presenter line and opens the credits / terms / copyright card. */
(function () {
  var KART = null, PERDE = null, BTN = null, SON_ODAK = null;

  function el(t, c, txt) {
    var n = document.createElement(t);
    if (c) n.className = c;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function kartKur() {
    PERDE = el('div'); PERDE.id = 'zy-perde';
    KART = el('section'); KART.id = 'zy-kart';
    KART.setAttribute('role', 'dialog');
    KART.setAttribute('aria-modal', 'true');
    KART.setAttribute('aria-labelledby', 'zy-baslik');

    var kapat = el('button', null, '\u00d7');
    kapat.id = 'zy-kapat'; kapat.type = 'button'; kapat.setAttribute('aria-label', 'Close');
    KART.appendChild(kapat);

    var h = el('h2', null, 'HOLMCHROME'); h.id = 'zy-baslik'; KART.appendChild(h);

    KART.appendChild(el('p', 'zy-etiket', 'Credits'));
    var p1 = el('p');
    p1.appendChild(document.createTextNode('Inspired by HOLM'));
    p1.appendChild(document.createElement('br'));
    p1.appendChild(document.createTextNode('Presented by '));
    var a1 = el('a', null, 'Zyberlane \u2197');
    a1.href = 'https://zyberlane.com'; a1.target = '_blank'; a1.rel = 'noopener';
    p1.appendChild(a1);
    KART.appendChild(p1);

    KART.appendChild(el('p', 'zy-etiket', 'Concept'));
    KART.appendChild(el('p', null,
      'HOLMCHROME is a concept project presented by Zyberlane, a studio building real-time 3D for the web. It is a design demonstration, not the original site, and it has no connection to the site it was inspired by. The film stock, names, clients and awards shown here are fictional, and the portraits were generated with AI.'));

    KART.appendChild(el('p', 'zy-etiket', 'Terms'));
    KART.appendChild(el('p', null,
      'This site is a portfolio demonstration. Nothing on it is for sale, and no bookings or commissions are taken through it.'));

    KART.appendChild(el('p', 'zy-etiket', 'Copyright'));
    KART.appendChild(el('p', null,
      '\u00a9 2026 Zyberlane. All trademarks and brand names belong to their respective owners.'));

    var alt = el('p', 'zy-alt');
    var pa = el('a', null, 'Privacy'); pa.href = '/privacy';
    var ia = el('a', null, 'Imprint'); ia.href = '/imprint';
    alt.appendChild(pa); alt.appendChild(ia);
    KART.appendChild(alt);

    document.body.appendChild(PERDE);
    document.body.appendChild(KART);

    kapat.addEventListener('click', kapatKart);
    PERDE.addEventListener('click', kapatKart);
    KART.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); kapatKart(); }
      if (e.key === 'Tab') {
        var f = KART.querySelectorAll('button, a[href]');
        if (!f.length) return;
        var ilk = f[0], son = f[f.length - 1];
        if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
        else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
      }
    });
  }

  function acKart() {
    if (!KART) kartKur();
    SON_ODAK = document.activeElement;
    PERDE.classList.add('acik');
    KART.classList.add('acik');
    BTN.setAttribute('aria-expanded', 'true');
    var k = KART.querySelector('#zy-kapat');
    if (k) k.focus();
  }

  function kapatKart() {
    if (!KART) return;
    PERDE.classList.remove('acik');
    KART.classList.remove('acik');
    if (BTN) { BTN.setAttribute('aria-expanded', 'false'); BTN.focus(); }
    else if (SON_ODAK) SON_ODAK.focus();
  }

  function dugmeEkle() {
    var panel = document.getElementById('menu-panel');
    if (!panel) return false;
    if (document.getElementById('zy-i')) return true;
    var imza = panel.querySelector('a.m-imza');
    if (!imza) return false;
    var satir = el('div', 'zy-satir');
    imza.parentNode.insertBefore(satir, imza);
    satir.appendChild(imza);
    BTN = el('button', null, 'i');
    BTN.id = 'zy-i'; BTN.type = 'button';
    BTN.setAttribute('aria-label', 'Credits, terms and copyright');
    BTN.setAttribute('aria-expanded', 'false');
    satir.appendChild(BTN);
    BTN.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation(); acKart();
    });
    return true;
  }

  function basla() {
    if (dugmeEkle()) return;
    var goz = new MutationObserver(function () {
      if (dugmeEkle()) goz.disconnect();
    });
    goz.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && KART && KART.classList.contains('acik')) kapatKart();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla);
  else basla();
})();
