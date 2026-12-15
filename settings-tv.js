/* The simulator owns the profile header and the lifetime of these preferences. */
window.renderTvSettings = function renderTvSettings({ state, el }) {
  const settings = state.settings;
  const page = el('div', 'tv-preferences');
  const panels = el('div', 'prefs-panels');
  const header = el('div', 'prefs-heading');
  header.append(el('h2', null, 'Conta e ajustes'), el('span', null, 'Perfil de demonstração'));
  page.append(header, panels);

  function panel(title, path) {
    const section = el('section', 'prefs-panel');
    const heading = el('h3', null, title);
    const icon = el('span', 'tv-icon');
    icon.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
    heading.prepend(icon);
    section.append(heading);
    panels.append(section);
    return section;
  }

  const video = panel('Transmissão', 'M2 4h20v13H2z M12 17v4 M7 21h10');
  const stats = panel('Indicadores na tela', 'M2 12h5l3-8 4 16 3-8h5');
  const sample = el('output', 'prefs-sample');
  sample.setAttribute('aria-label', 'Exemplo de indicadores da simulação');

  function updateSample() {
    const metrics = [];
    if (settings.hudFps) metrics.push('60 FPS');
    if (settings.hudBitrate) metrics.push((settings.bitrate - 0.3).toLocaleString('pt-BR') + ' Mbps');
    if (settings.hudPing) metrics.push(settings.region === 'Brasil Sul' ? '14 ms' : '118 ms');
    sample.textContent = !settings.showHud ? 'Indicadores ocultos' :
      metrics.length ? metrics.join('   ·   ') : 'Escolha um indicador';
  }

  function button(id, text) {
    const control = el('button', null, text);
    control.type = 'button';
    control.dataset.simFocus = 'setting-' + id;
    return control;
  }

  function choices(key, label, options) {
    const group = el('div', 'prefs-choice');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const row = el('div', 'prefs-options');
    group.append(el('strong', null, label), row);
    video.append(group);
    const controls = options.map(([value, title], index) => {
      const control = button(key + '-' + index, title);
      control.setAttribute('aria-pressed', String(settings[key] === value));
      control.onclick = () => {
        settings[key] = value;
        controls.forEach(other => other.setAttribute('aria-pressed', String(other === control)));
        updateSample();
      };
      row.append(control);
      return control;
    });
  }

  function toggle(parent, key, title) {
    const control = button(key, title);
    control.className = 'prefs-switch';
    control.setAttribute('role', 'switch');
    control.setAttribute('aria-checked', String(settings[key]));
    control.onclick = () => {
      settings[key] = !settings[key];
      control.setAttribute('aria-checked', String(settings[key]));
      updateSample();
    };
    parent.append(control);
  }

  choices('region', 'Região do servidor', [
    ['Brasil Sul', 'Brasil Sul'], ['Automático', 'Automática'], ['EUA Leste', 'EUA Leste'],
  ]);
  choices('resolution', 'Resolução', [
    ['Automático (TV)', 'Auto (TV)'], ['720p (Baixa Latência)', '720p'], ['1080p Full HD', '1080p'],
  ]);
  choices('bitrate', 'Limite de bitrate', [8, 12, 15, 20].map(n => [n, n + ' Mbps']));
  toggle(video, 'lowLatency', 'Decodificação de baixa latência');

  toggle(stats, 'showHud', 'Exibir durante a partida');
  toggle(stats, 'hudFps', 'Quadros por segundo');
  toggle(stats, 'hudBitrate', 'Bitrate de vídeo');
  toggle(stats, 'hudPing', 'Ping');
  const preview = el('div', 'prefs-example');
  preview.append(el('span', null, 'Exemplo na partida'), sample);
  stats.append(preview);
  updateSample();

  const hints = el('div', 'tv-hints');
  hints.append(el('b', null, 'A'), 'Selecionar', el('b', null, 'B'), 'Voltar');
  page.append(hints);
  return page;
};
