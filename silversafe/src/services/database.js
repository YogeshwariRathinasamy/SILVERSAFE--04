// SilverSafe Database Service Layer
// Uses browser localStorage by default so the app works immediately offline.
// Replace the adapter methods below when connecting a remote backend (Supabase, Firebase, or REST API).

const DB_CONFIG = {
  mode: 'local', // 'local' | 'remote'
  apiBaseUrl: '',
  collections: ['users', 'checkins', 'bookmarks', 'feedback', 'contacts'],
};

const SilverSafeDB = {
  connected: false,

  async connect() {
    if (DB_CONFIG.mode === 'remote' && DB_CONFIG.apiBaseUrl) {
      this.connected = true;
      return { status: 'connected', mode: 'remote', url: DB_CONFIG.apiBaseUrl };
    }
    this.connected = true;
    return { status: 'connected', mode: 'local' };
  },

  _key(collection) {
    return `silversafe_db_${collection}`;
  },

  async getAll(collection) {
    try {
      return JSON.parse(localStorage.getItem(this._key(collection))) || [];
    } catch {
      return [];
    }
  },

  async add(collection, record) {
    const items = await this.getAll(collection);
    const entry = {
      id: record.id || `${collection}-${Date.now()}`,
      ...record,
      createdAt: record.createdAt || new Date().toISOString(),
    };
    items.push(entry);
    try {
      localStorage.setItem(this._key(collection), JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
    return entry;
  },

  async remove(collection, id) {
    const items = await this.getAll(collection);
    const updated = items.filter((item) => item.id !== id);
    try {
      localStorage.setItem(this._key(collection), JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    return updated;
  },
};

if (typeof module !== 'undefined') {
  module.exports = { DB_CONFIG, SilverSafeDB };
}
