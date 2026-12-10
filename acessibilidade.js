/*
 * acessibilidade.js
 * Comportamento de teclado e leitor de tela para a cópia da página inicial do MPT.
 * Carregado no fim do <body>, depois do jQuery e dos scripts do site.
 * Os códigos entre parênteses (A01, A07...) são os achados do E2.
 */
(function () {
  'use strict';

  /* ---------- 1. Submenus do menu principal (A02, A03, A17) ----------
   * O script.js do MPT abre o submenu pondo a classe "d-hover-effect" no <li> quando o
   * mouse entra. Aqui o botão faz o mesmo pelo clique, Enter ou Espaço, e o Esc fecha. */
  var itens = Array.prototype.slice.call(document.querySelectorAll('header .main-menu > li.tem-submenu'));

  function botao(li) { return li.querySelector('.submenu-toggle'); }

  function abrir(li, aberto) {
    if (aberto) {
      itens.forEach(function (outro) { if (outro !== li) abrir(outro, false); });
      li.classList.remove('submenu-dispensado');
    }
    li.classList.toggle('d-hover-effect', aberto);
    botao(li).setAttribute('aria-expanded', aberto ? 'true' : 'false');
  }

  itens.forEach(function (li) {
    var btn = botao(li);
    btn.addEventListener('click', function () {
      abrir(li, btn.getAttribute('aria-expanded') !== 'true');
    });
    li.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        abrir(li, false);
        btn.focus();
        e.stopPropagation();
      }
    });
    // Tab para fora do item fecha o submenu
    li.addEventListener('focusout', function (e) {
      if (!li.contains(e.relatedTarget)) abrir(li, false);
    });
    // Mantém aria-expanded certo quando o submenu é aberto pelo mouse
    li.addEventListener('mouseenter', function () {
      li.classList.remove('submenu-dispensado');
      setTimeout(function () {
        btn.setAttribute('aria-expanded', li.classList.contains('d-hover-effect') ? 'true' : 'false');
      }, 0);
    });
    li.addEventListener('mouseleave', function () {
      li.classList.remove('submenu-dispensado');
      if (!li.contains(document.activeElement)) abrir(li, false);
    });
  });

  // Esc também fecha um submenu aberto pelo mouse, sem mover o ponteiro (1.4.13)
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    itens.forEach(function (li) {
      if (li.classList.contains('d-hover-effect') || li.matches(':hover')) {
        abrir(li, false);
        li.classList.add('submenu-dispensado');
      }
    });
  });

  /* ---------- 2. Links de salto: conteúdo (A07, AM01) e mapa (A19) ---------- */
  var pularMapa = document.querySelector('.link-pular-mapa');
  var listaMapa = document.getElementById('lista-procuradorias');
  if (pularMapa && listaMapa) {
    pularMapa.addEventListener('click', function (e) { e.preventDefault(); listaMapa.focus(); });
  }

  var salto = document.querySelector('.link-salto');
  var principal = document.getElementById('conteudo');
  if (salto && principal) {
    salto.addEventListener('click', function (e) {
      e.preventDefault();
      principal.focus({ preventScroll: true });
      var cabecalho = document.querySelector('header');
      var topo = principal.getBoundingClientRect().top + window.pageYOffset - (cabecalho ? cabecalho.offsetHeight : 0);
      window.scrollTo(0, Math.max(0, topo));
    });
  }

  /* ---------- 3. Links com papel de botão: Espaço também aciona (A03) ---------- */
  document.addEventListener('keydown', function (e) {
    var alvo = e.target;
    if ((e.key === ' ' || e.key === 'Spacebar') && alvo.matches && alvo.matches('a[role="button"]')) {
      e.preventDefault();
      alvo.click();
    }
  });

  /* ---------- 4. Janelas dos serviços como diálogos (A03, A08, A10) ----------
   * Ao abrir: foco vai para dentro da janela, Tab fica preso nela e Esc fecha.
   * Ao fechar: o foco volta para o serviço que abriu a janela. */
  var origem = null;
  var janelaAberta = null;

  document.addEventListener('click', function (e) {
    var gatilho = e.target.closest && e.target.closest('[aria-haspopup="dialog"]');
    if (gatilho) origem = gatilho;
  }, true);

  function focaveis(janela) {
    return Array.prototype.slice.call(janela.querySelectorAll(
      'a[href], button, select, input, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function prepararJanela(janela) {
    if (!janela || !janela.classList) return;
    janelaAberta = janela;
    janela.setAttribute('role', 'dialog');
    janela.setAttribute('aria-modal', 'true');
    var img = origem && origem.querySelector('img[alt]');
    var nome = (img && img.getAttribute('alt')) || (origem && origem.textContent.trim()) || 'Serviço';
    janela.setAttribute('aria-label', nome);

    var fechar = janela.querySelector('.overlay-close span');
    if (fechar && !fechar.hasAttribute('role')) {
      fechar.setAttribute('role', 'button');
      fechar.setAttribute('tabindex', '0');
      fechar.setAttribute('aria-label', 'Fechar');
    }
    // Clicar no rótulo não deve fechar a janela (o fundo fecha ao clicar)
    Array.prototype.forEach.call(janela.querySelectorAll('label'), function (l) {
      l.addEventListener('click', function (ev) { ev.stopPropagation(); });
    });
    setTimeout(function () {
      var primeiro = janela.querySelector('select') || fechar;
      if (primeiro) primeiro.focus();
    }, 60);
  }

  function fecharJanela(janela) {
    if (typeof window.disable === 'function') window.disable(janela);
    else janela.style.display = 'none';
  }

  function aoFechar() {
    janelaAberta = null;
    if (origem && document.contains(origem)) origem.focus();
  }

  // Observa as janelas (.overlay): o site as mostra e esconde mudando o "display".
  // Assim funciona sem depender de como enable()/disable() foram escritas no index.js.
  function visivel(el) { return window.getComputedStyle(el).display !== 'none'; }
  Array.prototype.forEach.call(document.querySelectorAll('.overlay'), function (janela) {
    var estava = visivel(janela);
    new MutationObserver(function () {
      var agora = visivel(janela);
      if (agora && !estava) prepararJanela(janela);
      if (!agora && estava && janelaAberta === janela) aoFechar();
      estava = agora;
    }).observe(janela, { attributes: true, attributeFilter: ['style', 'class'] });
  });

  document.addEventListener('keydown', function (e) {
    if (!janelaAberta) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      fecharJanela(janelaAberta);
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.overlay-close [role="button"]')) {
      e.preventDefault();
      fecharJanela(janelaAberta);
      return;
    }
    if (e.key === 'Tab') {
      var lista = focaveis(janelaAberta);
      if (!lista.length) return;
      var primeiro = lista[0];
      var ultimo = lista[lista.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
      else if (!janelaAberta.contains(document.activeElement)) { e.preventDefault(); primeiro.focus(); }
    }
  });

  /* ---------- 5. Botão "Continuar" dos seletores de estado (A10) ----------
   * A página só muda quando a pessoa aciona "Continuar". Sem estado escolhido,
   * aparece uma mensagem ligada ao campo, em vez de não acontecer nada. */
  window.continuarSelecao = function (id) {
    var campo = document.getElementById(id);
    if (!campo) return;
    var idAviso = id + '-aviso';
    var aviso = document.getElementById(idAviso);
    if (!aviso) {
      aviso = document.createElement('span');
      aviso.id = idAviso;
      aviso.className = 'aviso-selecao';
      aviso.setAttribute('role', 'alert');
      aviso.hidden = true;
      var btn = campo.parentNode.querySelector('.btn-continuar');
      (btn || campo).insertAdjacentElement('afterend', aviso);
      campo.addEventListener('change', function () {
        aviso.hidden = true;
        aviso.textContent = '';
        campo.removeAttribute('aria-invalid');
      });
    }
    if (!campo.value) {
      aviso.textContent = 'Escolha um estado antes de continuar.';
      aviso.hidden = false;
      campo.setAttribute('aria-invalid', 'true');
      campo.setAttribute('aria-describedby', idAviso);
      campo.focus();
      return;
    }
    if (typeof window.direciona === 'function') window.direciona(campo);
  };

  /* ---------- 6. Carrossel de banners (A16) ----------
   * Os banners só respondiam ao clique do mouse. A lista "Destaques" traz um link por banner:
   * ao receber foco, o banner correspondente aparece e o carrossel para. O botão pausa e retoma. */
  var slider = window.jQuery ? window.jQuery('#rev_slider_1061_1') : null;
  var btnPausa = document.querySelector('.btn-pausar-destaques');
  var pausado = false;

  function pausarCarrossel(sim) {
    pausado = sim;
    try {
      if (slider && slider.revpause) { if (sim) slider.revpause(); else slider.revresume(); }
    } catch (e) { /* carrossel ainda não iniciou */ }
    if (btnPausa) {
      btnPausa.setAttribute('aria-pressed', sim ? 'true' : 'false');
      btnPausa.textContent = sim ? 'Retomar destaques' : 'Pausar destaques';
    }
  }
  if (btnPausa) btnPausa.addEventListener('click', function () { pausarCarrossel(!pausado); });
  // O carrossel retoma sozinho quando o mouse sai de cima dele; se a pessoa pausou, continua pausado.
  if (slider && slider.on) {
    slider.on('revolution.slide.onresume', function () {
      if (pausado) setTimeout(function () { try { slider.revpause(); } catch (e) { } }, 0);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.lista-destaques a'), function (link) {
    link.addEventListener('focus', function () {
      pausarCarrossel(true);
      try { if (slider && slider.revshowslide) slider.revshowslide(parseInt(link.getAttribute('data-slide'), 10)); } catch (e) { }
    });
  });

  /* ---------- 7. Depois que tudo carrega: carrossel de áreas, mapa e Hand Talk ---------- */
  function ajustesDepoisDeCarregar() {
    // Carrossel de áreas de atuação (A21): cópias usadas no "loop" ficam fora do leitor e do Tab;
    // setas viram botões; o giro automático para quando o foco entra.
    var areas = document.querySelector('.secao-atuacao .swiper-container');
    if (areas) {
      Array.prototype.forEach.call(areas.querySelectorAll('.swiper-slide-duplicate'), function (copia) {
        copia.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(copia.querySelectorAll('a'), function (l) { l.setAttribute('tabindex', '-1'); });
      });
      [['.swiper-button-prev', 'Área de atuação anterior'], ['.swiper-button-next', 'Próxima área de atuação']].forEach(function (par) {
        var seta = document.querySelector('.secao-atuacao ' + par[0]);
        if (!seta || seta.hasAttribute('role')) return;
        seta.setAttribute('role', 'button');
        seta.setAttribute('tabindex', '0');
        seta.setAttribute('aria-label', par[1]);
        seta.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); seta.click(); }
        });
      });
      areas.addEventListener('focusin', function () {
        try { if (areas.swiper && areas.swiper.autoplay) areas.swiper.autoplay.stop(); } catch (e) { }
      });
    }

    // Mapa (A19): os marcadores eram anunciados só como "PRT1", "PRT2"...
    var regionais = ['Rio de Janeiro', 'São Paulo', 'Minas Gerais', 'Rio Grande do Sul', 'Bahia', 'Pernambuco', 'Ceará',
      'Pará e Amapá', 'Paraná', 'Distrito Federal e Tocantins', 'Amazonas e Roraima', 'Santa Catarina', 'Paraíba',
      'Rondônia e Acre', 'Campinas', 'Maranhão', 'Espírito Santo', 'Goiás', 'Alagoas', 'Sergipe', 'Rio Grande do Norte',
      'Piauí', 'Mato Grosso', 'Mato Grosso do Sul'];
    Array.prototype.forEach.call(document.querySelectorAll('#mapid .leaflet-marker-icon[title]'), function (m) {
      var n = parseInt((m.getAttribute('title') || '').replace(/\D/g, ''), 10);
      if (n && regionais[n - 1]) {
        var nome = 'Procuradoria Regional do Trabalho da ' + n + 'ª Região: ' + regionais[n - 1];
        m.setAttribute('alt', nome);
        m.setAttribute('role', 'button');
      }
    });
  }
  if (document.readyState === 'complete') setTimeout(ajustesDepoisDeCarregar, 300);
  else window.addEventListener('load', function () { setTimeout(ajustesDepoisDeCarregar, 300); });

  // Hand Talk (A18): o widget é inserido no fim da página, depois do rodapé.
  // Assim que aparece, é movido para logo depois do link "Pular para o conteúdo".
  // A caixa em volta dos dois botões do widget tem tabindex="0" e não faz nada ao receber foco:
  // sai da ordem do Tab, e ficam só os botões "Recursos Assistivos" e "Acessível em Libras".
  function limparHandTalk(ht) {
    Array.prototype.forEach.call(ht.querySelectorAll('div[tabindex], span[tabindex], section[tabindex]'), function (el) {
      if (!el.hasAttribute('role') && !el.onclick) el.removeAttribute('tabindex');
    });
  }
  function moverHandTalk() {
    var ht = document.querySelector('body > .ht-skip') || document.querySelector('.ht-skip');
    var salto2 = document.querySelector('.link-salto');
    if (ht && salto2) {
      if (salto2.nextSibling !== ht) salto2.insertAdjacentElement('afterend', ht);
      limparHandTalk(ht);
      // o widget pode redesenhar a caixa depois; mantém a correção
      new MutationObserver(function () { limparHandTalk(ht); })
        .observe(ht, { subtree: true, childList: true, attributes: true, attributeFilter: ['tabindex'] });
      return true;
    }
    return false;
  }
  if (!moverHandTalk()) {
    var obsHT = new MutationObserver(function () { if (moverHandTalk()) obsHT.disconnect(); });
    obsHT.observe(document.body, { childList: true });
  }
})();
