// SilverSafe - Core Application Entry Point
const SilverSafe = {
  version: '0.1.0',
  status: 'ready',

  init() {
    const badge = document.getElementById('status-badge');
    if (badge) {
      badge.textContent = `SilverSafe v${this.version} — Ready`;
    }
    console.log(`SilverSafe v${this.version} initialized.`);
  },
};

document.addEventListener('DOMContentLoaded', () => SilverSafe.init());
