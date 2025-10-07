# Bilingual Website Implementation Guide
## Persian (Farsi) & English Support with RTL/LTR

This is a complete, production-ready bilingual website solution for Delta Products with full RTL (Right-to-Left) support for Persian and LTR (Left-to-Right) for English.

---

## 📁 File Structure

```
project/
├── index-bilingual.html      # Main bilingual HTML file
├── translations.js            # Translation strings for EN/FA
├── i18n.js                   # Language management system
├── styles-rtl.css            # RTL/LTR direction-aware styles
└── README-BILINGUAL.md       # This file
```

---

## 🚀 Quick Start

### 1. Basic Setup

Replace your current `index.html` with `index-bilingual.html`, or integrate the bilingual features into your existing file:

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
    <!-- Include RTL CSS -->
    <link rel="stylesheet" href="styles-rtl.css">
</head>
<body>
    <!-- Language Switcher -->
    <div class="language-switcher">
        <button data-lang-switch="en">English</button>
        <button data-lang-switch="fa">فارسی</button>
    </div>

    <!-- Content with data-i18n attributes -->
    <h1 data-i18n="title">Delta Industrial Automation</h1>

    <!-- Load scripts -->
    <script src="translations.js"></script>
    <script src="i18n.js"></script>
</body>
</html>
```

### 2. Making Content Translatable

Add `data-i18n` attribute to any element you want to translate:

```html
<!-- Simple text -->
<h1 data-i18n="title">Default English Text</h1>

<!-- Nested translation paths -->
<a href="#about" data-i18n="nav.about">About</a>

<!-- Placeholder text for inputs -->
<input type="text" data-i18n="searchPlaceholder" placeholder="Search...">
```

---

## 🎨 Technical Implementation

### 1. RTL/LTR Support

#### Automatic Direction Switching

The system automatically switches between RTL and LTR:

```javascript
// HTML attributes are updated automatically
<html lang="fa" dir="rtl">  // For Persian
<html lang="en" dir="ltr">  // For English
```

#### CSS Direction-Aware Styling

The `styles-rtl.css` file handles all directional changes:

```css
/* Automatic text alignment */
[dir="rtl"] body {
    text-align: right;
}

[dir="ltr"] body {
    text-align: left;
}

/* Border direction switching */
[dir="rtl"] .info-box {
    border-right: 4px solid #2a5298;
    border-left: none;
}

[dir="ltr"] .info-box {
    border-left: 4px solid #2a5298;
    border-right: none;
}
```

### 2. Font Recommendations

#### Persian Fonts (Included)

The system uses **Vazirmatn** font (loaded via CDN):

```css
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');
```

**Alternative Persian Fonts:**
- **IRANSans**: Modern, professional
- **Samim**: Clean, readable
- **Shabnam**: Elegant design
- **Yekan**: Corporate style

To change fonts, update `styles-rtl.css`:

```css
[dir="rtl"] body {
    font-family: 'IRANSans', 'Tahoma', sans-serif;
}
```

#### English Fonts

Uses system fonts for optimal performance:

```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

### 3. Language Detection & Storage

The system automatically detects the user's preferred language:

**Priority Order:**
1. **localStorage** - Previously selected language
2. **URL parameter** - `?lang=fa` or `?lang=en`
3. **Browser language** - `navigator.language`
4. **Default** - English

```javascript
// Automatic detection
const lang = i18n.detectLanguage();

// Manual language switch
i18n.switchLanguage('fa');

// Get current language
const currentLang = i18n.getCurrentLanguage();
```

### 4. URL Structure

The system supports clean URL structure:

```
https://yoursite.com/?lang=en  // English
https://yoursite.com/?lang=fa  // Persian
```

**Benefits:**
- ✅ Shareable language-specific links
- ✅ SEO-friendly URLs
- ✅ Browser back/forward button support
- ✅ No page reload required

---

## 🔍 SEO Optimization

### 1. Hreflang Tags

Automatically generated for each language:

```html
<link rel="alternate" hreflang="en" href="?lang=en">
<link rel="alternate" hreflang="fa" href="?lang=fa">
<link rel="alternate" hreflang="x-default" href="?lang=en">
```

### 2. Meta Tags

Dynamic meta tags for each language:

```html
<!-- English -->
<meta name="description" content="Complete Product Catalog - Industrial Automation Solutions">
<html lang="en">

<!-- Persian -->
<meta name="description" content="کاتالوگ کامل محصولات - راهکارهای اتوماسیون صنعتی">
<html lang="fa">
```

### 3. Open Graph Tags

Social media optimization:

```html
<!-- English -->
<meta property="og:title" content="Delta Industrial Automation">
<meta property="og:locale" content="en_US">

<!-- Persian -->
<meta property="og:title" content="اتوماسیون صنعتی دلتا">
<meta property="og:locale" content="fa_IR">
```

### 4. Structured Data (Recommended Addition)

Add JSON-LD for better SEO:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Kamyab Maram Group",
  "alternateName": "گروه کامیاب مرام",
  "url": "https://www.deltaww.ir",
  "logo": "https://yoursite.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+98-21-67343",
    "contactType": "technical support",
    "availableLanguage": ["en", "fa"]
  }
}
</script>
```

---

## 💾 Content Structure & Translation Management

### 1. Translation File Structure

Edit `translations.js` to add/modify translations:

```javascript
const translations = {
    en: {
        title: "Delta Industrial Automation",
        nav: {
            about: "About",
            products: "Products"
        },
        footer: {
            contact: "Contact Us"
        }
    },
    fa: {
        title: "اتوماسیون صنعتی دلتا",
        nav: {
            about: "درباره ما",
            products: "محصولات"
        },
        footer: {
            contact: "تماس با ما"
        }
    }
};
```

### 2. Accessing Translations in JavaScript

```javascript
// Get translation by key
const title = i18n.t('title');

// Get nested translation
const aboutNav = i18n.t('nav.about');

// Get all translations for current language
const allTranslations = i18n.getCurrentTranslations();
```

### 3. Dynamic Content Loading

For arrays and lists:

```javascript
// In translations.js
activities: [
    "Item 1",
    "Item 2",
    "Item 3"
]

// In your JavaScript
const activities = i18n.t('about.activities');
activities.forEach(activity => {
    console.log(activity);
});
```

### 4. Fallback Strategy

If a translation is missing:

```javascript
// The system will:
// 1. Try to get Persian translation
// 2. If not found, fallback to English
// 3. If still not found, return the key

const text = i18n.t('missing.key') || 'Default Text';
```

---

## 🎯 User Experience Features

### 1. Language Switcher

Fixed position language switcher with active state:

```html
<div class="language-switcher">
    <button data-lang-switch="en" class="lang-btn">English</button>
    <button data-lang-switch="fa" class="lang-btn">فارسی</button>
</div>
```

**Features:**
- ✅ Fixed position (visible on all pages)
- ✅ Active state indicator
- ✅ Smooth transitions
- ✅ Responsive design

### 2. Smooth Language Switching

No page reload required:

```javascript
// Language switch happens instantly
i18n.switchLanguage('fa');
// All content updates automatically
```

### 3. Persistent Language Selection

Uses localStorage to remember user preference:

```javascript
// Automatically saves to localStorage
localStorage.setItem('preferred-language', 'fa');

// Automatically loads on next visit
const savedLang = localStorage.getItem('preferred-language');
```

### 4. Keyboard Navigation Support

Language switcher is keyboard accessible:

```html
<!-- Use Tab to navigate, Enter/Space to select -->
<button data-lang-switch="en" tabindex="0">English</button>
```

---

## 📱 Responsive Design

### Mobile Optimization

```css
@media (max-width: 768px) {
    /* Smaller language switcher on mobile */
    .language-switcher {
        top: 10px;
        padding: 0.3rem;
    }

    /* Adjusted typography for Persian on mobile */
    [dir="rtl"] h1 {
        font-size: 1.8rem;
    }
}
```

### Touch-Friendly

All interactive elements have sufficient touch targets (minimum 44x44px).

---

## 🔧 Advanced Configuration

### 1. Adding a New Language

To add a third language (e.g., Arabic):

```javascript
// In translations.js
const translations = {
    en: { /* English translations */ },
    fa: { /* Persian translations */ },
    ar: { /* Arabic translations */ }
};

// In i18n.js - Update detectLanguage()
if (browserLang.startsWith('ar')) {
    return 'ar';
}
```

### 2. Custom Language Detection

Override the default detection:

```javascript
// Force a specific language
i18n.switchLanguage('fa', false);

// Detect from subdomain
const subdomain = window.location.hostname.split('.')[0];
if (subdomain === 'fa') {
    i18n.switchLanguage('fa');
}
```

### 3. Event Listeners

Listen for language changes:

```javascript
i18n.onChange((newLang) => {
    console.log(`Language changed to: ${newLang}`);
    // Your custom logic here
    updateCustomContent(newLang);
});
```

### 4. Programmatic Translation Updates

```javascript
// Update specific element
const element = document.querySelector('#myElement');
element.textContent = i18n.t('my.translation.key');

// Update multiple elements
document.querySelectorAll('.translatable').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = i18n.t(key);
});
```

---

## 🎨 CSS Direction-Aware Utilities

### Logical Properties (Modern Approach)

Instead of `left/right`, use logical properties:

```css
/* Old way */
padding-left: 1rem;
margin-right: 2rem;

/* New way (direction-aware) */
padding-inline-start: 1rem;
margin-inline-end: 2rem;
```

### Custom CSS Variables

```css
:root[dir="rtl"] {
    --direction: rtl;
    --align-start: right;
    --align-end: left;
}

:root[dir="ltr"] {
    --direction: ltr;
    --align-start: left;
    --align-end: right;
}

/* Use in your styles */
.element {
    text-align: var(--align-start);
}
```

---

## 📊 Performance Optimization

### 1. Lazy Loading Fonts

```html
<!-- Preload critical fonts -->
<link rel="preload" href="vazirmatn-font.woff2" as="font" type="font/woff2" crossorigin>
```

### 2. Minimize Translation File Size

Split translations by page:

```javascript
// translations-home.js
// translations-products.js
// translations-contact.js

// Load only needed translations
import(`./translations-${currentPage}.js`);
```

### 3. Cache Translations

```javascript
// Cache translations in sessionStorage
sessionStorage.setItem('translations-en', JSON.stringify(translations.en));

// Retrieve from cache
const cached = JSON.parse(sessionStorage.getItem('translations-en'));
```

---

## ♿ Accessibility

### 1. ARIA Labels

```html
<button data-lang-switch="fa" aria-label="Switch to Persian language">
    فارسی
</button>
```

### 2. Screen Reader Support

```html
<!-- Announce language changes -->
<div role="status" aria-live="polite" aria-atomic="true">
    <span class="sr-only">Language changed to Persian</span>
</div>
```

### 3. Focus Management

```css
/* Visible focus indicators */
[dir="rtl"] *:focus {
    outline: 2px solid #2a5298;
    outline-offset: 2px;
}
```

---

## 🧪 Testing Checklist

### Visual Testing

- [ ] All text displays correctly in both languages
- [ ] Layout doesn't break in RTL mode
- [ ] Icons mirror correctly (arrows, etc.)
- [ ] Images position correctly
- [ ] Navigation flows naturally

### Functional Testing

- [ ] Language switcher works without page reload
- [ ] Selected language persists across sessions
- [ ] URL parameters work correctly
- [ ] Browser back/forward buttons work
- [ ] Search functionality works in both languages

### SEO Testing

- [ ] Hreflang tags are correct
- [ ] Meta descriptions update per language
- [ ] Page titles update per language
- [ ] Open Graph tags work
- [ ] Structured data is valid

### Performance Testing

- [ ] Font loading doesn't block rendering
- [ ] Language switch is instant (<100ms)
- [ ] No layout shift on direction change
- [ ] Images load efficiently

---

## 🐛 Troubleshooting

### Issue: Text not translating

**Solution:**
```javascript
// Check if data-i18n attribute exists
<element data-i18n="key.path">Text</element>

// Verify translation key exists in translations.js
translations.en.key.path = "Translation"
```

### Issue: RTL layout broken

**Solution:**
```css
/* Ensure dir attribute is set */
html[dir="rtl"] { }

/* Check for hardcoded left/right properties */
/* Replace with logical properties */
```

### Issue: Fonts not loading

**Solution:**
```html
<!-- Check CDN is accessible -->
<link rel="preconnect" href="https://cdn.jsdelivr.net">

<!-- Verify font URL is correct -->
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');
```

### Issue: Language not persisting

**Solution:**
```javascript
// Check localStorage is enabled
if (typeof(Storage) !== "undefined") {
    localStorage.setItem('preferred-language', 'fa');
}

// Clear and reset if corrupted
localStorage.removeItem('preferred-language');
```

---

## 📈 Future Enhancements

### 1. CMS Integration

Integrate with headless CMS:

```javascript
// Fetch translations from API
fetch('/api/translations/fa')
    .then(res => res.json())
    .then(data => {
        translations.fa = data;
        i18n.updatePageContent('fa');
    });
```

### 2. Translation Management Tools

Use tools like:
- **Lokalise**
- **Crowdin**
- **POEditor**
- **Transifex**

### 3. Automatic Translation

Add Google Translate API as fallback:

```javascript
async function autoTranslate(text, targetLang) {
    const response = await fetch(`/api/translate?text=${text}&lang=${targetLang}`);
    return await response.json();
}
```

### 4. A/B Testing

Test language preference detection:

```javascript
// Track which detection method works best
analytics.track('language_detected', {
    method: 'browser', // or 'localStorage', 'url'
    language: detectedLang
});
```

---

## 📚 Resources

### Persian Typography
- [Vazir Font](https://github.com/rastikerdar/vazirmatn)
- [Iranian Sans Font](https://github.com/rastikerdar/iran-sans)
- [Persian Typography Guide](https://persian-computing.org/)

### RTL Development
- [RTL Styling 101](https://rtlstyling.com/)
- [BiDi (Bidirectional) Text](https://www.w3.org/International/articles/inline-bidi-markup/)

### SEO for Multilingual Sites
- [Google's Multilingual SEO Guide](https://developers.google.com/search/docs/advanced/crawling/localized-versions)
- [Hreflang Implementation](https://ahrefs.com/blog/hreflang-tags/)

---

## 📞 Support

For questions or issues with this implementation:

1. Check the troubleshooting section above
2. Review the code comments in each file
3. Test in different browsers and devices
4. Validate HTML/CSS using W3C validators

---

## 📄 License

This implementation is provided as-is for the Delta Products website by Kamyab Maram Group.

---

## ✅ Production Checklist

Before deploying to production:

- [ ] Test in Chrome, Firefox, Safari, Edge
- [ ] Test on iOS and Android devices
- [ ] Validate all translations are complete
- [ ] Check all links work in both languages
- [ ] Verify SEO tags are correct
- [ ] Test with screen readers
- [ ] Validate HTML/CSS
- [ ] Check page load performance
- [ ] Test with VPN/different locations
- [ ] Backup translation files
- [ ] Document custom modifications

---

**Built with ❤️ for Delta Industrial Automation & Kamyab Maram Group**

*Last Updated: 2025-06*
