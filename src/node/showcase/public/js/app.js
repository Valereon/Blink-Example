// Front-end logic (ES module) for the showcase app

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Request failed');
  return res.json();
}

function $(sel) { return document.querySelector(sel); }

const palettePanel = $('#palettePanel');
const weatherPanel = $('#weatherPanel');
const aboutPanel = $('#aboutPanel');
const uptimeEl = $('#uptime');

async function updateUptime() {
  try {
    const { uptime } = await fetchJSON('/api/health');
    uptimeEl.textContent = ` | Uptime: ${uptime.toFixed(1)}s`;
  } catch (e) { /* ignore */ }
}
setInterval(updateUptime, 5000);
updateUptime();

async function loadPalette() {
  palettePanel.hidden = false; weatherPanel.hidden = true; aboutPanel.hidden = true;
  palettePanel.classList.add('fade-in');
  const seed = Math.floor(Math.random() * 360);
  const data = await fetchJSON(`/api/palette?seed=${seed}`);
  const container = $('#paletteSwatches');
  container.innerHTML = '';
  Object.entries(data).forEach(([name, value]) => {
    const div = document.createElement('div');
    div.className = 'swatch';
    div.style.background = value;
    div.innerHTML = `<span>${name}</span>`;
    div.title = `${name}: ${value}`;
    div.addEventListener('click', () => copyText(value, div));
    container.appendChild(div);
  });
}

async function loadWeather() {
  weatherPanel.hidden = false; palettePanel.hidden = true; aboutPanel.hidden = true;
  weatherPanel.classList.add('fade-in');
  const data = await fetchJSON('/api/weather');
  const container = $('#weatherData');
  container.innerHTML = '';
  const items = [
    ['Temp (C)', data.temperatureC + '°C'],
    ['Wind (m/s)', data.windSpeed],
    ['Code', data.code],
    ['Time', new Date(data.time).toLocaleTimeString()],
    ['Cached', data._cached ? 'Yes' : 'No']
  ];
  items.forEach(([label, value]) => {
    const div = document.createElement('div');
    div.className = 'metric fade-in';
    div.innerHTML = `<div class="label">${label}</div><div>${value}</div>`;
    container.appendChild(div);
  });
}

function copyText(text, el) {
  navigator.clipboard?.writeText(text).then(() => {
    const prev = el.innerHTML;
    el.innerHTML = 'Copied!';
    setTimeout(() => el.innerHTML = prev, 900);
  });
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
})();

// Event bindings
$('#toggleTheme').addEventListener('click', toggleTheme);
$('#loadPalette').addEventListener('click', loadPalette);
$('#loadWeather').addEventListener('click', loadWeather);

// Expose for potential debugging
window.__app = { loadPalette, loadWeather, toggleTheme };
