// Shared theme definitions for digital + analog clock rendering.
window.THEMES = {
  midnight: {
    label: 'Midnight Glass',
    swatch: ['#0f1c3f', '#5ec8ff'],
    font: "'Segoe UI', sans-serif",
    digital: {
      panelBg: 'linear-gradient(135deg, rgba(15,28,63,0.88), rgba(27,42,94,0.88))',
      border: 'rgba(94,200,255,0.35)',
      text: '#eaf2ff',
      accent: '#5ec8ff',
      sub: 'rgba(234,242,255,0.65)',
      glow: '0 0 24px rgba(94,200,255,0.28)',
      timeShadow: '0 0 18px rgba(94,200,255,0.55)'
    },
    analog: {
      panelBg: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.08), rgba(15,28,63,0.85))',
      border: '#5ec8ff',
      borderGlow: '0 0 22px rgba(94,200,255,0.45)',
      tick: '#9fd6ff',
      tickMajor: '#eaf2ff',
      numeral: '#eaf2ff',
      hour: '#eaf2ff',
      minute: '#bfe0ff',
      second: '#5ec8ff',
      center: '#5ec8ff'
    }
  },
  neon: {
    label: 'Neon Pulse',
    swatch: ['#08080c', '#ff2ea6'],
    font: "'Segoe UI', sans-serif",
    digital: {
      panelBg: 'linear-gradient(135deg, rgba(8,8,12,0.9), rgba(20,8,26,0.9))',
      border: 'rgba(255,46,166,0.5)',
      text: '#fdf3ff',
      accent: '#39f2ff',
      sub: 'rgba(255,255,255,0.55)',
      glow: '0 0 30px rgba(255,46,166,0.35), 0 0 50px rgba(57,242,255,0.15)',
      timeShadow: '0 0 12px #ff2ea6, 0 0 22px rgba(57,242,255,0.6)'
    },
    analog: {
      panelBg: 'radial-gradient(circle at 35% 30%, rgba(255,46,166,0.08), rgba(8,8,12,0.92))',
      border: '#ff2ea6',
      borderGlow: '0 0 26px rgba(255,46,166,0.55), 0 0 10px rgba(57,242,255,0.4)',
      tick: '#39f2ff',
      tickMajor: '#ff2ea6',
      numeral: '#fdf3ff',
      hour: '#fdf3ff',
      minute: '#39f2ff',
      second: '#ff2ea6',
      center: '#ff2ea6'
    }
  },
  minimal: {
    label: 'Minimal White',
    swatch: ['#fbfbfd', '#333333'],
    font: "'Segoe UI', sans-serif",
    digital: {
      panelBg: 'rgba(255,255,255,0.92)',
      border: 'rgba(0,0,0,0.08)',
      text: '#22242a',
      accent: '#5c6bff',
      sub: 'rgba(34,36,42,0.55)',
      glow: '0 8px 24px rgba(0,0,0,0.12)',
      timeShadow: 'none'
    },
    analog: {
      panelBg: 'rgba(255,255,255,0.94)',
      border: 'rgba(0,0,0,0.12)',
      borderGlow: '0 8px 24px rgba(0,0,0,0.14)',
      tick: 'rgba(34,36,42,0.35)',
      tickMajor: '#22242a',
      numeral: '#22242a',
      hour: '#22242a',
      minute: '#4a4d57',
      second: '#5c6bff',
      center: '#5c6bff'
    }
  },
  classic: {
    label: 'Classic Ivory',
    swatch: ['#f3e9d2', '#7a4b23'],
    font: "'Georgia', 'Times New Roman', serif",
    digital: {
      panelBg: 'linear-gradient(135deg, #f7efdc, #ecdcb8)',
      border: '#a97c3f',
      text: '#3d2b17',
      accent: '#7a4b23',
      sub: 'rgba(61,43,23,0.65)',
      glow: '0 8px 20px rgba(90,60,20,0.25)',
      timeShadow: 'none'
    },
    analog: {
      panelBg: 'radial-gradient(circle at 35% 30%, #fbf4e4, #e8d5a8)',
      border: '#8a5a25',
      borderGlow: '0 8px 22px rgba(90,60,20,0.35)',
      tick: '#7a4b23',
      tickMajor: '#3d2b17',
      numeral: '#3d2b17',
      hour: '#3d2b17',
      minute: '#5a3d1f',
      second: '#b3261e',
      center: '#b3261e'
    }
  },
  retro: {
    label: 'Retro LCD',
    swatch: ['#04140a', '#4dff88'],
    font: "'Consolas', 'Courier New', monospace",
    digital: {
      panelBg: 'linear-gradient(160deg, #04140a, #0a2414)',
      border: 'rgba(77,255,136,0.4)',
      text: '#4dff88',
      accent: '#4dff88',
      sub: 'rgba(77,255,136,0.55)',
      glow: '0 0 22px rgba(77,255,136,0.25)',
      timeShadow: '0 0 8px #4dff88, 0 0 18px rgba(77,255,136,0.6)'
    },
    analog: {
      panelBg: 'radial-gradient(circle at 35% 30%, #0a2414, #04140a)',
      border: '#4dff88',
      borderGlow: '0 0 20px rgba(77,255,136,0.4)',
      tick: 'rgba(77,255,136,0.5)',
      tickMajor: '#4dff88',
      numeral: '#4dff88',
      hour: '#4dff88',
      minute: '#4dff88',
      second: '#c8ffdb',
      center: '#4dff88',
      stepSeconds: true
    }
  },
  gold: {
    label: 'Gold Elegance',
    swatch: ['#0b0b0d', '#d4af37'],
    font: "'Georgia', 'Times New Roman', serif",
    digital: {
      panelBg: 'linear-gradient(135deg, #0b0b0d, #1a1a1e)',
      border: 'rgba(212,175,55,0.5)',
      text: '#f3e5b3',
      accent: '#d4af37',
      sub: 'rgba(243,229,179,0.6)',
      glow: '0 0 26px rgba(212,175,55,0.2)',
      timeShadow: '0 0 14px rgba(212,175,55,0.5)'
    },
    analog: {
      panelBg: 'radial-gradient(circle at 35% 30%, #1a1a1e, #0b0b0d)',
      border: '#d4af37',
      borderGlow: '0 0 24px rgba(212,175,55,0.4)',
      tick: 'rgba(212,175,55,0.6)',
      tickMajor: '#d4af37',
      numeral: '#f3e5b3',
      hour: '#f3e5b3',
      minute: '#d4af37',
      second: '#d4af37',
      center: '#d4af37'
    }
  }
};

window.THEME_ORDER = ['midnight', 'neon', 'minimal', 'classic', 'retro', 'gold'];
