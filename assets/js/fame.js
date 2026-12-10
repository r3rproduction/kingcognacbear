/* King Cognac Bear — bascule de langue FR / EN (data-fr / data-en).
   Aucune dépendance externe. */
(function () {
  'use strict';

  var STORAGE_KEY = 'kcb-lang';
  var currentLang = 'fr';

  function applyLang(lang) {
    currentLang = lang;
    var html = document.documentElement;
    html.setAttribute('lang', lang === 'en' ? 'en' : 'fr');
    var nodes = document.querySelectorAll('[data-fr][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var text = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
      if (text !== null) {
        el.textContent = text;
      }
    }
    var buttons = document.querySelectorAll('.lang button[data-set-lang]');
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var active = btn.getAttribute('data-set-lang') === lang;
      if (active) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
  }

  /* Paiement PayPal non branché : le bouton Télécharger affiche la note,
     aucun fichier MP3 n'est distribué (modèle famestyle). */
  function showPaymentNote() {
    var msg = document.getElementById('payment-msg');
    if (!msg) return;
    msg.textContent = currentLang === 'fr'
      ? 'Paiement bientôt disponible \u2014 le paiement PayPal n\u2019est pas encore branch\u00e9.'
      : 'Payment coming soon \u2014 PayPal payment is not connected yet.';
  }

  function storedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'fr') {
        return saved;
      }
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
    return 'fr';
  }

  function init() {
    var buttons = document.querySelectorAll('.lang button[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-set-lang'));
      });
    }
    var btns = document.querySelectorAll('.dl-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', showPaymentNote);
    }
    applyLang(storedLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
