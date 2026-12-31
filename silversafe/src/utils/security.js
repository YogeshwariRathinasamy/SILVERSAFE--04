// SilverSafe Client-Side Security Helpers

const Security = {
  escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  sanitizeInput(str, maxLength = 500) {
    if (typeof str !== 'string') return '';
    return str.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLength);
  },

  maskContact(value) {
    const s = String(value || '').trim();
    if (s.includes('@')) {
      const [user, domain] = s.split('@');
      return `${user.slice(0, 2)}***@${domain}`;
    }
    if (s.length >= 6) {
      return `${s.slice(0, 2)}****${s.slice(-2)}`;
    }
    return '****';
  },

  safeJSONParse(raw, fallback = null) {
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
};

if (typeof module !== 'undefined') {
  module.exports = Security;
}
