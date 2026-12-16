
// ==UserScript==
// @name         SabioX7 Mobile
// @namespace    https://github.com/
// @version      1.0.2
// @description  Painel mobile com controles visuais
// @match        https://example.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  if (document.getElementById('sabiox7-panel')) return;

  const panel = document.createElement('div');
  panel.id = 'sabiox7-panel';

  Object.assign(panel.style, {
    position: 'fixed',
    top: '12px',
    right: '12px',
    width: '165px',
    padding: '10px',
    background: 'rgba(0,0,0,.92)',
    color: '#fff',
    borderRadius: '12px',
    zIndex: '999999',
    fontFamily: 'Arial, sans-serif',
    boxSizing: 'border-box',
    boxShadow: '0 4px 12px #0005'
  });

  // Área para arrastar o painel
  const handle = document.createElement('div');
  handle.textContent = '☰ Mover SabioX7';

  Object.assign(handle.style, {
    padding: '9px',
    textAlign: 'center',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'move',
    touchAction: 'none',
    background: '#333',
    borderRadius: '7px',
    marginBottom: '7px'
  });

  // Botão minimizar
  const header = document.createElement('button');
  header.type = 'button';
  header.textContent = 'SabioX7 [−]';

  Object.assign(header.style, {
    width: '100%',
    padding: '9px',
    background: '#444',
    color: '#fff',
    border: '1px solid #777',
    borderRadius: '7px'
  });

  // Controles
  const controls = document.createElement('div');

  const label = document.createElement('p');
  label.textContent = 'Zoom: 100%';
  label.style.fontSize = '12px';

  const zoom = document.createElement('input');
  zoom.type = 'range';
  zoom.min = '50';
  zoom.max = '200';
  zoom.value = '100';
  zoom.step = '5';
  zoom.style.width = '100%';

  // Área de demonstração do zoom
  const preview = document.createElement('div');

  Object.assign(preview.style, {
    height: '65px',
    overflow: 'hidden',
    background: '#eee',
    color: '#222',
    borderRadius: '7px',
    marginTop: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  });

  const previewText = document.createElement('div');
  previewText.textContent = 'Prévia SabioX7';

  Object.assign(previewText.style, {
    fontSize: '14px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  });

  preview.appendChild(previewText);

  zoom.addEventListener('input', () => {
    const value = Number(zoom.value);

    label.textContent = 'Zoom: ' + value + '%';
    previewText.style.transform = 'scale(' + value / 100 + ')';
  });

  controls.append(label, zoom, preview);

  // Minimizar e expandir
  let minimized = false;

  header.addEventListener('click', () => {
    minimized = !minimized;

    controls.style.display = minimized ? 'none' : 'block';
    header.textContent = minimized
      ? 'SabioX7 [+]'
      : 'SabioX7 [−]';

    panel.style.width = minimized ? '125px' : '165px';
  });

  // Arrastar com mouse ou toque
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;

  handle.addEventListener('pointerdown', event => {
    dragging = true;

    const rect = panel.getBoundingClientRect();

    startX = event.clientX;
    startY = event.clientY;
    initialLeft = rect.left;
    initialTop = rect.top;

    panel.style.left = initialLeft + 'px';
    panel.style.top = initialTop + 'px';
    panel.style.right = 'auto';

    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  handle.addEventListener('pointermove', event => {
    if (!dragging) return;

    const maxLeft = window.innerWidth - panel.offsetWidth;
    const maxTop = window.innerHeight - panel.offsetHeight;

    const left = Math.max(0, Math.min(
      maxLeft,
      initialLeft + event.clientX - startX
    ));

    const top = Math.max(0, Math.min(
      maxTop,
      initialTop + event.clientY - startY
    ));

    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  });

  function stopDragging() {
    dragging = false;
  }

  handle.addEventListener('pointerup', stopDragging);
  handle.addEventListener('pointercancel', stopDragging);

  panel.append(handle, header, controls);
  document.body.appendChild(panel);

})();
