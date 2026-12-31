// SilverSafe Search Index & Filter Utility
const SILVERSAFE_SEARCH_INDEX = [
  { title: 'Welcome Page', category: 'App', url: 'welcome.html', keywords: 'welcome start intro senior care' },
  { title: 'Login / Sign In', category: 'Account', url: 'login.html', keywords: 'login sign in account senior caregiver' },
  { title: 'Create Account (Sign Up)', category: 'Account', url: 'signup.html', keywords: 'signup register new account' },
  { title: 'Home Dashboard', category: 'App', url: 'home.html', keywords: 'home check-in medications contacts sos' },
  { title: 'Main Dashboard', category: 'App', url: 'dashboard.html', keywords: 'dashboard activity streak status sos' },
  { title: 'Emergency Contacts (112, 108, 100, 101)', category: 'Emergency', url: 'emergency-contacts.html', keywords: 'emergency ambulance police fire 112 108 100 101 14567 elder line call' },
  { title: 'Indian Legal Information', category: 'Legal', url: 'legal.html', keywords: 'legal senior citizens act 2007 dpdp privacy 2023 india' },
  { title: 'Basic Legal Rights', category: 'Legal', url: 'rights.html', keywords: 'rights fundamental equality article 21 legal aid nalsa rti consumer' },
  { title: 'Women Safety & Helpline (181, 1091)', category: 'Safety', url: 'women-safety.html', keywords: 'women safety 181 1091 ncw zero fir domestic violence' },
  { title: 'Cybersecurity Awareness (1930)', category: 'Cyber Safety', url: 'cyber-security.html', keywords: 'cyber security scam otp kyc phishing fraud 1930 cybercrime' },
];

function filterSearchItems(query) {
  const q = query.trim().toLowerCase();
  if (!q) return SILVERSAFE_SEARCH_INDEX;
  return SILVERSAFE_SEARCH_INDEX.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q)
  );
}

if (typeof module !== 'undefined') {
  module.exports = { SILVERSAFE_SEARCH_INDEX, filterSearchItems };
}
