// SilverSafe LocalStorage Bookmark Utility
const BOOKMARK_STORAGE_KEY = 'silversafe_bookmarks';

function getBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(BOOKMARK_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function toggleBookmark(item) {
  const list = getBookmarks();
  const exists = list.some((b) => b.id === item.id);
  const updated = exists ? list.filter((b) => b.id !== item.id) : [...list, item];
  try {
    localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
  return updated;
}

function isBookmarked(id) {
  return getBookmarks().some((b) => b.id === id);
}
