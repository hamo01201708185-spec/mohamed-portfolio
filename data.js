// كل بيانات الموقع هنا: التواصل والفيديوهات. عدّل هنا بس.
const CONTACT = {
  whatsapp: '201018238102',
  phone: '+20 101 823 8102',
  facebook: 'https://www.facebook.com/mohamed.abdalmonaem.854836/',
  instagram: 'https://www.instagram.com/muhamed_abdalmonaem/',
  email: 'monaemai2026@gmail.com'
};

const CATS = [
  { id: 'all', ar: 'كله', en: 'Everything' },
  { id: 'product', ar: 'منتجات', en: 'Products' },
  { id: 'fashion', ar: 'أزياء', en: 'Fashion' },
  { id: 'health', ar: 'عيادات وصحة', en: 'Clinics and health' },
  { id: 'place', ar: 'أماكن وخدمات', en: 'Places and services' },
  { id: 'motion', ar: 'موشن جرافيك', en: 'Motion graphics' }
];

const FILMS = [
  { id: 'main', client: { ar: 'شوريل 2026', en: 'Showreel 2026' } },
  { id: 'key', client: { ar: 'الأبواب', en: 'The Doors' } },
  { id: 'snap', client: { ar: 'الفرقعة', en: 'The Snap' } }
];

const WORK = [
  { id: 'rasees-horse', cat: 'product', client: 'Rasees Home' },
  { id: 'r50i', cat: 'product', client: 'Soundcore R50i' },
  { id: 'boys', cat: 'fashion', client: { ar: 'أزياء أولاد', en: 'Boyswear' } },
  { id: 'santa', cat: 'product', client: 'DeerElixir' },
  { id: 'shuhail-majra', cat: 'product', client: { ar: 'الشهيل', en: 'Al Shuhail' } },
  { id: 'skincare', cat: 'health', client: { ar: 'عناية بالبشرة', en: 'Skin care' } },
  { id: 'hayah', cat: 'fashion', client: 'HAYAH' },
  { id: 'villa', cat: 'place', client: { ar: 'عقارات', en: 'Real estate' } },
  { id: 'unknown', cat: 'fashion', client: 'UNKNOWN' },
  { id: 'deer-box', cat: 'product', client: 'DeerElixir' },
  { id: 'apple', cat: 'health', client: 'EngProSoft' },
  { id: 'oex-school', cat: 'product', client: 'OEX' },
  { id: 'shuhail-table', cat: 'product', client: { ar: 'الشهيل', en: 'Al Shuhail' } },
  { id: 'elegant', cat: 'fashion', client: 'Elegant' },
  { id: 'kpr', cat: 'place', client: 'XPR Logistics' },
  { id: 'cardrly-motion', cat: 'motion', client: 'Cardrly' },
  { id: 'olayan', cat: 'place', client: { ar: 'العليان للمطابخ', en: 'Al Olayan Kitchens' } },
  { id: 'atlets', cat: 'fashion', client: 'ATLETS' },
  { id: 'homecure', cat: 'health', client: 'Home Cure' },
  { id: 'ammar', cat: 'place', client: 'El Ammar Auto' },
  { id: 'cardrly-steak', cat: 'place', client: 'Cardrly' },
  { id: 'oex-dark', cat: 'product', client: 'OEX' },
  { id: 'rasees-calm', cat: 'product', client: 'Rasees Home' }
];
