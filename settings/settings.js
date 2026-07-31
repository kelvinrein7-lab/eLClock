(function () {
  const clockTypeToggle = document.getElementById('clock-type-toggle');
  const hourFormatToggle = document.getElementById('hour-format-toggle');
  const themeGrid = document.getElementById('theme-grid');
  const showSeconds = document.getElementById('show-seconds');
  const showDate = document.getElementById('show-date');
  const alwaysOnTop = document.getElementById('always-on-top');
  const sizeSlider = document.getElementById('size-slider');
  const sizeValue = document.getElementById('size-value');
  const opacitySlider = document.getElementById('opacity-slider');
  const opacityValue = document.getElementById('opacity-value');
  const closeBtn = document.getElementById('close-btn');
  const quitBtn = document.getElementById('quit-btn');

  let state = {};

  function buildThemeGrid() {
    themeGrid.innerHTML = '';
    for (const key of window.THEME_ORDER) {
      const theme = window.THEMES[key];
      const card = document.createElement('button');
      card.className = 'theme-card';
      card.dataset.value = key;
      card.innerHTML = `
        <span class="swatch" style="background:linear-gradient(135deg, ${theme.swatch[0]}, ${theme.swatch[1]})"></span>
        <span>${theme.label}</span>
      `;
      card.addEventListener('click', () => {
        window.elClock.updateSettings({ theme: key });
      });
      themeGrid.appendChild(card);
    }
  }

  function setSegmentedActive(container, value) {
    container.querySelectorAll('button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === String(value));
    });
  }

  function renderState() {
    setSegmentedActive(clockTypeToggle, state.clockType);
    setSegmentedActive(hourFormatToggle, state.hourFormat);
    themeGrid.querySelectorAll('.theme-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.value === state.theme);
    });
    showSeconds.checked = !!state.showSeconds;
    showDate.checked = !!state.showDate;
    alwaysOnTop.checked = !!state.alwaysOnTop;
    sizeSlider.value = state.size;
    sizeValue.textContent = `${Math.round(state.size * 100)}%`;
    opacitySlider.value = state.opacity;
    opacityValue.textContent = `${Math.round(state.opacity * 100)}%`;
  }

  clockTypeToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    window.elClock.updateSettings({ clockType: btn.dataset.value });
  });

  hourFormatToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    window.elClock.updateSettings({ hourFormat: parseInt(btn.dataset.value, 10) });
  });

  showSeconds.addEventListener('change', () => {
    window.elClock.updateSettings({ showSeconds: showSeconds.checked });
  });

  showDate.addEventListener('change', () => {
    window.elClock.updateSettings({ showDate: showDate.checked });
  });

  alwaysOnTop.addEventListener('change', () => {
    window.elClock.updateSettings({ alwaysOnTop: alwaysOnTop.checked });
  });

  sizeSlider.addEventListener('input', () => {
    const val = parseFloat(sizeSlider.value);
    sizeValue.textContent = `${Math.round(val * 100)}%`;
    window.elClock.updateSettings({ size: val });
  });

  opacitySlider.addEventListener('input', () => {
    const val = parseFloat(opacitySlider.value);
    opacityValue.textContent = `${Math.round(val * 100)}%`;
    window.elClock.updateSettings({ opacity: val });
  });

  closeBtn.addEventListener('click', () => window.elClock.closeSettings());
  quitBtn.addEventListener('click', () => window.elClock.quit());

  async function init() {
    buildThemeGrid();
    state = await window.elClock.getSettings();
    renderState();

    window.elClock.onSettingsUpdated((updated) => {
      state = updated;
      renderState();
    });
  }

  init();
})();
