(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });

    navMenu.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.addEventListener('scroll', function () {
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 10);
  }, { passive: true });

  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var heroMedia = document.getElementById('heroMedia');
  var hero = document.querySelector('.hero');

  if (heroMedia && !reduceMotion) {
    if (window.matchMedia('(pointer:fine)').matches) {
      hero.addEventListener('mousemove', function (event) {
        var rect = hero.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        heroMedia.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
        heroMedia.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
      });

      hero.addEventListener('mouseleave', function () {
        heroMedia.style.setProperty('--ry', '0deg');
        heroMedia.style.setProperty('--rx', '0deg');
      });
    }

    var heroSection = document.querySelector('.hero');
    window.addEventListener('scroll', function () {
      var offset = Math.min(window.scrollY, 900);
      heroMedia.style.setProperty('--ty', (offset * 0.11).toFixed(1) + 'px');
      if (heroSection) {
        heroSection.style.setProperty('--hero-shift', (offset * 0.04).toFixed(1) + 'px');
      }
    }, { passive: true });
  }

  var fallbackSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#E9E1D5"/><stop offset="1" stop-color="#C9B7A5"/></linearGradient></defs>' +
    '<rect width="800" height="1000" fill="url(#g)"/>' +
    '<circle cx="400" cy="470" r="120" fill="none" stroke="#B05A3C" stroke-width="2" opacity=".5"/>' +
    '<text x="400" y="500" font-family="Georgia,serif" font-size="110" fill="#B05A3C" text-anchor="middle" opacity=".65">Â</text>' +
    '</svg>'
  );

  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.src = fallbackSvg;
      img.removeAttribute('data-fallback');
    });
  });

  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  var waNumber = '5511993513448';
  var form = document.getElementById('bookingForm');
  var status = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        if (status) {
          status.textContent = 'Confira os campos destacados para enviar o pedido.';
          status.style.color = '#B05A3C';
        }
        var invalid = form.querySelector(':invalid');
        if (invalid) invalid.focus();
        return;
      }

      var data = new FormData(form);
      var nome = (data.get('nome') || '').toString().trim();
      var whats = (data.get('whats') || '').toString().trim();
      var email = (data.get('email') || '').toString().trim();
      var objetivo = (data.get('objetivo') || '').toString().trim();
      var modalidade = (data.get('modalidade') || '').toString().trim();
      var horario = (data.get('horario') || '').toString().trim();
      var msg = (data.get('msg') || '').toString().trim();

      var lines = [
        'Olá! Quero agendar uma aula experimental gratuita na ÂNIMA Pilates.',
        '',
        'Nome: ' + nome,
        'WhatsApp: ' + whats
      ];

      if (email) lines.push('E-mail: ' + email);
      if (objetivo) lines.push('Objetivo: ' + objetivo);
      if (modalidade) lines.push('Modalidade: ' + modalidade);
      if (horario) lines.push('Melhor horário: ' + horario);
      if (msg) lines.push('', 'Mensagem: ' + msg);

      var url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(lines.join('\n'));

      if (status) {
        status.textContent = 'Abrindo o WhatsApp com sua mensagem pronta…';
        status.style.color = '#7E8F7A';
      }

      window.open(url, '_blank', 'noopener');

      if (status) {
        window.setTimeout(function () {
          status.textContent = 'Se o WhatsApp não abrir, ligue ou chame no (11) 99351-3448.';
          status.style.color = '#6F655B';
        }, 2500);
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;

      var navHeight = nav ? nav.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;

      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      } else {
        window.scrollTo(0, top);
      }

      event.preventDefault();
    });
  });
})();
