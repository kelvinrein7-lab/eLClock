(function () {
  const BASE = {
    digital: { time: 44, ampm: 16, date: 13, loc: 11, padX: 28, padY: 20, radius: 20 },
    analog: { diameter: 260 }
  };

  const stage = document.getElementById('stage');
  const digitalView = document.getElementById('digital-view');
  const analogView = document.getElementById('analog-view');
  const timeMain = document.getElementById('time-main');
  const timeAmpm = document.getElementById('time-ampm');
  const dateRow = document.getElementById('date-row');
  const canvas = document.getElementById('analog-canvas');
  const ctx = canvas.getContext('2d');

  let state = {
    clockType: 'digital',
    theme: 'midnight',
    hourFormat: 24,
    showSeconds: true,
    showDate: true,
    size: 1.0
  };

  const colomboFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo',
    hour12: false,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'short'
  });

  function getColomboParts(date) {
    const map = {};
    for (const p of colomboFormatter.formatToParts(date)) map[p.type] = p.value;
    return {
      year: map.year,
      month: map.month,
      day: map.day,
      hour: parseInt(map.hour, 10),
      minute: parseInt(map.minute, 10),
      second: parseInt(map.second, 10),
      weekday: map.weekday,
      ms: date.getMilliseconds()
    };
  }

  function applyTheme() {
    const theme = window.THEMES[state.theme] || window.THEMES.midnight;

    digitalView.style.fontFamily = theme.font;
    digitalView.style.background = theme.digital.panelBg;
    digitalView.style.borderColor = theme.digital.border;
    digitalView.style.boxShadow = theme.digital.glow;
    timeMain.style.color = theme.digital.text;
    timeMain.style.textShadow = theme.digital.timeShadow;
    timeAmpm.style.color = theme.digital.accent;
    dateRow.style.color = theme.digital.sub;
    document.querySelector('.loc-row').style.color = theme.digital.accent;

    analogView.style.background = theme.analog.panelBg;
    analogView.style.borderColor = theme.analog.border;
    analogView.style.boxShadow = theme.analog.borderGlow;
  }

  function applyLayout() {
    const scale = clamp(state.size, 0.6, 2.0);

    digitalView.style.padding = `${BASE.digital.padY * scale}px ${BASE.digital.padX * scale}px`;
    digitalView.style.borderRadius = `${BASE.digital.radius * scale}px`;
    timeMain.style.fontSize = `${BASE.digital.time * scale}px`;
    timeAmpm.style.fontSize = `${BASE.digital.ampm * scale}px`;
    dateRow.style.fontSize = `${BASE.digital.date * scale}px`;
    document.querySelector('.loc-row').style.fontSize = `${BASE.digital.loc * scale}px`;

    const diameter = Math.round(BASE.analog.diameter * scale);
    const dpr = window.devicePixelRatio || 1;
    analogView.style.width = `${diameter}px`;
    analogView.style.height = `${diameter}px`;
    canvas.width = diameter * dpr;
    canvas.height = diameter * dpr;
    canvas.style.width = `${diameter}px`;
    canvas.style.height = `${diameter}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function toggleView() {
    if (state.clockType === 'analog') {
      digitalView.hidden = true;
      analogView.hidden = false;
    } else {
      digitalView.hidden = false;
      analogView.hidden = true;
    }
  }

  function updateDigital(parts) {
    if (state.hourFormat === 12) {
      let h12 = parts.hour % 12;
      if (h12 === 0) h12 = 12;
      const ampm = parts.hour >= 12 ? 'PM' : 'AM';
      const secondsStr = state.showSeconds ? `:${pad(parts.second)}` : '';
      timeMain.textContent = `${pad(h12)}:${pad(parts.minute)}${secondsStr}`;
      timeAmpm.textContent = ampm;
    } else {
      const secondsStr = state.showSeconds ? `:${pad(parts.second)}` : '';
      timeMain.textContent = `${pad(parts.hour)}:${pad(parts.minute)}${secondsStr}`;
      timeAmpm.textContent = '';
    }

    dateRow.style.display = state.showDate ? '' : 'none';
    if (state.showDate) {
      dateRow.textContent = `${parts.weekday}, ${parts.day} ${parts.month} ${parts.year}`;
    }
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateAnalog(parts) {
    const theme = window.THEMES[state.theme] || window.THEMES.midnight;
    const dpr = window.devicePixelRatio || 1;
    const diameter = canvas.width / dpr;
    const size = diameter;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 8;

    ctx.clearRect(0, 0, size, size);

    // Ticks
    for (let i = 0; i < 60; i++) {
      const angle = (i * 6 * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const outer = radius - 2;
      const inner = isMajor ? radius - radius * 0.12 : radius - radius * 0.06;
      const x1 = cx + outer * Math.sin(angle);
      const y1 = cy - outer * Math.cos(angle);
      const x2 = cx + inner * Math.sin(angle);
      const y2 = cy - inner * Math.cos(angle);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = isMajor ? theme.analog.tickMajor : theme.analog.tick;
      ctx.lineWidth = isMajor ? Math.max(2, radius * 0.02) : Math.max(1, radius * 0.01);
      ctx.stroke();
    }

    // Numerals
    ctx.fillStyle = theme.analog.numeral;
    ctx.font = `${Math.round(radius * 0.16)}px ${theme.font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) {
      const angle = (n * 30 * Math.PI) / 180;
      const nr = radius * 0.78;
      const x = cx + nr * Math.sin(angle);
      const y = cy - nr * Math.cos(angle);
      ctx.fillText(String(n), x, y);
    }

    const hourAngle = (((parts.hour % 12) + parts.minute / 60 + parts.second / 3600) * 30 * Math.PI) / 180;
    const minuteAngle = ((parts.minute + parts.second / 60) * 6 * Math.PI) / 180;
    const secondFraction = theme.analog.stepSeconds ? parts.second : parts.second + parts.ms / 1000;
    const secondAngle = (secondFraction * 6 * Math.PI) / 180;

    drawHand(cx, cy, hourAngle, radius * 0.5, Math.max(3, radius * 0.06), theme.analog.hour);
    drawHand(cx, cy, minuteAngle, radius * 0.72, Math.max(2, radius * 0.045), theme.analog.minute);
    if (state.showSeconds) {
      drawHand(cx, cy, secondAngle, radius * 0.82, Math.max(1, radius * 0.018), theme.analog.second);
    }

    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(4, radius * 0.06), 0, Math.PI * 2);
    ctx.fillStyle = theme.analog.center;
    ctx.fill();
  }

  function drawHand(cx, cy, angle, length, width, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, width * 1.5);
    ctx.lineTo(-width / 2, 0);
    ctx.lineTo(width / 2, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = width;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(-width / 2, -length, width, length + width * 1.5, width / 2) : ctx.rect(-width / 2, -length, width, length + width * 1.5);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    const now = new Date();
    const parts = getColomboParts(now);
    if (state.clockType === 'analog') {
      updateAnalog(parts);
    } else {
      updateDigital(parts);
    }
  }

  async function init() {
    state = await window.elClock.getSettings();
    applyTheme();
    applyLayout();
    toggleView();
    tick();
    setInterval(tick, 100);

    window.elClock.onSettingsUpdated((updated) => {
      const typeOrSizeChanged = updated.clockType !== state.clockType || updated.size !== state.size;
      state = updated;
      applyTheme();
      if (typeOrSizeChanged) applyLayout();
      toggleView();
      tick();
    });
  }

  document.body.addEventListener('dblclick', () => {
    window.elClock.openSettings();
  });

  // Manual window dragging (no native OS drag-region: keeps right-click /
  // double-click working as ordinary, undisturbed events).
  let isDragging = false;
  let lastScreenX = 0;
  let lastScreenY = 0;

  document.body.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isDragging = true;
    lastScreenX = e.screenX;
    lastScreenY = e.screenY;
    document.body.classList.add('dragging');
    document.body.setPointerCapture(e.pointerId);
  });

  document.body.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.screenX - lastScreenX;
    const dy = e.screenY - lastScreenY;
    if (dx !== 0 || dy !== 0) {
      window.elClock.moveWindowBy(dx, dy);
      lastScreenX = e.screenX;
      lastScreenY = e.screenY;
    }
  });

  document.body.addEventListener('pointerup', (e) => {
    isDragging = false;
    document.body.classList.remove('dragging');
    document.body.releasePointerCapture(e.pointerId);
  });

  init();
})();
