# 🚀 Quick Implementation Guide
## Bilingual Website Setup (Persian/English)

This guide will help you implement the bilingual system in **15 minutes**.

---

## ⚡ Quick Start (3 Steps)

### Step 1: Add Files to Your Project

Copy these 4 files to your website directory:

```
your-website/
├── translations.js       ← Translation strings
├── i18n.js              ← Language manager
├── styles-rtl.css       ← RTL/LTR styles
└── index-bilingual.html ← Example implementation
```

### Step 2: Add to Your HTML

Add these lines to your `<head>` section:

```html
<head>
    <!-- Your existing head content -->

    <!-- Add RTL/LTR Support -->
    <link rel="stylesheet" href="styles-rtl.css">
</head>
```

Add these lines before closing `</body>`:

```html
<body>
    <!-- Your existing content -->

    <!-- Add Language Switcher -->
    <div class="language-switcher">
        <button data-lang-switch="en">English</button>
        <button data-lang-switch="fa">فارسی</button>
    </div>

    <!-- Add Scripts -->
    <script src="translations.js"></script>
    <script src="i18n.js"></script>
</body>
```

### Step 3: Make Content Translatable

Add `data-i18n` attribute to elements you want to translate:

**Before:**
```html
<h1>Delta Industrial Automation</h1>
<a href="#about">About</a>
```

**After:**
```html
<h1 data-i18n="title">Delta Industrial Automation</h1>
<a href="#about" data-i18n="nav.about">About</a>
```

**Done! 🎉** Your website now supports Persian and English.

---

## 📝 Adding Translations

### Edit `translations.js`

Add your translations in both languages:

```javascript
const translations = {
    en: {
        title: "Your English Title",
        description: "Your English Description"
    },
    fa: {
        title: "عنوان فارسی شما",
        description: "توضیحات فارسی شما"
    }
};
```

### Use in HTML

```html
<h1 data-i18n="title">Default Text</h1>
<p data-i18n="description">Default Description</p>
```

---

## 🎨 Common Use Cases

### 1. Translating Navigation

```html
<!-- HTML -->
<nav>
    <a href="#home" data-i18n="nav.home">Home</a>
    <a href="#about" data-i18n="nav.about">About</a>
    <a href="#contact" data-i18n="nav.contact">Contact</a>
</nav>

<!-- translations.js -->
en: {
    nav: {
        home: "Home",
        about: "About",
        contact: "Contact"
    }
}
fa: {
    nav: {
        home: "خانه",
        about: "درباره ما",
        contact: "تماس با ما"
    }
}
```

### 2. Translating Input Placeholders

```html
<!-- HTML -->
<input type="text" data-i18n="searchPlaceholder" placeholder="Search...">

<!-- translations.js -->
en: {
    searchPlaceholder: "Search products..."
}
fa: {
    searchPlaceholder: "جستجوی محصولات..."
}
```

### 3. Translating Buttons

```html
<!-- HTML -->
<button data-i18n="common.submit">Submit</button>
<button data-i18n="common.cancel">Cancel</button>

<!-- translations.js -->
en: {
    common: {
        submit: "Submit",
        cancel: "Cancel"
    }
}
fa: {
    common: {
        submit: "ارسال",
        cancel: "لغو"
    }
}
```

### 4. Translating Lists (Dynamic)

```html
<!-- HTML -->
<ul id="features-list"></ul>

<!-- JavaScript -->
<script>
const features = i18n.t('product.features');
const list = document.getElementById('features-list');
list.innerHTML = features.map(f => `<li>${f}</li>`).join('');
</script>

<!-- translations.js -->
en: {
    product: {
        features: ["Feature 1", "Feature 2", "Feature 3"]
    }
}
fa: {
    product: {
        features: ["ویژگی ۱", "ویژگی ۲", "ویژگی ۳"]
    }
}
```

---

## 🎯 CSS RTL Fixes

### Common RTL Issues and Solutions

#### Issue: Text alignment wrong in Persian

```css
/* Add to your CSS */
[dir="rtl"] .your-element {
    text-align: right;
}
```

#### Issue: Margins/padding reversed

```css
/* Instead of this */
.element {
    margin-left: 20px;
}

/* Use this */
[dir="ltr"] .element {
    margin-left: 20px;
}
[dir="rtl"] .element {
    margin-right: 20px;
}
```

#### Issue: Borders on wrong side

```css
/* Instead of this */
.box {
    border-left: 4px solid blue;
}

/* Use this */
[dir="ltr"] .box {
    border-left: 4px solid blue;
}
[dir="rtl"] .box {
    border-right: 4px solid blue;
}
```

#### Issue: Icons need to flip

```css
/* Flip icons in RTL */
[dir="rtl"] .arrow-icon {
    transform: scaleX(-1);
}
```

---

## 🔧 JavaScript API

### Get Current Language

```javascript
const currentLang = i18n.getCurrentLanguage();
console.log(currentLang); // 'en' or 'fa'
```

### Switch Language

```javascript
// Switch to Persian
i18n.switchLanguage('fa');

// Switch to English
i18n.switchLanguage('en');
```

### Get Translation

```javascript
// Get single translation
const title = i18n.t('title');

// Get nested translation
const aboutNav = i18n.t('nav.about');

// Use in your code
document.getElementById('myElement').textContent = i18n.t('my.key');
```

### Listen for Language Changes

```javascript
i18n.onChange((newLang) => {
    console.log('Language changed to:', newLang);
    // Update your custom content
    updateMyCustomContent(newLang);
});
```

---

## 📱 Responsive Design

The system is already mobile-responsive. On small screens:
- Language switcher adjusts size
- Layout adapts for both RTL/LTR
- Touch-friendly buttons

Test on different devices:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (375px)

---

## ✅ Testing Checklist

After implementation, test these:

### Visual Tests
- [ ] Click English button - everything shows in English
- [ ] Click Persian button - everything shows in Persian
- [ ] Layout looks good in both languages
- [ ] No text overflow or cut-off
- [ ] Images position correctly

### Functional Tests
- [ ] Language persists after page reload
- [ ] URL shows `?lang=fa` for Persian, `?lang=en` for English
- [ ] Browser back button works
- [ ] Search works in both languages
- [ ] All links work

### Mobile Tests
- [ ] Language switcher visible on mobile
- [ ] Layout responsive in both languages
- [ ] Text readable on small screens
- [ ] Buttons easily tappable

---

## 🐛 Common Issues

### Problem: Text not translating

**Check:**
1. Is `data-i18n` attribute present?
2. Does the key exist in `translations.js`?
3. Are scripts loaded in correct order?

**Solution:**
```html
<!-- Correct order -->
<script src="translations.js"></script>
<script src="i18n.js"></script>
```

### Problem: Layout breaks in Persian

**Check:**
1. Is `styles-rtl.css` loaded?
2. Is `dir="rtl"` attribute set on `<html>`?

**Solution:**
Add to your CSS:
```css
[dir="rtl"] body {
    direction: rtl;
    text-align: right;
}
```

### Problem: Language not persisting

**Check:**
1. Is localStorage enabled in browser?
2. Are you in incognito/private mode?

**Solution:**
```javascript
// Check if localStorage works
if (typeof(Storage) !== "undefined") {
    console.log("localStorage is available");
} else {
    console.log("localStorage not available");
}
```

### Problem: Persian font not showing

**Check:**
1. Is font CDN accessible?
2. Is font loaded in CSS?

**Solution:**
```css
@import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css');

[dir="rtl"] body {
    font-family: 'Vazirmatn', Tahoma, sans-serif;
}
```

---

## 🎓 Advanced Usage

### Custom Font

To use a different Persian font:

```css
/* In styles-rtl.css, replace Vazirmatn with your font */
@import url('your-font-url-here.css');

[dir="rtl"] body {
    font-family: 'YourFontName', Tahoma, sans-serif;
}
```

### Add Third Language

To add Arabic or another language:

```javascript
// In translations.js
const translations = {
    en: { /* English */ },
    fa: { /* Persian */ },
    ar: { /* Arabic */ }
};

// Add button to HTML
<button data-lang-switch="ar">العربية</button>
```

### Programmatic Translation

Update content dynamically:

```javascript
// Update element manually
function updatePrice(price) {
    const currency = i18n.getCurrentLanguage() === 'fa' ? 'تومان' : 'USD';
    document.getElementById('price').textContent = `${price} ${currency}`;
}

// Call when language changes
i18n.onChange(() => {
    updatePrice(1000);
});
```

---

## 📊 Performance Tips

### 1. Preload Fonts

```html
<link rel="preload" href="vazirmatn-font.woff2" as="font" type="font/woff2" crossorigin>
```

### 2. Minimize Translation File

Only include translations you need on each page.

### 3. Cache Translations

```javascript
// Store in sessionStorage for faster access
sessionStorage.setItem('translations-fa', JSON.stringify(translations.fa));
```

---

## 📞 Need Help?

### Quick Reference

- **Change language**: Click English/فارسی button
- **Add translation**: Edit `translations.js`
- **Fix RTL layout**: Edit `styles-rtl.css`
- **Customize behavior**: Edit `i18n.js`

### Debug Mode

Enable console logging:

```javascript
// In browser console
localStorage.setItem('i18n-debug', 'true');
// Reload page
```

---

## ✨ You're All Set!

Your website now supports:
- ✅ Automatic language detection
- ✅ RTL/LTR layout switching
- ✅ Persistent language selection
- ✅ SEO-optimized URLs
- ✅ Beautiful Persian typography
- ✅ Mobile-responsive design

**Next Steps:**
1. Add your content translations to `translations.js`
2. Test on different devices
3. Deploy to production

---

**Questions?** Check the full [README-BILINGUAL.md](README-BILINGUAL.md) for detailed documentation.

**Made with ❤️ for Delta Industrial Automation**
