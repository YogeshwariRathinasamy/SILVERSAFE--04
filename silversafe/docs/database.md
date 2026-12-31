# SilverSafe Database Guide

SilverSafe uses a lightweight database service layer at `src/services/database.js`.

## Default Mode (Local)
- Runs out of the box using browser `localStorage` with keys prefixed by `silversafe_db_`.
- Works offline with zero setup.

## Collections
| Collection | Purpose |
| --- | --- |
| `users` | Senior and caregiver account profiles |
| `checkins` | Daily safety check-in timestamps |
| `bookmarks` | Saved complaint guides and custom notes |
| `feedback` | Submitted user feedback and ratings |
| `contacts` | Personal emergency contacts |

## Connecting a Remote Database
To connect a cloud database (Supabase, Firebase, or a custom REST API):
1. Set `DB_CONFIG.mode = 'remote'` in `src/services/database.js`.
2. Set `DB_CONFIG.apiBaseUrl` to your backend endpoint.
3. Update `getAll`, `add`, and `remove` to call your API with `fetch()`.
