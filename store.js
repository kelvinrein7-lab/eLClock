const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const DEFAULTS = {
  clockType: 'digital',
  theme: 'midnight',
  hourFormat: 24,
  showSeconds: true,
  showDate: true,
  opacity: 0.92,
  size: 1.0,
  alwaysOnTop: true,
  windowX: null,
  windowY: null
};

class Store {
  constructor() {
    this.filePath = path.join(app.getPath('userData'), 'settings.json');
    this.data = this._load();
  }

  _load() {
    try {
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      return { ...DEFAULTS, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULTS };
    }
  }

  get all() {
    return this.data;
  }

  set(partial) {
    this.data = { ...this.data, ...partial };
    this._save();
    return this.data;
  }

  _save() {
    try {
      fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  }
}

module.exports = { Store, DEFAULTS };
