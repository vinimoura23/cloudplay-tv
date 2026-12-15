(() => {
  const root = document.getElementById('app-sim');
  if (!root) return;

  const gamepadBadge = document.getElementById('sim-gamepad-badge');
  const resetBtn = document.getElementById('sim-reset-btn');

  const INITIAL_GAMES = [
    { id: '33IMMORTALS', title: '33 Immortals', pub: 'Thunder Lotus', genres: ['Ação e aventura', 'RPG'], tab: 'gp', accent: '#f59e0b', xbox360: false },
    { id: 'DIGGING', title: 'A Game About Digging A Hole', pub: 'Cyberwave', genres: ['Simulação'], tab: 'gp', accent: '#00e5a3', xbox360: false },
    { id: 'ABIOTIC', title: 'Abiotic Factor', pub: 'Deep Field Games', genres: ['Ação e aventura', 'RPG'], tab: 'gp', accent: '#38bdf8', xbox360: false },
    { id: 'ABYSSUS', title: 'Abyssus', pub: 'Dotemu', genres: ['Jogos de tiros'], tab: 'gp', accent: '#00e5a3', xbox360: false },
    { id: 'ACUNITY', title: "Assassin's Creed Unity", pub: 'Ubisoft', genres: ['Ação e aventura'], tab: 'gp', accent: '#38bdf8', xbox360: false },
    { id: 'AVOWED', title: 'Avowed', pub: 'Obsidian', genres: ['RPG'], tab: 'gp', accent: '#a855f7', xbox360: false },
    { id: 'CYBERPUNK', title: 'Cyberpunk 2077', pub: 'CD PROJEKT RED', genres: ['RPG', 'Jogos de tiros'], tab: 'lib', accent: '#facc15', xbox360: false },
    { id: 'DOOMDA', title: 'DOOM: The Dark Ages', pub: 'id Software', genres: ['Jogos de tiros'], tab: 'gp', accent: '#ef4444', xbox360: false },
    { id: 'F124', title: 'F1® 24', pub: 'Electronic Arts', genres: ['Corrida e voo'], tab: 'gp', accent: '#ef4444', xbox360: false },
    { id: 'FABLE_ANN', title: 'Fable Anniversary', pub: 'Lionhead Studios', genres: ['RPG'], tab: 'gp', accent: '#22c55e', xbox360: true },
    { id: 'FABLE2', title: 'Fable II', pub: 'Lionhead Studios', genres: ['RPG'], tab: 'gp', accent: '#22c55e', xbox360: true },
    { id: 'FABLE3', title: 'Fable III', pub: 'Lionhead Studios', genres: ['Ação e aventura', 'RPG'], tab: 'gp', accent: '#22c55e', xbox360: true },
    { id: 'FALLOUT3', title: 'Fallout 3', pub: 'Bethesda', genres: ['RPG', 'Jogos de tiros'], tab: 'gp', accent: '#84cc16', xbox360: true },
    { id: 'FALLOUT_NV', title: 'Fallout: New Vegas', pub: 'Obsidian', genres: ['RPG'], tab: 'gp', accent: '#f59e0b', xbox360: true },
    { id: 'FORZA6', title: 'Forza Horizon 6', pub: 'Playground Games', genres: ['Corrida e voo'], tab: 'gp', accent: '#00e5a3', xbox360: false },
    { id: 'GOW2', title: 'Gears of War 2', pub: 'The Coalition', genres: ['Jogos de tiros'], tab: 'lib', accent: '#dc2626', xbox360: true },
    { id: 'GTAV', title: 'Grand Theft Auto V', pub: 'Rockstar Games', genres: ['Ação e aventura'], tab: 'gp', accent: '#10b981', xbox360: false },
    { id: 'HALO_INF', title: 'Halo Infinite', pub: 'Halo Studios', genres: ['Jogos de tiros'], tab: 'gp', accent: '#00e5a3', xbox360: false },
    { id: 'HIFI', title: 'Hi-Fi RUSH', pub: 'Tango Gameworks', genres: ['Ação e aventura'], tab: 'gp', accent: '#ec4899', xbox360: false },
    { id: 'HOLLOW', title: 'Hollow Knight', pub: 'Team Cherry', genres: ['Plataforma', 'Ação e aventura'], tab: 'gp', accent: '#60a5fa', xbox360: false },
    { id: 'INDIANA', title: 'Indiana Jones e o Grande Círculo', pub: 'MachineGames', genres: ['Ação e aventura'], tab: 'gp', accent: '#eab308', xbox360: false },
    { id: 'SEAOFTHIEVES', title: 'Sea of Thieves', pub: 'Rare', genres: ['Ação e aventura'], tab: 'gp', accent: '#06b6d4', xbox360: false },
    { id: 'STALKER2', title: 'S.T.A.L.K.E.R. 2', pub: 'GSC Game World', genres: ['Jogos de tiros', 'RPG'], tab: 'gp', accent: '#f97316', xbox360: false },
    { id: 'STARFIELD', title: 'Starfield', pub: 'Bethesda', genres: ['RPG'], tab: 'gp', accent: '#38bdf8', xbox360: false },
    { id: 'WITCHER3', title: 'The Witcher 3: Wild Hunt', pub: 'CD PROJEKT RED', genres: ['RPG'], tab: 'lib', accent: '#f43f5e', xbox360: false },
  ];

  const ALPHABET = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  function bucketOf(title) {
    const first = title.trim()[0] || '#';
    const norm = first.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
    return norm >= 'A' && norm <= 'Z' ? norm : '#';
  }

  function initialState() {
    return {
      destination: 'home',
      homeFocus: 'play',
      history: ['33IMMORTALS', 'ABIOTIC', 'HIFI', 'WITCHER3', 'GOW2', 'CYBERPUNK'],
      accountRecentIds: ['HOLLOW', 'INDIANA', 'HALO_INF', 'STARFIELD', 'STALKER2', 'AVOWED'],
      sourceTab: 'gp',        // gp | lib
      filter: { type: 'all', value: null, label: 'Todos' },
      letter: null,
      searchQuery: '',
      recentId: 'HALO_INF',
      focusedGameId: '33IMMORTALS',
      favorites: new Set(['HALO_INF', 'FABLE2']),
      hidden: new Set(),
      customCategories: [
        { id: 'cat_coop', name: 'Co-op Sofá', ids: new Set(['33IMMORTALS', 'SEAOFTHIEVES']) },
      ],
      showCategoryModal: false,
      menuGameId: null,
      arcadeTab: 'delay',     // delay | starfall
      delayPhase: 'idle',     // idle | waiting | go | result
      delayRound: 0,
      delayScores: [],
      delayGoTs: 0,
      delayLastMs: null,
      ranking: [
        { tag: 'Jogador Demo', mode: 'Reflexo Puro', ms: 214 },
        { tag: 'Jogador 1', mode: 'Combo TV', ms: 342 },
      ],
      settings: {
        region: 'Brasil Sul',
        resolution: 'Automático (TV)',
        bitrate: 15,
        lowLatency: true,
        showHud: true,
        hudFps: true,
        hudBitrate: true,
        hudPing: true,
        hudJitter: false,
      },
      session: null, // null | { mode: 'queue' | 'stream', game, stageIdx, elapsed, paused, showPauseMenu, showHint }
      gamepadName: 'Teclado / Mouse Web',
    };
  }

  let state = initialState();
  let rafId = null;
  let delayTimeout = null;
  let queueInterval = null;
  let toastTimeout = null;

  const sf = window.createStarfall();

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function makeGlyph(symbol, cls) {
    const span = el('span', `xb ${cls}`, symbol);
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  function getTabGames(tab = state.sourceTab) {
    return INITIAL_GAMES.filter((g) => (tab === 'gp' ? g.tab === 'gp' : g.tab === 'lib'));
  }

  function getVisibleGames() {
    const list = getTabGames();
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = normalize(state.searchQuery.trim());
    const f = state.filter;
    const showHiddenOnly = f.type === 'hidden';
    return list.filter((g) => {
      const isHid = state.hidden.has(g.id);
      if (showHiddenOnly ? !isHid : isHid) return false;
      if (f.type === 'favorites' && !state.favorites.has(g.id)) return false;
      if (f.type === 'xbox360' && !g.xbox360) return false;
      if (f.type === 'genre' && !g.genres.includes(f.value)) return false;
      if (f.type === 'custom') {
        const cat = state.customCategories.find((c) => c.id === f.value);
        if (!cat || !cat.ids.has(g.id)) return false;
      }
      if (state.letter && bucketOf(g.title) !== state.letter) return false;
      if (q) {
        const hay = `${g.title} ${g.pub} ${g.genres.join(' ')}`.toLowerCase();
        if (!normalize(hay).includes(q)) return false;
      }
      return true;
    });
  }

  function startSession(game) {
    state.recentId = game.id;
    state.history = [game.id, ...state.history.filter(id => id !== game.id)].slice(0, 6);
    state.homeFocus = 'play';
    state.showCategoryModal = false;
    state.menuGameId = null;
    sf.reset();
    state.session = {mode:'queue',game,elapsed:0,paused:false};
    clearInterval(queueInterval);
    const start = performance.now();
    queueInterval = setInterval(() => {
      const s = state.session;
      if (!s || s.mode !== 'queue') return;
      s.elapsed = Math.floor((performance.now()-start)/1000);
      if (s.elapsed >= QUEUE_SECONDS) enterStream();
      else updateQueue(root);
    }, 250);
    render();
  }

  function enterStream() {
    if (!state.session || state.session.practice) return;
    sf.release();
    clearInterval(queueInterval);
    state.session.mode = 'stream';
    state.session.showHint = true;
    state.session.showPauseMenu = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      if (state.session && state.session.mode === 'stream') {
        state.session.showHint = false;
        const t = root.querySelector('.sim-stream-toast');
        if (t) t.classList.add('is-gone');
      }
    }, 4500);
    render();
  }

  function stopSession() {
    clearInterval(queueInterval);
    clearTimeout(toastTimeout);
    state.session = null;
    sf.release();
    render();
  }

  function renderRail() {
    const rail = el('aside', 'sim-rail');

    const brand = el('div', 'sim-brand');
    brand.innerHTML = `
      <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">
        <rect width="28" height="28" rx="8" fill="#00E5A3" fill-opacity="0.16"/>
        <path d="M8.5 11.5C6.8 11.5 5.4 13.1 5 15.6C4.7 17.5 5.6 19 7.1 19C8.2 19 9 18 9.8 17.2H18.2C19 18 19.8 19 20.9 19C22.4 19 23.3 17.5 23 15.6C22.6 13.1 21.2 11.5 19.5 11.5H8.5Z" stroke="#00E5A3" stroke-width="1.8"/>
        <circle cx="17.8" cy="14.2" r="1" fill="#38BDF8"/>
        <circle cx="19.6" cy="15.4" r="1" fill="#00E5A3"/>
      </svg>
    `;
    const bt = el('div', 'sim-brand-text');
    bt.append(
      el('span', 'sim-brand-title', 'CloudPlay TV'),
      el('span', 'sim-gamertag', 'Conta Demo'),
    );
    const gs = el('span', 'sim-gs');
    gs.append(el('span', 'sim-gs-coin', 'G'), document.createTextNode('12340'));
    bt.append(gs);
    brand.append(bt);
    rail.append(brand);

    const nav = [
      { id: 'home', label: 'Início', icon: '⌂' },
      { id: 'catalog', label: 'Catálogo', icon: '⊞' },
      { id: 'arcade', label: 'Sala de Jogos', icon: '⚡' },
      { id: 'settings', label: 'Conta & Ajustes', icon: '⚙' },
    ];
    nav.forEach((item) => {
      const btn = el('button', `sim-rail-btn${state.destination === item.id ? ' is-active' : ''}`);
      btn.type = 'button';
      btn.setAttribute('data-sim-focus', '');
      btn.textContent = `${item.icon}  ${item.label}`;
      btn.addEventListener('click', () => {
        state.destination = item.id;
        render();
      });
      rail.append(btn);
    });

    rail.append(el('div', 'sim-rail-spacer'));
    const ctrl = el('div', 'sim-ctrl-box');
    ctrl.append(
      el('span', null, 'Controle ativo'),
      el('strong', null, state.gamepadName),
      el('small', null, 'Preview Web Interativo'),
    );
    rail.append(ctrl);
    return rail;
  }

  function jumpRows(delta) {
    const grid = root.querySelector('.sim-poster-grid');
    if (!grid) return;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const cards = [...grid.children];
    const index = Math.max(0, cards.findIndex(card => card.dataset.gameId === state.focusedGameId));
    cards[Math.max(0, Math.min(cards.length - 1, index + cols * delta))]?.focus();
  }

  function renderCatalog() {
    const main = el('div', 'sim-main');
    const tabGames = getTabGames();
    const nonHidden = tabGames.filter(g => !state.hidden.has(g.id));
    const availLetters = new Set(nonHidden.map(g => bucketOf(g.title)));
    const header = el('div', 'sim-header');
    const titleGroup = el('div', 'sim-title-group');
    const countLabel = el('span', 'sim-count');
    titleGroup.append(el('span', 'sim-h2', 'Biblioteca'), countLabel);
    header.append(titleGroup);

    const searchWrap = el('div', 'sim-search-wrap');
    searchWrap.append(makeGlyph('Y', 'xb-y'));
    const searchInput = el('input', 'sim-search-input');
    searchInput.type = 'search';
    searchInput.placeholder = 'Buscar jogo…';
    searchInput.setAttribute('aria-label', 'Buscar jogo no preview');
    searchInput.value = state.searchQuery;
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderGridOnly();
    });
    searchWrap.append(searchInput);
    header.append(searchWrap);

    const catBtn = el(
      'button',
      `sim-chip-btn${state.filter.type !== 'all' ? ' is-active' : ''}`,
      state.filter.type === 'all' ? '≡ Categorias ▾' : `${state.filter.label} ▾`,
    );
    catBtn.type = 'button';
    catBtn.dataset.simFocus = 'filters';
    catBtn.addEventListener('click', () => {
      state.showCategoryModal = true;
      render();
    });
    header.append(catBtn);

    const refreshBtn = el('button', 'sim-chip-btn', '↻');
    refreshBtn.type = 'button';
    refreshBtn.setAttribute('data-sim-focus', '');
    refreshBtn.setAttribute('aria-label', 'Limpar filtros');
    refreshBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.letter = null;
      state.filter = { type: 'all', value: null, label: 'Todos' };
      render();
    });
    header.append(refreshBtn);
    main.append(header);

    // Source tabs row
    const tabsRow = el('div', 'sim-tabs-row');
    const gpCount = INITIAL_GAMES.filter((g) => g.tab === 'gp' && !state.hidden.has(g.id)).length;
    const libCount = INITIAL_GAMES.filter((g) => g.tab === 'lib' && !state.hidden.has(g.id)).length;
    [
      { id: 'gp', label: `Game Pass Ultimate (${gpCount})` },
      { id: 'lib', label: `Minha Biblioteca (${libCount})` },
    ].forEach((tab) => {
      const b = el('button', `sim-pill${state.sourceTab === tab.id ? ' is-active' : ''}`, tab.label);
      b.type = 'button';
      b.dataset.simFocus = 'tab-' + tab.id;
      b.addEventListener('click', () => {
        state.sourceTab = tab.id;
        render();
      });
      tabsRow.append(b);
    });
    const bumperHint = el('span', 'sim-bumper-hint');
    bumperHint.append(makeGlyph('LB', 'xb-bumper'), makeGlyph('RB', 'xb-bumper'), document.createTextNode('Trocar aba'));
    tabsRow.append(bumperHint);
    main.append(tabsRow);

    // Alphabet bar
    const alphaRow = el('div', 'sim-alpha-row');
    const allBtn = el('button', `sim-alpha-btn is-wide${!state.letter ? ' is-active' : ''}`, 'Todas');
    allBtn.type = 'button';
    allBtn.dataset.simFocus = 'all-letters';
    allBtn.addEventListener('click', () => {
      state.letter = null;
      render();
    });
    alphaRow.append(allBtn);

    ALPHABET.forEach((ch) => {
      const active = state.letter === ch;
      const empty = !availLetters.has(ch);
      const b = el('button', `sim-alpha-btn${active ? ' is-active' : ''}${empty ? ' is-empty' : ''}`, ch);
      b.type = 'button';
      b.dataset.simFocus = 'letter-' + ch;
      b.addEventListener('click', () => {
        state.letter = state.letter === ch ? null : ch;
        render();
      });
      alphaRow.append(b);
    });
    main.append(alphaRow);

    // Grid container (updated directly during typing to avoid losing input focus!)
    const gridScroll = el('div', 'sim-grid-scroll');
    gridScroll.id = 'sim-grid-scroll';
    main.append(gridScroll);

    // Footer hints
    const footer = el('div', 'sim-footer');
    footer.id = 'sim-catalog-footer';
    main.append(footer);

    // Populate grid + footer
    function renderGridOnly() {
      const vis = getVisibleGames();
      const totalNonHidden = getTabGames().filter((g) => !state.hidden.has(g.id)).length;
      countLabel.textContent = vis.length !== totalNonHidden ? `${vis.length} de ${totalNonHidden}` : `${vis.length} jogos`;
      gridScroll.innerHTML = '';

      if (vis.length === 0) {
        const empty = el('p', 'sim-count', 'Nenhum jogo encontrado neste filtro.');
        empty.style.padding = '36px 12px';
        empty.style.textAlign = 'center';
        empty.style.color = '#94a3b8';
        gridScroll.append(empty);
      } else {
        const grid = el('div', 'sim-poster-grid');
        grid.setAttribute('role', 'grid');

        vis.forEach((game) => {
          const isFav = state.favorites.has(game.id);
          const isHid = state.hidden.has(game.id);
          const card = el('button', `sim-poster-card${state.focusedGameId === game.id ? ' is-selected-card' : ''}`);
          card.type = 'button';
          card.dataset.simFocus = 'poster-' + game.id;
          card.setAttribute('aria-label', game.title);
          card.setAttribute('data-game-id', game.id);

          const art = el('div', 'sim-poster-art');
          art.style.background = `radial-gradient(circle at 28% 22%, ${game.accent}52, #0d1622 76%)`;
          const img = artFor(game, false);
          if (img) art.append(img);
          art.prepend(el('span', 'tv-fallback', game.title));

          if (isFav || isHid) {
            const badges = el('div', 'sim-poster-badges');
            badges.append(el('span', `sim-mini-badge${isHid ? ' is-hidden' : ''}`, isHid ? 'Oculto' : '★'));
            art.append(badges);
          }
          card.append(art);

          const lbl = el('div', 'sim-poster-label');
          lbl.append(el('strong', null, game.title), el('span', null, game.genres[0] || 'Cloud Gaming'));
          card.append(lbl);

          const updateFocus = () => {
            state.focusedGameId = game.id;
            grid.querySelectorAll('.is-selected-card').forEach((n) => n.classList.remove('is-selected-card'));
            card.classList.add('is-selected-card');
            updateFooter(game);
          };
          card.addEventListener('focus', () => {
            updateFocus();
            card.scrollIntoView({block:'nearest', inline:'nearest'});
          });
          card.addEventListener('mouseenter', updateFocus);
          card.addEventListener('click', () => startSession(game));
          card.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            state.menuGameId = game.id;
            render();
          });
          grid.append(card);
        });
        gridScroll.append(grid);
      }

      const activeGame = vis.find((g) => g.id === state.focusedGameId) || vis[0] || null;
      updateFooter(activeGame);
    }

    function updateFooter(game) {
      footer.innerHTML = '';
      footer.append(el('span', 'sim-footer-meta', game ? game.pub + '  •  ' + game.genres[0] : 'Nenhum título selecionado'));
      const acts = el('div', 'sim-footer-actions');

      const playHint = el('button', 'sim-hint-btn');
      playHint.type = 'button';
      playHint.append(makeGlyph('A', 'xb-a'), document.createTextNode('Jogar'));
      playHint.addEventListener('click', () => game && startSession(game));

      const optHint = el('button', 'sim-hint-btn');
      optHint.type = 'button';
      optHint.append(makeGlyph('≡', 'xb-menu'), document.createTextNode('Opções'));
      optHint.addEventListener('click', () => {
        if (game) {
          state.menuGameId = game.id;
          render();
        }
      });

      const ltBtn = el('button', 'sim-hint-btn');
      ltBtn.type = 'button';
      ltBtn.append(makeGlyph('LT', 'xb-bumper'));
      ltBtn.addEventListener('click', () => {
        jumpRows(-5);
      });

      const rtBtn = el('button', 'sim-hint-btn');
      rtBtn.type = 'button';
      rtBtn.append(makeGlyph('RT', 'xb-bumper'), document.createTextNode('±5 linhas'));
      rtBtn.addEventListener('click', () => {
        jumpRows(5);
      });

      acts.append(playHint, optHint, ltBtn, rtBtn);
      footer.append(acts);
    }

    renderGridOnly();

    // Modals inside TV screen
    if (state.showCategoryModal) {
      main.append(renderCategoryModal(nonHidden));
    }
    if (state.menuGameId) {
      const target = INITIAL_GAMES.find((g) => g.id === state.menuGameId);
      if (target) main.append(renderGameMenuModal(target));
    }

    return main;
  }

  function renderCategoryModal(nonHidden) {
    const ov = el('div', 'sim-overlay');
    const modal = el('div', 'sim-modal');

    const head = el('div', 'sim-modal-head');
    head.append(el('h3', null, 'Escolher categoria'));
    const closeBtn = el('button', 'sim-chip-btn', 'B Fechar');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', () => {
      state.showCategoryModal = false;
      render();
    });
    head.append(closeBtn);
    modal.append(head);

    const form = el('form', 'sim-inline-form');
    const input = el('input', 'sim-inline-input');
    input.placeholder = 'Nova categoria personalizada…';
    input.maxLength = 24;
    const createBtn = el('button', 'sim-chip-btn is-active', 'Criar');
    createBtn.type = 'submit';
    form.append(input, createBtn);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = input.value.trim();
      if (!name) return;
      state.customCategories.push({ id: `cat_${Date.now()}`, name, ids: new Set() });
      render();
    });
    modal.append(form);

    const list = el('div', 'sim-modal-list');
    const addOption = (label, count, active, onClick, extraCls = '') => {
      const row = el('button', `sim-modal-row${active ? ' is-active' : ''} ${extraCls}`);
      row.type = 'button';
      row.append(el('span', null, `${active ? '✓ ' : ''}${label}`), el('span', null, String(count)));
      row.addEventListener('click', onClick);
      list.append(row);
    };

    addOption('Todos os jogos', nonHidden.length, state.filter.type === 'all', () => {
      state.filter = { type: 'all', value: null, label: 'Todos' };
      state.showCategoryModal = false;
      render();
    });

    const favCount = nonHidden.filter((g) => state.favorites.has(g.id)).length;
    addOption('★ Favoritos', favCount, state.filter.type === 'favorites', () => {
      state.filter = { type: 'favorites', value: null, label: 'Favoritos' };
      state.showCategoryModal = false;
      render();
    }, 'is-warn');

    const x360Count = nonHidden.filter((g) => g.xbox360).length;
    if (x360Count > 0) {
      addOption('Retrocompatível Xbox 360', x360Count, state.filter.type === 'xbox360', () => {
        state.filter = { type: 'xbox360', value: null, label: 'Xbox 360' };
        state.showCategoryModal = false;
        render();
      });
    }

    const hiddenCount = getTabGames().filter((g) => state.hidden.has(g.id)).length;
    if (hiddenCount > 0) {
      addOption('Não listados (ocultos)', hiddenCount, state.filter.type === 'hidden', () => {
        state.filter = { type: 'hidden', value: null, label: 'Não listados' };
        state.showCategoryModal = false;
        render();
      }, 'is-danger');
    }

    state.customCategories.forEach((cat) => {
      const wrap = el('div', 'sim-inline-form');
      const count = nonHidden.filter((g) => cat.ids.has(g.id)).length;
      const active = state.filter.type === 'custom' && state.filter.value === cat.id;
      const pick = el('button', `sim-modal-row${active ? ' is-active' : ''}`);
      pick.type = 'button';
      pick.append(el('span', null, `${active ? '✓ ' : ''}${cat.name}`), el('span', null, String(count)));
      pick.addEventListener('click', () => {
        state.filter = { type: 'custom', value: cat.id, label: cat.name };
        state.showCategoryModal = false;
        render();
      });
      const del = el('button', 'sim-chip-btn', 'X');
      del.type = 'button';
      del.setAttribute('aria-label', `Apagar categoria ${cat.name}`);
      del.addEventListener('click', () => {
        state.customCategories = state.customCategories.filter((c) => c.id !== cat.id);
        if (state.filter.value === cat.id) state.filter = { type: 'all', value: null, label: 'Todos' };
        render();
      });
      wrap.append(pick, del);
      list.append(wrap);
    });

    const genreCounts = new Map();
    nonHidden.forEach((g) => g.genres.forEach((gn) => genreCounts.set(gn, (genreCounts.get(gn) || 0) + 1)));
    Array.from(genreCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .forEach(([genre, cnt]) => {
        addOption(genre, cnt, state.filter.type === 'genre' && state.filter.value === genre, () => {
          state.filter = { type: 'genre', value: genre, label: genre };
          state.showCategoryModal = false;
          render();
        });
      });

    modal.append(list);
    ov.addEventListener('click', (e) => {
      if (e.target === ov) {
        state.showCategoryModal = false;
        render();
      }
    });
    ov.append(modal);
    return ov;
  }

  function renderGameMenuModal(game) {
    const ov = el('div', 'sim-overlay');
    const modal = el('div', 'sim-modal');

    const head = el('div', 'sim-modal-head');
    head.append(el('h3', null, game.title));
    const close = el('button', 'sim-chip-btn', 'B Fechar');
    close.type = 'button';
    close.addEventListener('click', () => {
      state.menuGameId = null;
      render();
    });
    head.append(close);
    modal.append(head);

    const isFav = state.favorites.has(game.id);
    const favRow = el('button', `sim-modal-row is-warn${isFav ? ' is-active' : ''}`, isFav ? '★ Remover dos Favoritos' : '☆ Adicionar aos Favoritos');
    favRow.type = 'button';
    favRow.addEventListener('click', () => {
      if (isFav) state.favorites.delete(game.id);
      else state.favorites.add(game.id);
      render();
    });
    modal.append(favRow);

    const isHid = state.hidden.has(game.id);
    const hidRow = el('button', `sim-modal-row${isHid ? ' is-active' : ' is-danger'}`, isHid ? '👁 Reexibir no catálogo' : '🙈 Ocultar jogo (Não listados)');
    hidRow.type = 'button';
    hidRow.addEventListener('click', () => {
      if (isHid) state.hidden.delete(game.id);
      else state.hidden.add(game.id);
      state.menuGameId = null;
      render();
    });
    modal.append(hidRow);

    state.customCategories.forEach((cat) => {
      const inc = cat.ids.has(game.id);
      const crow = el('button', `sim-modal-row${inc ? ' is-active' : ''}`);
      crow.type = 'button';
      crow.append(el('span', null, `Categoria: ${cat.name}`), el('span', null, inc ? '✓ Adicionado' : '+ Adicionar'));
      crow.addEventListener('click', () => {
        if (inc) cat.ids.delete(game.id);
        else cat.ids.add(game.id);
        render();
      });
      modal.append(crow);
    });

    const playRow = el('button', 'sim-resume-btn', '▶ Jogar agora (Simular fila & stream)');
    playRow.type = 'button';
    playRow.addEventListener('click', () => startSession(game));
    modal.append(playRow);

    ov.addEventListener('click', (e) => {
      if (e.target === ov) {
        state.menuGameId = null;
        render();
      }
    });
    ov.append(modal);
    return ov;
  }

  function startPractice() {
    clearTimeout(delayTimeout);
    state.delayPhase = 'idle';
    state.destination = 'arcade';
    sf.reset();
    state.session = {mode:'queue', practice:true, paused:false};
    render();
  }

  function renderArcade() {
    const main = el('div', 'sim-main');
    const hdr = el('div', 'sim-header');
    const tg = el('div', 'sim-title-group');
    tg.append(el('span', 'sim-h2', 'Sala de Jogos'), el('span', 'sim-count', '· Conta Demo'));
    hdr.append(tg);

    [
      { id: 'delay', label: '⚡ Teste de Delay' },
      { id: 'starfall', label: '🚀 Starfall' },
    ].forEach((t) => {
      const b = el('button', `sim-pill${state.arcadeTab === t.id ? ' is-active' : ''}`, t.label);
      b.type = 'button';
      b.dataset.simFocus = t.id;
      b.addEventListener('click', () => {
        if (t.id === 'starfall') return startPractice();
        state.arcadeTab = t.id;
        render();
      });
      hdr.append(b);
    });
    main.append(hdr);

    const split = el('div', 'sim-split');
    const arena = el('div', 'sim-panel');
    const box = el('div', 'sim-delay-arena');

    const status = el('div', 'sim-count', `Rodada ${state.delayRound}/5`);
    const orb = el('button', `sim-delay-orb${state.delayPhase === 'go' ? ' is-go' : state.delayPhase === 'waiting' ? ' is-wait' : ''}`);
    orb.type = 'button';
    orb.setAttribute('data-sim-focus', '');

    let hint = 'Clique para medir sua resposta nesta tela.';
    if (state.delayPhase === 'idle') {
      orb.textContent = '▶';
    } else if (state.delayPhase === 'waiting') {
      orb.textContent = 'AGUARDE';
      hint = 'Espere ficar verde Mint e aperte o mais rápido possível!';
    } else if (state.delayPhase === 'go') {
      orb.textContent = 'AGORA!';
      hint = 'CLIQUE ou aperte A / Espaço agora!';
    } else {
      orb.textContent = `${state.delayLastMs} ms`;
      hint = state.delayRound >= 5 ? 'Série finalizada e salva no ranking!' : 'Clique para a próxima rodada.';
    }

    const handleTrigger = () => {
      if (state.delayPhase === 'idle' || state.delayPhase === 'result') {
        if (state.delayRound >= 5) {
          state.delayRound = 0;
          state.delayScores = [];
        }
        state.delayPhase = 'waiting';
        render();
        clearTimeout(delayTimeout);
        delayTimeout = setTimeout(() => {
          state.delayPhase = 'go';
          state.delayGoTs = performance.now();
          render();
        }, 700 + Math.random() * 1400);
      } else if (state.delayPhase === 'waiting') {
        clearTimeout(delayTimeout);
        state.delayLastMs = 'Cedo!';
        state.delayPhase = 'idle';
        render();
      } else if (state.delayPhase === 'go') {
        const ms = Math.round(performance.now() - state.delayGoTs);
        state.delayLastMs = ms;
        state.delayRound += 1;
        state.delayScores.push(ms);
        state.delayPhase = 'result';
        if (state.delayRound >= 5) {
          const avg = Math.round(state.delayScores.reduce((a, b) => a + b, 0) / state.delayScores.length);
          state.ranking = [{ tag: 'Você (Web)', mode: 'Reflexo Puro', ms: avg }, ...state.ranking]
            .sort((a, b) => a.ms - b.ms)
            .slice(0, 6);
        }
        render();
      }
    };

    orb.addEventListener('click', handleTrigger);
    box.append(status, orb, el('p', null, hint));
    arena.append(box);
    split.append(arena);

    const rkPanel = el('div', 'sim-panel');
    rkPanel.append(el('h3', 'sim-h2', '🏆 Ranking'));
    state.ranking.forEach((r, idx) => {
      const row = el('div', 'sim-modal-row');
      row.append(el('span', null, `#${idx + 1} ${r.tag}`), el('span', 'sim-count', `${r.ms} ms`));
      rkPanel.append(row);
    });
    split.append(rkPanel);
    main.append(split);
    return main;
  }

  function renderSettings() {
    const page = el('section', 'tv-settings');
    const { nav, main } = tvLayout();
    main.append(window.renderTvSettings({ state, el }));
    page.append(nav, main);
    return page;
  }

  const QUEUE_SECONDS = 30;

  function togglePause() {
    sf.release();
    state.session.paused = !state.session.paused;
    render();
  }

  function renderStarfall(s) {
    const panel = el('section', 'sf-screen');
    const head = el('div', 'sf-head');
    const label = el('div', 'sf-label');
    label.append(el('strong', null, s.practice ? 'Arcade' : 'Fila simulada'),
      el('span', null, s.practice ? 'Treino sem limite de tempo' : s.game.title));
    head.append(label);
    if (!s.practice) {
      const timer = el('span','sf-timer');
      head.append(timer,action('Pular fila', 'skip', enterStream));
      head.lastChild.textContent='Pular fila';
    }
    const pause = action('Pausar', 'pause', togglePause);
    pause.textContent='Ⅱ  Pausar';
    head.append(pause);
    panel.append(head);

    const hud = el('div','sf-hud');
    hud.append(el('strong','sf-name','STARFALL'));
    for (const [key,name] of [['points','Pontos'],['best','Recorde'],['combo','Combo'],['lives','Vidas'],['pulse','Pulso']]) {
      const stat=el('span',null,name);
      const value=el('b');
      value.dataset.sf=key;
      stat.append(value);
      hud.append(stat);
    }
    const canvas=el('canvas');
    canvas.id='sim-starfall-canvas';
    canvas.width=960;
    canvas.height=400;
    canvas.tabIndex=0;
    canvas.setAttribute('aria-label','Starfall. Desvie das rochas e colete os cristais. Setas para mover e OK para o pulso.');
    canvas.onpointermove=e=>{
      const r=canvas.getBoundingClientRect();
      sf.aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    };
    canvas.onclick=()=>{canvas.focus({preventScroll:true}); sf.pulse();};
    const guide=el('div','sf-guide');
    guide.append(el('strong',null,'◆  Colete cristais e desvie das rochas'),
      el('span',null,'✥  Mover'),el('span',null,'X  Atirar'),el('span',null,'A / OK  Pulso'),el('span',null,'B / Esc  Pausa'));
    for (const [symbol, name] of [['X','Atirar'],['A','Pulso'],['B','Pausa']]) {
      const hint = [...guide.children].find(n => n.textContent.startsWith(symbol));
      if (hint) hint.replaceChildren(makeGlyph(symbol, ''), document.createTextNode(' ' + name));
    }
    panel.append(hud,canvas,guide);
    updateQueue(panel);
    if(s.paused) {
      const overlay=el('div','sim-overlay');
      const modal=el('div','sim-modal');
      modal.append(el('h3',null,'Starfall em pausa'));
      if(!s.practice) modal.append(el('p',null,'A fila continua enquanto você pausa o minijogo.'));
      const options=[['Continuar',togglePause]];
      if(!s.practice) options.push(['Pular fila e entrar',enterStream]);
      options.push([s.practice?'Voltar ao Arcade':'Sair da fila',stopSession]);
      options.forEach(([text,click],i)=>{
        const b=action(text,'sf-'+i,click);
        b.textContent=text;
        modal.append(b);
      });
      overlay.append(modal);
      panel.append(overlay);
    }
    return panel;
  }

  function updateQueue(panel) {
    const timer=panel.querySelector('.sf-timer');
    if (!timer) return;
    const left=QUEUE_SECONDS-state.session.elapsed;
    timer.textContent='Entrada em '+left+' s';
    timer.closest('.sf-screen').style.setProperty('--progress',(100*state.session.elapsed/QUEUE_SECONDS)+'%');
  }

  function renderSession() {
    const s = state.session;
    if (s.mode === 'queue') return renderStarfall(s);
    const stage = el('div', 'sim-full-stage');

    // Stream simulation view
    const streamCanvas = el('canvas', 'sim-canvas');
    streamCanvas.id = 'sim-stream-canvas';
    streamCanvas.width = 960;
    streamCanvas.height = 500;
    streamCanvas.style.flex = '1';
    stage.append(streamCanvas);

    if (state.settings.showHud) {
      const hud = el('div', 'sim-stream-hud');
      if (state.settings.hudFps) hud.append(el('span', 'sim-count', state.settings.lowLatency ? '60 fps · LowLat ON' : '60 fps · Buffer Std'));
      if (state.settings.hudBitrate) hud.append(el('span', null, `${(state.settings.bitrate - 0.3).toFixed(1)} Mbps`));
      if (state.settings.hudPing) hud.append(el('span', null, state.settings.region === 'Brasil Sul' ? '14 ms' : '118 ms'));
      stage.append(hud);
    }

    const toast = el('div', `sim-stream-toast${s.showHint && !s.showPauseMenu ? '' : ' is-gone'}`);
    toast.textContent = `⚙ ${s.game.title}: pressione Esc ou clique em Menu para HUD / Sair`;
    stage.append(toast);

    const floatBar = el('div', 'sim-tabs-row');
    floatBar.style.marginTop = '4px';
    const menuBtn = el('button', 'sim-chip-btn', '≡ Menu da Sessão & HUD');
    menuBtn.type = 'button';
    menuBtn.addEventListener('click', () => {
      s.showPauseMenu = !s.showPauseMenu;
      if (s.showPauseMenu) state.sessionMenuFocus = 'session-resume';
      render();
    });
    const exitStreamBtn = el('button', 'sim-chip-btn', '✕ Encerrar Sessão');
    exitStreamBtn.type = 'button';
    exitStreamBtn.addEventListener('click', stopSession);
    floatBar.append(menuBtn, exitStreamBtn);
    stage.append(floatBar);

    if (s.showPauseMenu) {
      const ov = el('div', 'sim-overlay sim-session-overlay');
      const modal = el('div', 'sim-modal sim-session-modal');
      modal.append(el('h3', null, `${s.game.title} · Sessão simulada`));
      modal.append(el('p', 'sim-session-copy', 'A transmissão continua enquanto este painel está aberto.'));
      const cont = el('button', 'sim-resume-btn', '▶ Continuar Jogando');
      cont.type = 'button';
      cont.dataset.simFocus = 'session-resume';
      cont.onfocus = () => { state.sessionMenuFocus = 'session-resume'; };
      cont.addEventListener('click', () => { s.showPauseMenu = false; render(); });
      const grid = el('div', 'sim-session-grid');
      grid.append(cont);
      [['showHud', 'HUD na tela'], ['hudFps', 'FPS'], ['hudBitrate', 'Taxa de dados'], ['hudPing', 'Ping']].forEach(([key, label]) => {
        const enabled = state.settings[key];
        const button = el('button', `sim-modal-row${enabled ? ' is-active' : ''}`, `${enabled ? '✓' : '○'}  ${label}: ${enabled ? 'Ligado' : 'Desligado'}`);
        button.type = 'button';
        button.dataset.simFocus = `session-${key}`;
        button.onfocus = () => { state.sessionMenuFocus = `session-${key}`; };
        button.addEventListener('click', () => { state.sessionMenuFocus = `session-${key}`; state.settings[key] = !state.settings[key]; render(); });
        grid.append(button);
      });
      const endBtn = el('button', 'sim-modal-row is-danger', '✕ Encerrar Sessão e voltar ao Início');
      endBtn.type = 'button';
      endBtn.dataset.simFocus = 'session-exit';
      endBtn.addEventListener('click', stopSession);
      const actions = el('div', 'sim-session-actions');
      actions.append(endBtn);
      modal.append(grid, actions);
      ov.append(modal);
      stage.append(ov);
    }
    return stage;
  }

  // Promotional artwork is requested directly from the public store CDN.
  // The Android client will supply heroUrl and posterUrl from CloudGame.
  const storeIds = {
    ABYSSUS: 1721110,
    HALO_INF: 1240440, STARFIELD: 1716740, SEAOFTHIEVES: 1172620, HIFI: 1817230,
    HOLLOW: 367520, CYBERPUNK: 1091500, WITCHER3: 292030, ACUNITY: 289650,
    INDIANA: 2677660, STALKER2: 1643320, ABIOTIC: 427410, FABLE_ANN: 288470,
    FALLOUT3: 22370, FALLOUT_NV: 22380, DOOMDA: 3017860, AVOWED: 2457220,
    GTAV: 271590, F124: 2488620, DIGGING: 3244220,
  };
  const symbols = {
    home: 'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
    catalog: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
    arcade: 'M14 2 4 14h7l-1 8 10-12h-7z',
    settings: 'M3 6h5m4 0h9M3 18h11m4 0h3M3 12h11m4 0h3M8 4v4h4V4zM14 10v4h4v-4zM14 16v4h4v-4z',
    play: 'M6 4 20 12 6 20z',
    star: 'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',
    cloud: 'M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9z',
    pad: 'M7 6h10q4 0 5 11c0 3-3 3-6-1H8c-3 4-6 4-6 1Q3 6 7 6zM6 11h4M8 9v4M15 12h.1M18 10h.1',
  };

  function homeIcon(name, solid = false) {
    const icon = el('span', 'tv-icon');
    icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${solid ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${symbols[name]}"/></svg>`;
    return icon;
  }

  const xboxArt = {
    '33IMMORTALS': [
      'apps.51551.14090162823233215.5f027b60-c9ed-4eea-ad07-8091580faccc.1129aa1a-4841-4079-b300-e9051e479ea3',
      'apps.3461.14090162823233215.2d39e9bd-f341-4d5f-9638-b1a6c75a4e3a.72ec0057-de44-41e8-8f55-3697194006ad',
    ],
    'FORZA6': [
      'apps.29856.14202278764680089.8e4c786a-0a1c-4737-a244-0bdfa34aab7b.64883cac-25a8-4715-a0dc-0dd42b0e5435',
      'apps.24935.14202278764680089.8e4c786a-0a1c-4737-a244-0bdfa34aab7b.40c11e20-8ff6-4db3-9365-faad9fa06d1a',
    ],
    'FABLE2': [
      'apps.4730.66274487452813675.86971dec-0f03-42bb-b657-322859f064f4.130a3c09-259d-4961-8a49-70176caf3c2b',
      'apps.60848.66274487452813675.86971dec-0f03-42bb-b657-322859f064f4.bbf884e7-eb3c-4826-816f-027108f500b6',
    ],
    'FABLE3': [
      'apps.53940.68952782261614407.207517f2-cff8-4d40-84e1-b44139d6e70b.daab750c-4d12-472d-8b34-49dea1349935',
      'apps.57973.68952782261614407.207517f2-cff8-4d40-84e1-b44139d6e70b.bf178dec-cd3e-446d-a76b-a9c9208d4680',
    ],
    'GOW2': [
      'apps.45516.65595136073047161.857e51a5-2b52-4c0e-8ac2-92b6b4609fc2.d6aede50-9d8f-4813-9417-fab3a1d88e74',
      'apps.25609.65595136073047161.857e51a5-2b52-4c0e-8ac2-92b6b4609fc2.6df5069b-fe9a-436c-875c-9e14f0d754a1',
    ],
  };

  function artFor(game, hero) {
    const image = el('img', hero ? 'tv-landscape' : 'tv-cover');
    image.alt = '';
    if (xboxArt[game.id]) {
      image.onerror = () => image.remove();
      image.src = 'https://store-images.s-microsoft.com/image/' +
        xboxArt[game.id][hero ? 1 : 0] + (hero ? '?w=1280' : '?w=300');
      return image;
    }
    const id = storeIds[game.id];
    if (!id) return null;
    const base = 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/' + id + '/';
    image.onerror = () => {
      if (image.src.endsWith('header.jpg')) image.remove();
      else image.src = base + 'header.jpg';
    };
    image.src = base + (hero ? 'library_hero.jpg' : 'library_600x900.jpg');
    return image;
  }

  function action(label, key, click) {
    const b = el('button');
    b.type = 'button';
    b.dataset.simFocus = key;
    b.setAttribute('aria-label', label);
    b.onclick = click;
    return b;
  }

  function tvLayout() {
    const open = id => {
      state.destination = id === 'search' ? 'catalog' : id;
      render();
      if (id === 'search') root.querySelector('input[type=search]').focus();
    };
    const nav = el('nav', 'tv-nav');
    nav.setAttribute('aria-label', 'Menu principal');
    for (const [id, name] of [['home','Início'],['catalog','Biblioteca'],['search','Buscar'],['arcade','Arcade'],['settings','Ajustes']]) {
      const b = action(name, id, () => open(id));
      b.append(homeIcon(id), el('span', null, name));
      if (id === state.destination) b.setAttribute('aria-current', 'page');
      nav.append(b);
    }

    const main = el('div', 'tv-main');
    const top = el('div', 'tv-status');
    const profile = action('Conta e ajustes', 'account', () => open('settings'));
    const avatar = el('span', 'tv-avatar', 'OK');
    const picture = el('img');
    picture.alt = '';
    picture.src = './assets/gamer-demo.svg';
    picture.onload = () => avatar.replaceChildren(picture);
    const score = el('span', 'tv-score', '12.340');
    score.prepend(el('b', null, 'G'));
    profile.setAttribute('aria-label', 'Conta Demo, Gamerscore 12.340, conta e ajustes');
    profile.append(avatar, el('strong', null, 'Conta Demo'), score);
    const clock = el('time');
    clock.textContent = new Date().toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
    top.append(profile, homeIcon('pad'), clock);
    main.append(top);
    return { nav, main };
  }


  function renderHome() {
    const home = el('section', 'tv-home');
    const games = INITIAL_GAMES.filter(g => !state.hidden.has(g.id));
    const resolve = ids => ids.map(id => games.find(g => g.id === id)).filter(Boolean);
    const recent = resolve(state.history);
    const accountRecent = resolve(state.accountRecentIds);
    const game = accountRecent[0] || games[0];
    const { nav, main } = tvLayout();
    home.append(nav, main);
    if (!game) {
      main.append(el('p', 'tv-empty', 'Seus jogos estão ocultos. Abra a Biblioteca para exibi-los.'));
      return home;
    }
    const hero = el('div', 'tv-hero');
    const art = artFor(game, true);
    if (art) hero.append(art);
    hero.dataset.gameId = game.id;
    hero.style.setProperty('--tint', game.accent);
    const eyebrow = el('div', 'tv-eyebrow', accountRecent.length ? 'Última jogada na conta Xbox · exemplo' : 'Em destaque');
    eyebrow.prepend(homeIcon('cloud'));
    const title = el('h2', 'tv-title', game.title);
    if (game.title.length > 18) title.classList.add('long');
    const buttons = el('div', 'tv-actions');
    const play = action('Jogar agora', 'play', () => startSession(game));
    play.append(homeIcon('play', true), 'Jogar agora');
    const fav = state.favorites.has(game.id);
    const star = action(fav ? 'Remover dos favoritos' : 'Favoritar', 'star', () => {
      if (fav) state.favorites.delete(game.id);
      else state.favorites.add(game.id);
      render();
    });
    star.setAttribute('aria-pressed', String(fav));
    star.append(homeIcon('star', fav), fav ? 'Favorito' : 'Favoritar');
    buttons.append(play, star);
    hero.append(eyebrow, title, el('p', 'tv-meta', game.pub + '   •   ' + game.genres[0]), buttons);
    main.append(hero);

    const shelves = el('div', 'tv-shelves');
    function row(label, items, key) {
      if (!items.length) return;
      const section = el('div', 'tv-row');
      const heading = el('h3', null, label);
      const track = el('div', 'tv-track');
      items.forEach(g => {
        const card = action(g.title, key + '-' + g.id, () => startSession(g));
        card.dataset.gameId = g.id;
        card.style.setProperty('--tint', g.accent);
        card.append(el('span', 'tv-fallback', g.title));
        const cover = artFor(g, false);
        if (cover) card.append(cover);
        card.onfocus = () => {
          state.focusedGameId = g.id;
          shelves.scrollTop = section.offsetTop;
        };
        card.oncontextmenu = e => { e.preventDefault(); state.menuGameId = g.id; render(); };
        const tile = el('div', 'tv-tile');
        tile.append(card, el('span', 'tv-caption', g.title));
        track.append(tile);
      });
      section.append(heading, track);
      shelves.append(section);
    }
    row('Jogadas recentes da conta Xbox · exemplo', accountRecent, 'account-recent');
    row('Abertos neste aparelho', recent, 'recent');
    row('Populares no Game Pass', resolve(['DOOMDA','INDIANA','HOLLOW','STALKER2','AVOWED','ACUNITY']), 'popular');
    row('Meus favoritos', games.filter(g => state.favorites.has(g.id)), 'fav');
    const headings = [...shelves.querySelectorAll('h3')];
    headings.forEach((heading, i) => {
      const next = headings[i + 1];
      const hint = next ? '↓  ' + next.textContent : '↑  Voltar às fileiras';
      heading.append(el('span', null, hint));
    });
    const hints = el('div', 'tv-hints');
    hints.append(el('b', null, 'A'), 'Selecionar', el('b', null, '≡'), 'Opções', el('b', null, 'B'), 'Voltar');
    main.append(shelves, hints);
    home.addEventListener('focusin', e => {
      if (e.target.closest('.sim-overlay')) return;
      state.homeFocus = e.target.dataset.simFocus;
      if (!e.target.dataset.gameId) {
        if (!nav.contains(e.target)) shelves.scrollTop = 0;
      }
    });
    if (state.menuGameId) home.append(renderGameMenuModal(INITIAL_GAMES.find(g => g.id === state.menuGameId)));
    return home;
  }

  function focusTarget() {
    const modal = root.querySelector('.sim-overlay');
    if (modal && state.session?.showPauseMenu) return modal.querySelector('[data-sim-focus="' + (state.sessionMenuFocus || 'session-resume') + '"]') || modal.querySelector('button:not(:disabled)');
    if (modal) return modal.querySelector('button:not(:disabled)');
    if (state.session) {
      if (state.session.showPauseMenu) return root.querySelector('[data-sim-focus="' + (state.sessionMenuFocus || 'session-resume') + '"]') || root.querySelector('button:not(:disabled)');
      return root.querySelector('#sim-starfall-canvas') || root.querySelector('button:not(:disabled)') || root;
    }
    if (state.destination === 'arcade') return root.querySelector(
      state.delayPhase === 'idle' ? '[data-sim-focus="starfall"]' : '.sim-delay-orb'
    );
    const home = root.querySelector('.tv-home');
    if (home) return home.querySelector('[data-sim-focus="' + state.homeFocus + '"]') ||
      home.querySelector('[data-sim-focus="play"]') || home.querySelector('button');
    const setting = root.querySelector('[data-sim-focus="setting-region-0"]');
    if (setting) return setting;
    const library = root.querySelector('.tv-library');
    if (library) return library.querySelector('[data-sim-focus="' + state.libraryFocus + '"]') ||
      library.querySelector('.sim-poster-card') || library.querySelector('.sim-pill.is-active');
    return root.querySelector('.sim-rail-btn.is-active') || root;
  }

  function moveHome(active, direction) {
    const home = root.querySelector('.tv-home');
    const nav = [...home.querySelectorAll('.tv-nav button')];
    const actions = [...home.querySelectorAll('.tv-actions button')];
    const account = home.querySelector('.tv-status button');
    const rows = [...home.querySelectorAll('.tv-track')].map(row => [...row.querySelectorAll('button')]);
    const railIndex = nav.indexOf(active);
    const rowIndex = rows.findIndex(row => row.includes(active));
    const col = rowIndex < 0 ? 0 : rows[rowIndex].indexOf(active);
    const step = direction === 'up' || direction === 'left' ? -1 : 1;
    const vertical = direction === 'up' || direction === 'down';
    let next;
    if (railIndex >= 0) {
      next = vertical ? nav[railIndex + step] : step > 0 && (actions[0] || account);
    } else if (rowIndex >= 0) {
      if (vertical) {
        const row = rows[rowIndex + step];
        if (row) next = row[Math.min(col, row.length - 1)];
        else if (step < 0) next = actions[col ? 1 : 0];
      } else next = rows[rowIndex][col + step] || (step < 0 && nav[0]);
    } else if (active === account) {
      next = direction === 'down' ? actions[0] : direction === 'left' && nav[0];
    } else if (vertical) {
      next = step < 0 ? account : rows[0]?.[actions.indexOf(active)] || rows[0]?.[0];
    } else next = actions[actions.indexOf(active) + step] || (step < 0 && nav[0]);
    if (next) next.focus({preventScroll:true});
    return true;
  }

  function goBack() {
    if (state.showCategoryModal) state.showCategoryModal = false;
    else if (state.menuGameId) state.menuGameId = null;
    else if (state.session) { stopSession(); return; }
    else if (state.destination !== 'home') state.destination = 'home';
    else state.homeFocus = 'play';
    render();
  }

  function gameOptions() {
    if (state.session || state.menuGameId || state.showCategoryModal) return;
    const current = document.activeElement;
    const id = current?.dataset.gameId || root.querySelector('.tv-hero')?.dataset.gameId;
    if (id) { state.menuGameId = id; render(); }
  }

  function render() {
    const shouldFocus = root.contains(document.activeElement) || document.body.classList.contains('tv-preview');
    root.tabIndex = -1;
    root.innerHTML = '';
    if (state.destination !== 'arcade' && state.delayPhase === 'waiting') {
      clearTimeout(delayTimeout);
      state.delayPhase = 'idle';
    }
    if (state.session) {
      root.append(renderSession());
    } else if (state.destination === 'home') {
      root.append(renderHome());
    } else if (state.destination === 'catalog') {
      const page = el('section', 'tv-library');
      const { nav, main } = tvLayout();
      main.append(renderCatalog());
      page.append(nav, main);
      page.addEventListener('focusin', e => {
        if (e.target.closest('.sim-overlay')) return;
        state.libraryFocus = e.target.dataset.simFocus || null;
      });
      root.append(page);
    } else if (state.destination === 'settings') {
      root.append(renderSettings());
    } else {
      root.append(renderRail(), renderArcade());
    }

    if (shouldFocus) focusTarget().focus({preventScroll:true});
  }

  window.addEventListener('blur',sf.release);
  window.addEventListener('keyup',e=>sf.key(e.key,false));

  function tick(ts) {
    const sfCanvas = document.getElementById('sim-starfall-canvas');
    if (sfCanvas) sf.draw(sfCanvas,ts,state.session.paused);

    const streamCanvas = document.getElementById('sim-stream-canvas');
    if (streamCanvas && state.session) {
      const ctx = streamCanvas.getContext('2d');
      const w = streamCanvas.width;
      const h = streamCanvas.height;
      const t = ts * 0.0012;
      const g = state.session.game;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#09121c');
      grad.addColorStop(1, '#04070b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Dynamic stylized horizon grid simulating live gameplay
      ctx.strokeStyle = `${g.accent}55`;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 12; i++) {
        const y = h * 0.52 + ((i * 22 + (t * 60) % 22) / 260) * h * 0.48;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.fillStyle = g.accent;
      ctx.beginPath();
      ctx.arc(w * 0.5 + Math.sin(t) * 140, h * 0.42 + Math.cos(t * 1.4) * 35, 36, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 26px "Space Grotesk", sans-serif';
      ctx.fillText(g.title, 36, h - 64);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px Inter, sans-serif';
      ctx.fillText(`Stream WebRTC Simulado · ${state.settings.resolution} · ${state.settings.region} · ${state.settings.bitrate} Mbps`, 36, h - 38);
    }

    pollGamepad();
    rafId = requestAnimationFrame(tick);
  }

  // Scoped spatial arrow navigation inside #app-sim following modern-web-guidance
  function moveSpatialFocus(direction) {
    const active = document.activeElement;
    if (!active || !root.contains(active)) return false;

    const modal = root.querySelector('.sim-overlay');
    if (!modal && root.querySelector('.tv-home')) return moveHome(active, direction);
    if (!modal && active.closest('.tv-nav')) {
      if (direction === 'right') {
        const target = root.querySelector('.sim-poster-card, .tv-settings .tv-main [data-sim-focus^="setting-"]') ||
          root.querySelector('.sim-pill.is-active');
        target?.focus();
      } else if (direction === 'up') active.previousElementSibling?.focus();
      else if (direction === 'down') active.nextElementSibling?.focus();
      return true;
    }
    if (!modal && active.matches('.sim-poster-card')) {
      const cards = [...root.querySelectorAll('.sim-poster-card')];
      const index = cards.indexOf(active);
      const cols = getComputedStyle(active.parentElement).gridTemplateColumns.split(' ').length;
      const col = index % cols;
      let next;
      if (direction === 'left') next = col ? cards[index - 1] : root.querySelector('.tv-nav [aria-current]');
      if (direction === 'right' && col < cols - 1) next = cards[index + 1];
      if (direction === 'up') next = cards[index - cols] || root.querySelector('.sim-alpha-btn.is-active');
      if (direction === 'down' && index - col + cols < cards.length) next = cards[Math.min(index + cols, cards.length - 1)];
      next?.focus({preventScroll:true});
      return true;
    }
    const candidates = Array.from((modal || root).querySelectorAll('button:not(:disabled), input, [data-sim-focus]')).filter(
      node => node !== active && (!node.checkVisibility || node.checkVisibility()),
    );
    const cur = active.getBoundingClientRect();
    let best = null;
    let bestScore = Infinity;

    candidates.forEach((cand) => {
      const r = cand.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const tol = 4;
      let valid = false;
      let primaryGap = 0;
      let perpGap = 0;

      if (direction === 'right' && r.left >= cur.right - tol) {
        valid = true;
        primaryGap = Math.max(0, r.left - cur.right);
        perpGap = Math.abs((r.top + r.bottom) / 2 - (cur.top + cur.bottom) / 2);
      } else if (direction === 'left' && r.right <= cur.left + tol) {
        valid = true;
        primaryGap = Math.max(0, cur.left - r.right);
        perpGap = Math.abs((r.top + r.bottom) / 2 - (cur.top + cur.bottom) / 2);
      } else if (direction === 'down' && r.top >= cur.bottom - tol) {
        valid = true;
        primaryGap = Math.max(0, r.top - cur.bottom);
        perpGap = Math.abs((r.left + r.right) / 2 - (cur.left + cur.right) / 2);
      } else if (direction === 'up' && r.bottom <= cur.top + tol) {
        valid = true;
        primaryGap = Math.max(0, cur.top - r.bottom);
        perpGap = Math.abs((r.left + r.right) / 2 - (cur.left + cur.right) / 2);
      }

      if (!valid) return;
      const score = primaryGap + perpGap * 2.2;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    });

    if (!best) return false;
    best.focus();
    best.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return true;
  }

  root.addEventListener('keydown', (e) => {
    const target = e.composedPath()[0];
    if (target && target.matches && target.matches(':read-write')) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault();
        const first = root.querySelector('.sim-poster-card');
        if (e.key !== 'Escape' && first) first.focus();
        else focusTarget().focus();
      }
      return;
    }

    if (state.session?.mode === 'queue') {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!e.repeat) togglePause();
        return;
      }
      if (!state.session.paused && target.tagName === 'CANVAS') {
        if (e.key === 'Tab' || e.ctrlKey || e.metaKey || e.altKey || e.key.startsWith('F')) return;
        e.preventDefault();
        if (e.key.startsWith('Arrow')) sf.key(e.key,true);
        if (!e.repeat && ['Enter',' '].includes(e.key)) sf.pulse();
        if (e.key.toLowerCase()==='x') sf.fire();
        if (!e.repeat && e.key.toLowerCase()==='s' && !state.session.practice) enterStream();
        return;
      }
    }

    if (e.key === 'ContextMenu' || e.key.toLowerCase() === 'm') {
      e.preventDefault();
      gameOptions();
      return;
    }
    if (e.key === 'Escape' && !state.session) {
      e.preventDefault();
      goBack();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      state.session.showPauseMenu = !state.session.showPauseMenu;
      if (state.session.showPauseMenu) state.sessionMenuFocus = 'session-resume';
      render();
      return;
    }

    const dirMap = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right',
    };
    const dir = dirMap[e.key];
    if (dir && moveSpatialFocus(dir)) {
      e.preventDefault();
    }
  });

  // Web Gamepad API support
  let lastPadButtons = [];
  let lastPadMoveMs = 0;

  function pollGamepad() {
    if (!navigator.getGamepads) return;
    const pads = Array.from(navigator.getGamepads()).filter(Boolean);
    if (pads.length === 0) {
      if (state.session?.mode === 'queue') sf.axis(0,0);
      return;
    }

    const pad = pads[0];
    if (state.gamepadName !== pad.id.slice(0, 28)) {
      state.gamepadName = pad.id.slice(0, 28);
      if (gamepadBadge) {
        gamepadBadge.textContent = `Gamepad conectado: ${state.gamepadName}`;
        gamepadBadge.classList.add('is-connected');
      }
      const boxStrong = root.querySelector('.sim-ctrl-box strong');
      if (boxStrong) boxStrong.textContent = state.gamepadName;
    }

    const pressed = (idx) => Boolean(pad.buttons[idx] && pad.buttons[idx].pressed);
    const justPressed = (idx) => pressed(idx) && !lastPadButtons[idx];

    const now = performance.now();
    if (!root.contains(document.activeElement) &&
        (pad.buttons.some(b => b.pressed) || pad.axes.some(v => Math.abs(v) > .55))) {
      focusTarget().focus();
      lastPadButtons = pad.buttons.map(b => b.pressed);
      return;
    }
    if (state.session?.mode === 'queue') {
      const s=state.session;
      if (justPressed(1) || (!s.paused && justPressed(9))) {
        if (justPressed(9) && !s.practice) enterStream();
        else togglePause();
        lastPadButtons = pad.buttons.map(b=>b.pressed);
        return;
      }
      if (!s.paused) {
        const axis = i => Math.abs(pad.axes[i]) > .2 ? pad.axes[i] : 0;
        sf.axis(Number(pressed(15))-Number(pressed(14)) || axis(0),
          Number(pressed(13))-Number(pressed(12)) || axis(1));
        if (justPressed(0)) sf.pulse();
        if (pressed(2)) sf.fire();
        lastPadButtons = pad.buttons.map(b=>b.pressed);
        return;
      }
    }
    if ([12,13,14,15].some(justPressed) || now - lastPadMoveMs > 160) {
      const axX = pad.axes[0] || 0;
      const axY = pad.axes[1] || 0;
      if (pressed(12) || axY < -0.55) { moveSpatialFocus('up'); lastPadMoveMs = now; }
      else if (pressed(13) || axY > 0.55) { moveSpatialFocus('down'); lastPadMoveMs = now; }
      else if (pressed(14) || axX < -0.55) { moveSpatialFocus('left'); lastPadMoveMs = now; }
      else if (pressed(15) || axX > 0.55) { moveSpatialFocus('right'); lastPadMoveMs = now; }
    }

    if (justPressed(0) && document.activeElement && root.contains(document.activeElement)) {
      document.activeElement.click();
    }
    if (justPressed(1)) goBack();
    if (state.destination === 'catalog' && !state.session && !state.menuGameId && !state.showCategoryModal) {
      if (justPressed(4) || justPressed(5)) {
        state.sourceTab = justPressed(4) ? 'gp' : 'lib';
        state.libraryFocus = 'tab-' + state.sourceTab;
        render();
      }
      if (justPressed(3)) root.querySelector('.sim-search-input')?.focus();
      if (justPressed(6)) jumpRows(-5);
      if (justPressed(7)) jumpRows(5);
    }
    if (justPressed(9)) gameOptions();
    lastPadButtons = pad.buttons.map((b) => Boolean(b && b.pressed));
  }

  window.addEventListener('gamepadconnected', (e) => {
    state.gamepadName = (e.gamepad.id || 'Xbox Gamepad').slice(0, 28);
    if (gamepadBadge) {
      gamepadBadge.textContent = `Gamepad conectado: ${state.gamepadName}`;
      gamepadBadge.classList.add('is-connected');
    }
    render();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      stopSession();
      clearTimeout(delayTimeout);
      state = initialState();
      render();
    });
  }

  setInterval(() => {
    const clock = root.querySelector('.tv-status time');
    if (clock) clock.textContent = new Date().toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
  }, 15000);
  if (document.body.classList.contains('tv-preview') && location.hash === '#starfall') startPractice();
  else render();
  rafId = requestAnimationFrame(tick);
})();
