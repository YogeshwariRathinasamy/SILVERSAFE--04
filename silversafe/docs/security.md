# SilverSafe Security Guidelines

- **XSS Protection**: Always escape user-generated text with `Security.escapeHTML()` before inserting it into the DOM, or use `textContent`.
- **Input Sanitization**: Clean and length-limit form inputs with `Security.sanitizeInput()`.
- **Privacy & Masking**: Use `Security.maskContact()` when displaying sensitive email addresses or phone numbers in previews or logs.
- **No Plaintext Secrets**: Never store passwords, API keys, or tokens in client-side source files or `localStorage`.
- **HTTPS & CSP**: When deploying to production, serve SilverSafe over HTTPS and enable a strict Content Security Policy (CSP) header.
