/* Turismundo — lógica da página (sem dependências) */
(function () {
  "use strict";

  var DATA = window.GUIA;
  if (!DATA || !DATA.lugares) return;

  var ICONS = {
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
    fork: '<path d="M6 3v6a2 2 0 0 0 4 0V3M8 9v12M16 3c-1.2 1.5-2 3.7-2 6 0 1.4.6 2.3 2 2.5V21M16 3v8.5"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="1.6"/>',
    camera: '<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/><circle cx="12" cy="13" r="3.5"/>',
    waves: '<path d="M2 9c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0M2 14c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0M2 19c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    star: '<path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9L12 2.5z"/>'
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function icon(name, size) {
    var s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  var state = { cat: "destaques", filtro: "todos", query: "" };

  var portal = $("#portal");
  var site = $("#site");
  var busca = $("#busca");
  var grid = $("#grid");
  var tabsBox = $("#tabs");
  var chipsBox = $("#chips");
  var vazio = $("#vazio");

  var TITULOS = {
    destaques: {
      titulo: "Destaques",
      sub: "Uma seleção para começar bem: clássicos, achados e lugares que valem o desvio."
    },
    restaurantes: {
      titulo: "Restaurantes",
      sub: "Casas muito bem avaliadas e de alta gastronomia, dos clássicos da orla aos endereços autorais."
    },
    hospedagem: {
      titulo: "Hospedagem",
      sub: "Hotéis na Beira-Mar e arredores, do luxo 5 estrelas ao bom custo-benefício — com nota do Booking."
    },
    pontos: {
      titulo: "Pontos turísticos",
      sub: "Cartões-postais do Centro à orla — e endereços pouco visitados que compensam pela qualidade."
    },
    praias: {
      titulo: "Praias próximas",
      sub: "Bate-voltas em Caucaia, Aquiraz, São Gonçalo do Amarante, Beberibe e Aracati, com distância aproximada por estrada."
    }
  };

  function countByCat(cat) {
    return DATA.lugares.filter(function (p) { return p.cat === cat; }).length;
  }

  function populateStatic() {
    var d = DATA.destino;
    $("#portal-updated").textContent = "Guia atualizado em " + d.atualizado;
    $("#hero-regiao").textContent = d.uf + " · " + d.regiao;
    $("#hero-titulo").textContent = d.nome;
    $("#hero-sub").textContent = d.tagline + " " + d.resumo;
    $("#footer-updated").textContent = d.atualizado;
    $("#ano").textContent = String(new Date().getFullYear());

    var stats = [
      ["<strong>" + DATA.lugares.length + "</strong> lugares", ""],
      ["<strong>" + countByCat("restaurantes") + "</strong> restaurantes", ""],
      ["<strong>" + countByCat("hospedagem") + "</strong> hospedagens", ""],
      ["<strong>" + countByCat("pontos") + "</strong> pontos turísticos", ""],
      ["<strong>" + countByCat("praias") + "</strong> praias próximas", ""]
    ];
    $("#hero-stats").innerHTML = stats.map(function (s) {
      return "<li>" + s[0] + "</li>";
    }).join("");

    // Créditos das imagens
    var creds = DATA.creditos ? Object.keys(DATA.creditos).map(function (k) { return DATA.creditos[k]; }) : [];
    $("#lista-creditos").innerHTML = creds.map(function (c) {
      var nome = String(c.file || "").replace(/^File:/, "");
      return '<li><a href="' + escapeHtml(c.page) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(nome) + "</a> — " +
        escapeHtml(c.author) + " · " + escapeHtml(c.license) + (c.ilustrativa ? " · ilustrativa" : "") + "</li>";
    }).join("");
  }

  function renderTabs() {
    tabsBox.innerHTML = DATA.categorias.map(function (c) {
      var count = c.id === "destaques"
        ? DATA.lugares.filter(function (p) { return p.destaque; }).length
        : countByCat(c.id);
      return '<button class="tab" type="button" aria-pressed="' + (state.cat === c.id) + '" data-cat="' + escapeHtml(c.id) + '">' +
        icon(c.icone, 17) + "<span>" + escapeHtml(c.nome) + '</span><span class="tab-count">' + count + "</span></button>";
    }).join("");
  }

  function updateTabs() {
    $$(".tab", tabsBox).forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.cat === state.cat));
    });
  }

  function renderChips() {
    var opts = DATA.filtros[state.cat];
    if (!opts || state.query.trim()) {
      chipsBox.hidden = true;
      chipsBox.innerHTML = "";
      return;
    }
    chipsBox.hidden = false;
    chipsBox.innerHTML = opts.map(function (o) {
      return '<button type="button" class="chip" aria-pressed="' + (state.filtro === o.id) + '" data-filtro="' +
        escapeHtml(o.id) + '">' + escapeHtml(o.nome) + "</button>";
    }).join("");
  }

  function getList() {
    var q = normalize(state.query.trim());
    if (q) {
      return DATA.lugares.filter(function (p) {
        var haystack = normalize([p.nome, p.local, p.resumo, p.dica, (p.tags || []).join(" ")].join(" "));
        return haystack.indexOf(q) !== -1;
      });
    }
    var list = state.cat === "destaques"
      ? DATA.lugares.filter(function (p) { return p.destaque; })
      : DATA.lugares.filter(function (p) { return p.cat === state.cat; });
    if (state.filtro !== "todos") {
      list = list.filter(function (p) { return p.grupo === state.filtro; });
    }
    return list;
  }

  function cardHtml(p) {
    var catIcon = { restaurantes: "fork", hospedagem: "bed", pontos: "camera", praias: "waves" }[p.cat] || "pin";
    var selo = p.selo
      ? '<span class="selo ' + escapeHtml(p.seloClasse || "alta") + '">' + escapeHtml(p.selo) + "</span>"
      : "";
    var media;
    if (p.img) {
      var alt = p.imgIlustrativa ? "Foto ilustrativa da região — " + p.nome : p.nome;
      var ilustrativa = p.imgIlustrativa
        ? '<span class="foto-ilustrativa" title="Imagem da região ou de referência; não mostra o estabelecimento">Foto ilustrativa</span>'
        : "";
      media = '<div class="card-media"><img src="' + escapeHtml(p.img) + '" alt="' + escapeHtml(alt) + '" loading="lazy" decoding="async">' + ilustrativa + selo + "</div>";
    } else {
      var initial = String(p.nome || "?").trim().charAt(0).toUpperCase();
      media = '<div class="card-media no-img cat-' + escapeHtml(p.cat) + '">' +
        '<span class="watermark">' + icon(catIcon, 62) + "</span>" +
        '<span class="monogram" aria-hidden="true">' + escapeHtml(initial) + "</span>" + selo + "</div>";
    }

    var local = escapeHtml(p.local) + (p.distancia ? " • " + escapeHtml(p.distancia) + " de Fortaleza" : "");
    var mapQuery = [p.nome, String(p.local || "").replace(/•/g, " "), "Ceará"].join(" ");
    var mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
    var tags = (p.tags || []).map(function (t) { return '<span class="tag">' + escapeHtml(t) + "</span>"; }).join("");
    var dica = p.dica
      ? '<p class="dica"><span class="dica-ico">' + icon("sparkles", 16) + "</span><span>" + escapeHtml(p.dica) + "</span></p>"
      : "";
    var nota = p.nota ? '<span class="nota">★ ' + escapeHtml(p.nota) + "</span>" : "";

    return '<article class="card">' + media +
      '<div class="card-body">' +
        '<div class="card-meta"><span class="pin">' + icon("pin", 14) + '</span><span class="local">' + local + "</span>" + nota + "</div>" +
        "<h3>" + escapeHtml(p.nome) + "</h3>" +
        '<p class="card-resumo">' + escapeHtml(p.resumo) + "</p>" +
        dica +
        '<div class="tags">' + tags + "</div>" +
        '<a class="card-link" href="' + escapeHtml(mapUrl) + '" target="_blank" rel="noopener noreferrer">Abrir no Google Maps ' + icon("external", 15) + "</a>" +
      "</div></article>";
  }

  function renderHeading(count) {
    var titulo = $("#secao-titulo");
    var sub = $("#secao-sub");
    var countEl = $("#result-count");
    var q = state.query.trim();
    if (q) {
      titulo.textContent = "Resultados da busca";
      sub.textContent = "Procurando por “" + q + "” em todas as categorias.";
    } else {
      var info = TITULOS[state.cat] || TITULOS.destaques;
      titulo.textContent = info.titulo;
      sub.textContent = info.sub;
    }
    countEl.textContent = count + (count === 1 ? " lugar" : " lugares");
  }

  function renderGrid() {
    var list = getList();
    renderHeading(list.length);
    grid.innerHTML = list.map(cardHtml).join("");
    grid.hidden = list.length === 0;
    vazio.hidden = list.length !== 0;
  }

  function renderAll() {
    updateTabs();
    renderChips();
    renderGrid();
  }

  function irParaPortal() {
    history.pushState("", "", location.pathname + location.search);
    portal.hidden = false;
    site.hidden = true;
    window.scrollTo(0, 0);
  }

  function route() {
    var aberto = location.hash.replace(/\/+$/, "") === "#/fortaleza";
    portal.hidden = aberto;
    site.hidden = !aberto;
    if (aberto) {
      renderAll();
    }
    window.scrollTo(0, 0);
  }

  // Eventos
  $("#btn-entrar").addEventListener("click", function () {
    location.hash = "#/fortaleza";
  });

  $("#btn-home").addEventListener("click", irParaPortal);
  $("#btn-trocar").addEventListener("click", irParaPortal);

  tabsBox.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".tab");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    state.filtro = "todos";
    state.query = "";
    busca.value = "";
    renderAll();
  });

  chipsBox.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".chip");
    if (!btn) return;
    state.filtro = btn.dataset.filtro;
    renderAll();
  });

  busca.addEventListener("input", function () {
    state.query = busca.value;
    renderChips();
    renderGrid();
  });

  $("#btn-limpar").addEventListener("click", function () {
    busca.value = "";
    state.query = "";
    renderAll();
    busca.focus();
  });

  window.addEventListener("hashchange", route);

  // Inicialização
  populateStatic();
  renderTabs();
  route();
})();
