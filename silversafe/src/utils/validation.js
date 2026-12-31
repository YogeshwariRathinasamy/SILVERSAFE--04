// SilverSafe Input Validation Utility

const Validation = {
  isRequired(value) {
    return typeof value === 'string' && value.trim().length > 0;
  },

  isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
  },

  isValidPhone(value) {
    return /^(\+91[-\s]?)?[6-9]\d{9}$/.test(String(value).trim());
  },

  isValidEmailOrPhone(value) {
    return this.isValidEmail(value) || this.isValidPhone(value);
  },

  isValidPassword(value, minLength = 6) {
    return typeof value === 'string' && value.length >= minLength;
  },

  passwordsMatch(password, confirmPassword) {
    return password === confirmPassword;
  },

  validateLogin({ identifier, password }) {
    if (!this.isRequired(identifier) || !this.isRequired(password)) {
      return { valid: false, message: 'Please enter both your email/phone and password.' };
    }
    if (!this.isValidEmailOrPhone(identifier)) {
      return { valid: false, message: 'Please enter a valid email address or 10-digit phone number.' };
    }
    return { valid: true, message: '' };
  },

  validateSignup({ fullName, email, password, confirmPassword }) {
    if (!this.isRequired(fullName) || !this.isRequired(email) || !password || !confirmPassword) {
      return { valid: false, message: 'Please fill in all required fields.' };
    }
    if (!this.isValidEmailOrPhone(email)) {
      return { valid: false, message: 'Please enter a valid email address or 10-digit phone number.' };
    }
    if (!this.isValidPassword(password, 6)) {
      return { valid: false, message: 'Password must be at least 6 characters long.' };
    }
    if (!this.passwordsMatch(password, confirmPassword)) {
      return { valid: false, message: 'Passwords do not match.' };
    }
    return { valid: true, message: '' };
  },

  validateFeedback({ name, message }) {
    if (!this.isRequired(name) || !this.isRequired(message)) {
      return { valid: false, message: 'Please enter your name and feedback message.' };
    }
    return { valid: true, message: '' };
  },
};

if (typeof module !== 'undefined') {
  module.exports = Validation;
}
