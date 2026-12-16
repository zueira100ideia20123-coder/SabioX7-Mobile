
// ==UserScript==
// @name         SabioX7 Mobile
// @namespace    https://github.com/
// @version      1.1.0
// @description  Painel mobile personalizável
// @match        https://example.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  if (document.getElementById('sabiox7-panel')) return;

  const KEY = 'sabiox7-settings';

  const defaults = {
    left: null,
    top: 12,
    color: '#171717',
    opacity: 92
  };

  let settings = { ...defaults };

  try {
    settings = {
      ...defaults,
      ...JSON.parse(localStorage.getItem(KEY) || '{}')
    };
  } catch (_) {}

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch (_) {}
  };

  const panel = document.createElement('div');
  panel.id = 'sabiox7-panel';

  Object.assign(panel.style, {
    position: 'fixed',
    top: settings.top + 'px',
    width: '175px',
    padding: '10px',
    background: settings.color,
    color: '#fff',
    borderRadius: '13px',
    zIndex: '999999',
    fontFamily: 'Arial,sans-serif',
    boxSizing: 'border-box',
    boxShadow: '0 4px 14px #0005',
    opacity: settings.opacity / 100
  });

  if (settings.left === null) {
    panel.style.right = '12px';
  } else {
    panel.style.left = settings.left + 'px';
  }

  function makeButton(text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;

    Object.assign(button.style, {
      width: '100%',
      padding: '9px',
      marginTop: '5px',
      border: '1px solid #777',
      borderRadius: '7px',
      background: '#383838',
      color: '#fff',
      fontSize: '12px'
    });

    return button;
  }

  const handle = makeButton('☰ Mover SabioX7');
  handle.style.touchAction = 'none';

  const header = makeButton('SabioX7 [−]');

  const controls = document.createElement('div');

  function addLabel(text) {
    const label = document.createElement('label');
    label.textContent = text;

    Object.assign(label.style, {
      display: 'block',
      fontSize: '12px',
      marginTop: '12px'
    });

    controls.appendChild(label);
    return label;
  }

  function addRange(min, max, value, step = 1) {
    const input = document.createElement('input');
    input.type = 'range';
    input.min = min;
    input.max = max;
    input.step = step;
    input.value = value;
    input.style.width = '100%';
    controls.appendChild(input);
    return input;
  }

  // Zoom da prévia
  const zoomLabel = addLabel('Zoom: 100%');
  const zoom = addRange(50, 200, 100, 5);

  const preview = document.createElement('div');

  Object.assign(preview.style, {
    height: '65px',
    overflow: 'hidden',
    background: '#eee',
    color: '#222',
    borderRadius: '7px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '8px'
  });

  const previewText = document.createElement('b');
  previewText.textContent = 'Prévia SabioX7';
  preview.appendChild(previewText);

  zoom.addEventListener('input', () => {
    zoomLabel.textContent = 'Zoom: ' + zoom.value + '%';
    previewText.style.transform =
      'scale(' + Number(zoom.value) / 100 + ')';
  });

  // Cores
  addLabel('Cor do painel');

  const color = document.createElement('select');

  const colors = [
    ['Preto', '#171717'],
    ['Azul', '#123d70'],
    ['Verde', '#14532d'],
    ['Vermelho', '#7f1d1d'],
    ['Roxo', '#581c87'],
    ['Cinza', '#444444']
  ];

  colors.forEach(([name, value]) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = name;
    color.appendChild(option);
  });

  color.value = colors.some(c => c[1] === settings.color)
    ? settings.color : '#171717';

  color.style.width = '100%';
  color.style.padding = '7px';
  controls.appendChild(color);

  color.addEventListener('change', () => {
    settings.color = color.value;
    panel.style.background = settings.color;
    save();
  });

  // Transparência
  const opacityLabel = addLabel(
    'Transparência: ' + settings.opacity + '%'
  );

  const opacity = addRange(30, 100, settings.opacity);

  opacity.addEventListener('input', () => {
    settings.opacity = Number(opacity.value);
    opacityLabel.textContent =
      'Transparência: ' + settings.opacity + '%';
    panel.style.opacity = settings.opacity / 100;
    save();
  });

  // Minimizar
  let minimized = false;

  header.addEventListener('click', () => {
    minimized = !minimized;
    controls.style.display = minimized ? 'none' : 'block';
    header.textContent = minimized
      ? 'SabioX7 [+]'
      : 'SabioX7 [−]';
  });

  // Restaurar posição
  const reset = makeButton('↺ Posição inicial');

  reset.addEventListener('click', () => {
    settings.left = null;
    settings.top = 12;

    panel.style.left = 'auto';
    panel.style.right = '12px';
    panel.style.top = '12px';

    save();
  });

  controls.appendChild(preview);
  controls.appendChild(reset);

  // Arrastar painel
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;

  handle.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;

    dragging = true;

    const rect = panel.getBoundingClientRect();

    startX = event.clientX;
    startY = event.clientY;
    originX = rect.left;
    originY = rect.top;

    panel.style.left = originX + 'px';
    panel.style.right = 'auto';

    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  handle.addEventListener('pointermove', event => {
    if (!dragging) return;

    const maxX = window.innerWidth - panel.offsetWidth;
    const maxY = window.innerHeight - panel.offsetHeight;

    const x = Math.max(0, Math.min(
      maxX, originX + event.clientX - startX
    ));

    const y = Math.max(0, Math.min(
      maxY, originY + event.clientY - startY
    ));

    panel.style.left = x + 'px';
    panel.style.top = y + 'px';

    settings.left = x;
    settings.top = y;
  });

  function stopDragging() {
    if (!dragging) return;
    dragging = false;
    save();
  }

  handle.addEventListener('pointerup', stopDragging);
  handle.addEventListener('pointercancel', stopDragging);

  panel.append(handle, header, controls);
  document.body.appendChild(panel);

  // Mantém o painel dentro da tela ao redimensionar
  window.addEventListener('resize', () => {
    const rect = panel.getBoundingClientRect();

    const x = Math.max(0, Math.min(
      window.innerWidth - panel.offsetWidth,
      rect.left
    ));

    const y = Math.max(0, Math.min(
      window.innerHeight - panel.offsetHeight,
      rect.top
    ));

    panel.style.left = x + 'px';
    panel.style.right = 'auto';
    panel.style.top = y + 'px';

    settings.left = x;
    settings.top = y;
    save();
  });

})();
