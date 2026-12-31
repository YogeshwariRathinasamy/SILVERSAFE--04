const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const Validation = require(path.join(ROOT, 'src/utils/validation.js'));
const Security = require(path.join(ROOT, 'src/utils/security.js'));
const { SILVERSAFE_SEARCH_INDEX, filterSearchItems } = require(path.join(ROOT, 'src/utils/search.js'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL: ${name} -> ${err.message}`);
    failed++;
  }
}

// 1. Pages existence
const pages = [
  'index.html',
  'src/pages/welcome.html',
  'src/pages/login.html',
  'src/pages/signup.html',
  'src/pages/home.html',
  'src/pages/dashboard.html',
  'src/pages/legal.html',
  'src/pages/women-safety.html',
  'src/pages/cyber-security.html',
  'src/pages/emergency-contacts.html',
  'src/pages/rights.html',
  'src/pages/search.html',
  'src/pages/categories.html',
  'src/pages/complaints.html',
  'src/pages/bookmarks.html',
  'src/pages/feedback.html',
];

test('All 16 application HTML pages exist', () => {
  pages.forEach((p) => {
    assert.ok(fs.existsSync(path.join(ROOT, p)), `Missing page: ${p}`);
  });
});

// 2. Categories JSON validity
test('categories.json is valid and non-empty', () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/categories.json'), 'utf8'));
  assert.ok(Array.isArray(data) && data.length >= 6);
});

// 3. Validation utility tests
test('Validation accepts valid email & Indian phone', () => {
  assert.strictEqual(Validation.isValidEmail('user@example.com'), true);
  assert.strictEqual(Validation.isValidPhone('9876543210'), true);
  assert.strictEqual(Validation.isValidPhone('+91 9876543210'), true);
  assert.strictEqual(Validation.isValidEmailOrPhone('invalid'), false);
});

test('Validation rejects weak signup password', () => {
  const res = Validation.validateSignup({
    fullName: 'Test User',
    email: 'test@example.com',
    password: '123',
    confirmPassword: '123',
  });
  assert.strictEqual(res.valid, false);
});

// 4. Security utility tests
test('Security escapes HTML and masks contacts', () => {
  assert.strictEqual(Security.escapeHTML('<script>'), '&lt;script&gt;');
  assert.strictEqual(Security.maskContact('yogeshwari@example.com'), 'yo***@example.com');
  assert.strictEqual(Security.safeJSONParse('{bad', 'fallback'), 'fallback');
});

// 5. Search utility tests
test('Search returns relevant results', () => {
  assert.ok(SILVERSAFE_SEARCH_INDEX.length >= 10);
  const res = filterSearchItems('1930');
  assert.ok(res.length >= 1);
  assert.strictEqual(filterSearchItems('zzzzzz-no-match').length, 0);
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
