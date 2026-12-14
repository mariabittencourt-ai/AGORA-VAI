/* Doces Delas Doceria — comportamento das páginas (lê tudo de dados.js) */
(function () {
  'use strict';
  var D = window.DADOS;
  if (!D) { return; }
  var BASE = document.body.getAttribute('data-base') || '';
  var REDUZ = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (html != null) { e.innerHTML = html; }
    return e;
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Links ---------- */
  function wa(msg) {
    return 'https://wa.me/' + D.negocio.whatsapp + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  var DESTINOS = {
    pedir: D.links.pedir,
    ifood: D.links.ifood,
    food99: D.links.food99,
    instagram: D.links.instagram,
    whatsapp: wa(),
    duvida: wa(D.mensagens.duvida),
    orcamento: wa(D.mensagens.orcamento),
    historia: BASE + 'index.html#historia',
    site: BASE + 'index.html'
  };
  var INTERNOS = { historia: 1, site: 1 };
  $$('[data-link]').forEach(function (a) {
    var k = a.getAttribute('data-link');
    if (!DESTINOS[k]) { return; }
    a.setAttribute('href', DESTINOS[k]);
    if (!INTERNOS[k]) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
  });

  /* ---------- Textos vindos do dados.js ---------- */
  var H = D.horario;
  var TEXTOS = {
    heroSub: D.hero.subtitulo,
    cupom: D.negocio.cupom,
    cupomTexto: D.negocio.cupomTexto,
    ifoodLegenda: D.links.ifoodLegenda,
    ifoodCurta: D.links.ifoodCurta || '',
    horarioTxt: H.texto,
    horarioFechado: H.textoFechado,
    sobreTexto: D.sobre.texto,
    instaUser: D.negocio.instagramUsuario,
    whatsTxt: D.negocio.whatsappExibicao
  };
  $$('[data-bind]').forEach(function (n) {
    var k = n.getAttribute('data-bind');
    if (TEXTOS[k] != null) { n.textContent = TEXTOS[k]; }
  });

  /* ---------- Imagens com fallback em CSS ---------- */
  function placeholder(nome, alt) {
    var p = el('span', 'ph');
    p.setAttribute('role', 'img');
    p.setAttribute('aria-label', alt || nome);
    p.innerHTML = '<span aria-hidden="true">✳</span><span class="ph__n">' + esc(nome) + '</span>';
    return p;
  }
  function falhou(img) {
    var nome = img.getAttribute('data-nome') || img.alt || 'Doces Delas';
    var alvo = img.getAttribute('data-logo') != null || img.classList.contains('rodape__logo') ||
      (img.parentNode && img.parentNode.classList.contains('logo'));
    if (alvo) {
      var t = el('span', 'logo__txt', esc(nome));
      t.setAttribute('role', 'img'); t.setAttribute('aria-label', img.alt);
      img.replaceWith(t);
    } else if (img.classList.contains('lk__avatar')) {
      var a = el('span', 'lk__avatar lk__avatar--ph', esc(nome));
      a.setAttribute('role', 'img'); a.setAttribute('aria-label', img.alt);
      img.replaceWith(a);
    } else {
      img.replaceWith(placeholder(nome, img.alt));
    }
  }
  function vigiar(img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { falhou(img); return; }
    img.addEventListener('error', function () { falhou(img); }, { once: true });
  }
  function foto(f, nome, w, h, eager) {
    var i = new Image();
    i.alt = f.alt || nome;
    i.width = w; i.height = h;
    i.decoding = 'async';
    i.loading = eager ? 'eager' : 'lazy';
    i.setAttribute('data-nome', nome);
    i.src = BASE + f.src;
    vigiar(i);
    return i;
  }
  $$('img[data-nome]').forEach(vigiar);

  /* ---------- Status aberto/fechado (America/Fortaleza) ---------- */
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  function agora() {
    var sim = new URLSearchParams(location.search).get('sim');
    var m = sim && sim.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
    if (m) {
      var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
      return { dia: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
    }
    var partes = new Intl.DateTimeFormat('en-US', { timeZone: D.negocio.fuso, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {};
    partes.forEach(function (p) { o[p.type] = p.value; });
    return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday), min: (+o.hour % 24) * 60 + (+o.minute) };
  }
  function status() {
    var n = agora();
    var aberto = H.dias.indexOf(n.dia) > -1 && n.min >= H.abre * 60 && n.min < H.fecha * 60;
    if (aberto) { return { aberto: true, txt: 'Aberto agora · até ' + H.fecha + 'h' }; }
    for (var k = 0; k < 8; k++) {
      var dia = (n.dia + k) % 7;
      if (H.dias.indexOf(dia) > -1 && (k > 0 || n.min < H.abre * 60)) {
        var quando = k === 0 ? 'hoje' : (k === 1 ? 'amanhã' : DIAS[dia]);
        return { aberto: false, txt: 'Fechado · abre ' + quando + ' às ' + H.abre + 'h' };
      }
    }
    return { aberto: false, txt: 'Fechado' };
  }
  function pintarStatus() {
    var s = status();
    $$('[data-status]').forEach(function (b) {
      b.classList.toggle('status--aberto', s.aberto);
      b.classList.toggle('status--fechado', !s.aberto);
      $('[data-status-txt]', b).textContent = s.txt;
    });
  }
  pintarStatus();
  setInterval(pintarStatus, 60000);

  /* ---------- Copiar cupom ---------- */
  $$('[data-copiar]').forEach(function (b) {
    var original = b.textContent;
    b.addEventListener('click', function () {
      var cod = D.negocio.cupom;
      function ok() {
        b.textContent = 'Copiado!';
        var live = b.parentNode.querySelector('[data-copiado-live]') || $('[data-copiado-live]', b.closest('section,div'));
        if (live) { live.textContent = 'Cupom ' + cod + ' copiado'; }
        setTimeout(function () { b.textContent = original; if (live) { live.textContent = ''; } }, 2200);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(cod).then(ok, legado);
      } else { legado(); }
      function legado() {
        var t = el('textarea'); t.value = cod; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) { /* sem suporte */ }
        t.remove(); ok();
      }
    });
  });

  /* ---------- Menu hambúrguer ---------- */
  var burger = $('#burger'), nav = $('#nav');
  if (burger && nav) {
    var fechar = function () { nav.classList.remove('nav--aberto'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu'); };
    burger.addEventListener('click', function () {
      var abre = !nav.classList.contains('nav--aberto');
      nav.classList.toggle('nav--aberto', abre);
      burger.setAttribute('aria-expanded', String(abre));
      burger.setAttribute('aria-label', abre ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { fechar(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fechar(); burger.focus(); } });
  }

  /* ---------- Marquee ---------- */
  var mq = $('#marquee');
  if (mq) {
    var seq = D.marquee.map(function (f, i) { return '<span>' + esc(f) + '</span><i>' + (i % 2 ? '✳' : '♡') + '</i>'; }).join('');
    mq.innerHTML = '<div class="marquee__grupo">' + seq + '</div><div class="marquee__grupo">' + seq + '</div>';
  }

  /* ---------- Slideshow do celular ---------- */
  var tela = $('#slides');
  if (tela) {
    var slides = D.fotos.hero.map(function (f, i) {
      var s = el('div', 'slide' + (i === 0 ? ' ativo' : ''));
      s.appendChild(foto(f, 'Foto ' + (i + 1), 540, 1080, i === 0));
      tela.appendChild(s);
      return s;
    });
    var atual = 0, timer = null, pausado = REDUZ;
    var btn = $('#pausar');
    var ir = function (n) {
      slides[atual].classList.remove('ativo');
      atual = (n + slides.length) % slides.length;
      slides[atual].classList.add('ativo');
    };
    var rodar = function () { clearInterval(timer); if (!pausado && slides.length > 1) { timer = setInterval(function () { ir(atual + 1); }, 3500); } };
    var rotulo = function () {
      btn.setAttribute('aria-pressed', String(pausado));
      btn.setAttribute('aria-label', pausado ? 'Retomar slideshow' : 'Pausar slideshow');
      btn.firstChild.textContent = pausado ? '▶' : '❚❚';
    };
    btn.addEventListener('click', function () { pausado = !pausado; rotulo(); rodar(); });
    rotulo(); rodar();
  }

  /* ---------- Cardápio ---------- */
  var lista = $('#produtos');
  function arrastar(trilho) {
    var x0 = 0, s0 = 0, ativo = false, moveu = false;
    trilho.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) { return; }
      ativo = true; moveu = false; x0 = e.clientX; s0 = trilho.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!ativo) { return; }
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 5) { moveu = true; trilho.classList.add('arrastando'); }
      if (moveu) { trilho.scrollLeft = s0 - dx; }
    });
    window.addEventListener('pointerup', function () { ativo = false; trilho.classList.remove('arrastando'); });
    trilho.addEventListener('click', function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
    trilho.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }
  function setas(trilho, prev, next, passo) {
    if (!prev || !next) { return; }
    var atualizar = function () {
      var max = trilho.scrollWidth - trilho.clientWidth - 2;
      prev.disabled = trilho.scrollLeft <= 2;
      next.disabled = trilho.scrollLeft >= max;
    };
    var mover = function (dir) { trilho.scrollBy({ left: dir * passo(), behavior: REDUZ ? 'auto' : 'smooth' }); };
    prev.addEventListener('click', function () { mover(-1); });
    next.addEventListener('click', function () { mover(1); });
    trilho.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    trilho.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { mover(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { mover(-1); e.preventDefault(); }
    });
    atualizar();
  }
  if (lista) {
    var preco = function (p) {
      return (p == null || p === '') ? '<span class="card__preco card__preco--c">Consulte no cardápio</span>'
        : '<span class="card__preco"><small>a partir de</small> R$ ' + Number(p).toFixed(2).replace('.', ',') + '</span>';
    };
    D.produtos.forEach(function (p, i) {
      var li = el('li', 'card');
      li.setAttribute('data-cat', p.categoria);
      var fo = el('div', 'card__foto');
      fo.appendChild(foto({ src: p.foto, alt: p.nome }, p.nome, 600, 450, false));
      li.appendChild(fo);
      var corpo = el('div', 'card__corpo', '<h3>' + esc(p.nome) + '</h3><p>' + esc(p.desc) + '</p>');
      var rodape = el('div', 'card__rodape', preco(p.preco));
      var a = el('a', 'btn btn--ouro btn--sm', esc(p.botao || 'Pedir ↗'));
      var whats = p.destino === 'whatsapp';
      a.href = whats ? wa(D.mensagens.orcamento) : (p.link || D.links.pedir);
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'Pedir ' + p.nome);
      rodape.appendChild(a);
      corpo.appendChild(rodape);
      li.appendChild(corpo);
      lista.appendChild(li);
    });
    var chips = $('#chips');
    D.categorias.forEach(function (c, i) {
      var b = el('button', 'chip', esc(c.nome));
      b.type = 'button';
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        $$('.chip', chips).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        var alvo = $('.card[data-cat="' + c.id + '"]', lista);
        if (alvo) { lista.scrollTo({ left: alvo.offsetLeft - lista.offsetLeft - 16, behavior: REDUZ ? 'auto' : 'smooth' }); }
      });
      chips.appendChild(b);
    });
    arrastar(lista);
    setas(lista, $('#cPrev'), $('#cNext'), function () { return (lista.firstElementChild ? lista.firstElementChild.offsetWidth : 280) + 16; });
  }

  /* ---------- Sobre ---------- */
  var sf = $('#sobreFoto');
  if (sf) { sf.appendChild(foto(D.fotos.sobre, D.fotos.sobre.nome, 800, 900, false)); }

  /* ---------- Linha do tempo ---------- */
  var tl = $('#timeline');
  if (tl) {
    D.marcos.forEach(function (m) {
      var li = el('li', 'marco');
      li.innerHTML = '<span class="marco__ano">' + esc(m.ano) + '</span><h3>' + esc(m.titulo) + '</h3><p class="marco__txt">' + esc(m.texto) + '</p>';
      if (m.texto.length > 130) {
        var b = el('button', 'marco__mais', 'Ler mais');
        b.type = 'button'; b.setAttribute('aria-expanded', 'false');
        b.addEventListener('click', function () {
          var abre = !li.classList.contains('marco--aberto');
          li.classList.toggle('marco--aberto', abre);
          b.setAttribute('aria-expanded', String(abre));
          b.textContent = abre ? 'Ler menos' : 'Ler mais';
        });
        li.appendChild(b);
      }
      tl.appendChild(li);
    });
    var f = $('#fechamento');
    f.innerHTML = '<span class="orn" aria-hidden="true">♡</span><h3>' + esc(D.fechamento.titulo) + '</h3><p>' + esc(D.fechamento.texto) + '</p>';
    arrastar(tl);
    setas(tl, $('#tPrev'), $('#tNext'), function () { return (tl.firstElementChild ? tl.firstElementChild.offsetWidth : 300) + 20; });
  }

  /* ---------- Encomendas ---------- */
  var le = $('#listaEnc');
  if (le) { D.encomendas.forEach(function (t) { le.appendChild(el('li', null, esc(t))); }); }

  /* ---------- Avaliações (só reais) ---------- */
  var secDeps = $('#depoimentos');
  if (secDeps) {
    var reais = D.avaliacoes.filter(function (a) { return !a.exemplo; });
    if (reais.length) {
      secDeps.hidden = false;
      var deps = $('#deps');
      reais.forEach(function (a) {
        var estrelas = '★★★★★'.slice(0, Math.max(0, Math.min(5, a.nota || 5)));
        var c = el('figure', 'dep');
        c.innerHTML = '<div class="dep__est" role="img" aria-label="Nota ' + (a.nota || 5) + ' de 5">' + estrelas + '</div><blockquote>' + esc(a.texto) + '</blockquote><figcaption>' + esc(a.nome) + '</figcaption>';
        deps.appendChild(c);
      });
      if (D.notaIfood && D.notaIfood.nota) {
        var ni = $('#notaIfood');
        ni.hidden = false;
        ni.innerHTML = '<strong>' + String(D.notaIfood.nota).replace('.', ',') + ' ★</strong> no iFood' + (D.notaIfood.total ? ' · ' + D.notaIfood.total + ' avaliações' : '');
      }
    }
  }

  /* ---------- Instagram ---------- */
  var gi = $('#gradeInsta');
  if (gi) {
    D.fotos.instagram.slice(0, 6).forEach(function (f, i) {
      var li = el('li');
      var a = el('a', 'grade__item');
      a.href = D.links.instagram; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'Ver no Instagram: foto ' + (i + 1));
      a.appendChild(foto(f, 'Instagram ' + (i + 1), 400, 400, false));
      li.appendChild(a); gi.appendChild(li);
    });
  }

  /* ---------- Foto de destaque da página /links ---------- */
  var lf = $('#lkFoto');
  if (lf) { lf.appendChild(foto(D.fotos.links, D.fotos.links.nome, 800, 600, true)); }

  /* ---------- Animações ao rolar ---------- */
  var rev = $$('.reveal');
  if ('IntersectionObserver' in window && !REDUZ) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    rev.forEach(function (r) { io.observe(r); });
  } else {
    rev.forEach(function (r) { r.classList.add('in'); });
  }
})();
