// ==UserScript==
// @name         SabioX7 Mobile
// @namespace    https://github.com/
// @version      1.0.0
// @description  Painel mobile com controles visuais
// @match        https://example.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
  'use strict';

  const panel = document.createElement('div');

  Object.assign(panel.style, {
    position: 'fixed',
    top: '12px',
    right: '12px',
    width: '160px',
    padding: '12px',
    background: 'rgba(0,0,0,.88)',
    color: '#fff',
    borderRadius: '12px',
    zIndex: '999999',
    fontFamily: 'Arial, sans-serif'
  });

  const header = document.createElement('button');
  header.textContent = 'SabioX7 [−]';

  const controls = document.createElement('div');

  const zoom = document.createElement('input');
  zoom.type = 'range';
  zoom.min = '1';
  zoom.max = '2';
  zoom.step = '0.05';
  zoom.value = '1';
  zoom.style.width = '100%';

  header.onclick = () => {
    controls.hidden = !controls.hidden;
    header.textContent = controls.hidden
      ? 'SabioX7 [+]'
      : 'SabioX7 [−]';
  };

  controls.append('Controle de zoom');
  controls.appendChild(zoom);

  panel.append(header, controls);
  document.body.appendChild(panel);
})();

