# 🔄 Upgrade Instructions
## Converting Your Existing index.html to Bilingual

This guide shows you how to upgrade your existing `index.html` to the new optimized bilingual version.

---

## ⚡ Quick Upgrade (3 Options)

### Option 1: Use the Pre-Built Optimized File (Recommended)

**Simplest method - Ready in 2 minutes!**

1. **Backup your current file:**
   ```bash
   cp index.html index.html.backup
   ```

2. **Use the optimized version:**
   ```bash
   cp index-optimized.html index.html
   ```

3. **Add the required files:**
   - Ensure `translations.js`, `i18n.js`, and `styles-rtl.css` are in the same directory

4. **Test it:**
   - Open `index.html` in your browser
   - Click the language switcher buttons
   - Verify everything works

**Done!** Your site is now bilingual! 🎉

---

### Option 2: Manual Integration (Full Control)

**Add bilingual features to your existing index.html**

#### Step 1: Update `<head>` Section

Find your `<head>` section and add:

```html
<head>
    <!-- Your existing meta tags -->

    <!-- ADD THESE: Bilingual Meta Tags -->
    <meta property="og:locale" content="en_US">
    <meta property="og:locale:alternate" content="fa_IR">

    <!-- ADD THESE: Hreflang Tags -->
    <link rel="alternate" hreflang="en" href="https://www.deltaww.ir/?lang=en">
    <link rel="alternate" hreflang="fa" href="https://www.deltaww.ir/?lang=fa">
    <link rel="alternate" hreflang="x-default" href="https://www.deltaww.ir/?lang=en">

    <!-- ADD THIS: RTL/LTR Styles -->
    <link rel="stylesheet" href="styles-rtl.css">
</head>
```

#### Step 2: Add Language Switcher

Right after your opening `<body>` tag, add:

```html
<body>
    <!-- ADD THIS: Language Switcher -->
    <div class="language-switcher">
        <button data-lang-switch="en" class="lang-btn" id="btn-en">English</button>
        <button data-lang-switch="fa" class="lang-btn" id="btn-fa">فارسی</button>
    </div>

    <!-- Your existing content -->
```

#### Step 3: Add Translation Attributes

Add `data-i18n` to elements you want to translate:

**Before:**
```html
<h1>Delta Industrial Automation</h1>
<p>Complete Product Catalog</p>
<a href="#about">About</a>
```

**After:**
```html
<h1 data-i18n="title">Delta Industrial Automation</h1>
<p data-i18n="subtitle">Complete Product Catalog</p>
<a href="#about" data-i18n="nav.about">About</a>
```

**Common Elements to Update:**

```html
<!-- Header -->
<h1 data-i18n="title">Delta Industrial Automation</h1>
<p class="subtitle" data-i18n="subtitle">Complete Product Catalog - Industrial Automation Solutions</p>

<!-- Navigation -->
<a href="#about" data-i18n="nav.about">About</a>
<a href="#products" data-i18n="nav.products">Products</a>
<a href="#inverters" data-i18n="nav.inverters">Inverters</a>
<a href="#servo" data-i18n="nav.servo">Servo Systems</a>
<a href="#plc" data-i18n="nav.plc">PLCs</a>
<a href="#hmi" data-i18n="nav.hmi">HMI Panels</a>
<a href="#temperature" data-i18n="nav.temperature">Temperature Controllers</a>
<a href="#power" data-i18n="nav.power">Power Supplies</a>
<a href="#sensors" data-i18n="nav.sensors">Sensors</a>
<a href="#training" data-i18n="nav.training">Training</a>
<a href="#support" data-i18n="nav.support">Support</a>
<a href="#warranty" data-i18n="nav.warranty">Warranty</a>

<!-- Search -->
<input type="text" id="searchInput" data-i18n="searchPlaceholder" placeholder="Search...">

<!-- Section Headings -->
<h2 data-i18n="about.title">About Kamyab Maram Company</h2>
<h2 data-i18n="products.title">Product Categories</h2>

<!-- Buttons -->
<a href="#details" class="btn" data-i18n="products.viewDetails">View Details</a>

<!-- Footer -->
<h3 data-i18n="footer.contact">Contact Kamyab Maram Group</h3>
<p data-i18n="footer.representative">Official Delta Products Representative in Iran</p>
```

#### Step 4: Add Scripts Before `</body>`

Find the closing `</body>` tag and add before it:

```html
    <!-- ADD THESE: Bilingual Scripts -->
    <script src="translations.js"></script>
    <script src="i18n.js"></script>

    <!-- ADD THIS: Language Button Updates -->
    <script>
        // Set active language button
        if (typeof i18n !== 'undefined') {
            i18n.onChange((lang) => {
                document.querySelectorAll('.lang-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                document.getElementById(`btn-${lang}`).classList.add('active');
            });

            // Set initial active button
            document.getElementById(`btn-${i18n.getCurrentLanguage()}`).classList.add('active');
        }
    </script>
</body>
```

---

### Option 3: Automated Script (For Developers)

**Use this Node.js script to automatically add translation attributes:**

Create a file called `upgrade-html.js`:

```javascript
const fs = require('fs');
const path = require('path');

// Read original file
const inputFile = 'index.html';
const outputFile = 'index-upgraded.html';
let html = fs.readFileSync(inputFile, 'utf8');

// Define translations map
const translationsMap = {
    'Delta Industrial Automation': 'title',
    'Complete Product Catalog - Industrial Automation Solutions': 'subtitle',
    'Presented by Kamyab Maram Group | Version 2025-6.1': 'version',
    'About': 'nav.about',
    'Products': 'nav.products',
    'Inverters': 'nav.inverters',
    'Servo Systems': 'nav.servo',
    'PLCs': 'nav.plc',
    'HMI Panels': 'nav.hmi',
    'Temperature Controllers': 'nav.temperature',
    'Power Supplies': 'nav.power',
    'Sensors': 'nav.sensors',
    'Training': 'nav.training',
    'Support': 'nav.support',
    'Warranty': 'nav.warranty',
    'Search products, models, specifications...': 'searchPlaceholder',
    'View Details': 'products.viewDetails'
};

// Add data-i18n attributes
Object.keys(translationsMap).forEach(text => {
    const key = translationsMap[text];
    // Match text in specific tags
    const patterns = [
        new RegExp(`(<h1[^>]*>)${text}(<\/h1>)`, 'g'),
        new RegExp(`(<h2[^>]*>)${text}(<\/h2>)`, 'g'),
        new RegExp(`(<p[^>]*>)${text}(<\/p>)`, 'g'),
        new RegExp(`(<a[^>]*>)${text}(<\/a>)`, 'g'),
        new RegExp(`(placeholder=")${text}(")`, 'g')
    ];

    patterns.forEach(pattern => {
        html = html.replace(pattern, (match, p1, p2) => {
            if (p1.includes('data-i18n')) return match; // Already has attribute
            if (p1.includes('placeholder')) {
                return `${p1.replace('placeholder=', `data-i18n="${key}" placeholder=`)}${text}${p2}`;
            }
            return `${p1.replace('>', ` data-i18n="${key}">`)}${text}${p2}`;
        });
    });
});

// Add language switcher after <body>
html = html.replace('<body>', `<body>
    <!-- Language Switcher -->
    <div class="language-switcher">
        <button data-lang-switch="en" class="lang-btn" id="btn-en">English</button>
        <button data-lang-switch="fa" class="lang-btn" id="btn-fa">فارسی</button>
    </div>
`);

// Add RTL CSS to head
html = html.replace('</head>', `    <link rel="stylesheet" href="styles-rtl.css">
</head>`);

// Add scripts before </body>
html = html.replace('</body>', `    <script src="translations.js"></script>
    <script src="i18n.js"></script>
</body>`);

// Write output
fs.writeFileSync(outputFile, html);

console.log(`✅ Upgraded HTML saved to ${outputFile}`);
console.log('⚠️  Please review the file and add any missing translation attributes manually.');
```

**Run it:**
```bash
node upgrade-html.js
```

---

## 🎯 Translation Coverage Checklist

After upgrading, verify you've added `data-i18n` attributes to:

### Essential Elements

- [ ] Page title (`<h1>`)
- [ ] Subtitle
- [ ] All navigation links
- [ ] Search placeholder
- [ ] All section headings (`<h2>`)
- [ ] All subsection headings (`<h3>`)
- [ ] All buttons and links
- [ ] Footer content
- [ ] Contact information labels

### Common Patterns

**Headings:**
```html
<h2 data-i18n="section.heading">Section Title</h2>
<h3 data-i18n="section.subheading">Subsection</h3>
```

**Links & Buttons:**
```html
<a href="#" data-i18n="common.learnMore">Learn More</a>
<button data-i18n="common.submit">Submit</button>
```

**Input Fields:**
```html
<input type="text" data-i18n="form.name" placeholder="Your Name">
```

**Lists (Dynamic):**
```html
<ul id="features-list"></ul>
<script>
const features = i18n.t('product.features');
document.getElementById('features-list').innerHTML =
    features.map(f => `<li>${f}</li>`).join('');
</script>
```

---

## 🧪 Testing Checklist

After upgrading, test these:

### Functionality Tests

- [ ] Click English button → All text switches to English
- [ ] Click فارسی button → All text switches to Persian
- [ ] Reload page → Language preference persists
- [ ] Check URL → Shows `?lang=en` or `?lang=fa`
- [ ] Test search → Works in both languages
- [ ] Test navigation → All anchor links work
- [ ] Test on mobile → Responsive in both languages

### Visual Tests

- [ ] Persian text is right-aligned
- [ ] English text is left-aligned
- [ ] Layout doesn't break in RTL mode
- [ ] Language switcher is visible and positioned correctly
- [ ] All buttons are touchable/clickable
- [ ] No horizontal scrolling
- [ ] Tables display correctly in both directions
- [ ] Lists have proper alignment

### SEO Tests

- [ ] View page source → Check `<html lang="en">` or `lang="fa"`
- [ ] Check `<html dir="ltr">` or `dir="rtl"`
- [ ] Verify hreflang tags exist
- [ ] Check meta description updates per language
- [ ] Test Open Graph tags (share on social media)

### Browser Tests

Test in these browsers:

- [ ] Chrome/Edge (Windows)
- [ ] Firefox (Windows)
- [ ] Safari (Mac/iOS)
- [ ] Chrome (Android)
- [ ] Samsung Internet

---

## 🔍 Troubleshooting

### Problem: Text Not Translating

**Check:**
1. Is `data-i18n` attribute present?
2. Does the translation key exist in `translations.js`?
3. Are scripts loading? Check browser console for errors
4. Is the translation key path correct? (e.g., `nav.about` not `about`)

**Fix:**
```html
<!-- Wrong -->
<h1>Delta Industrial Automation</h1>

<!-- Correct -->
<h1 data-i18n="title">Delta Industrial Automation</h1>
```

### Problem: Layout Breaks in Persian

**Check:**
1. Is `styles-rtl.css` loaded?
2. Is `dir="rtl"` set on `<html>`?

**Fix:**
Add to your CSS:
```css
[dir="rtl"] .your-element {
    text-align: right;
}
```

### Problem: Language Not Persisting

**Check:**
1. Is localStorage enabled?
2. Are you in incognito mode?

**Fix:**
Test in normal browser window, not incognito.

### Problem: Missing Translations

**Fix:**
Add missing translations to `translations.js`:

```javascript
en: {
    newSection: {
        title: "New Section Title",
        description: "Description here"
    }
},
fa: {
    newSection: {
        title: "عنوان بخش جدید",
        description: "توضیحات اینجا"
    }
}
```

---

## 📊 Performance Optimization

### After Upgrading

1. **Minify JavaScript:**
   ```bash
   # Using terser
   npx terser translations.js -o translations.min.js
   npx terser i18n.js -o i18n.min.js
   ```

2. **Minify CSS:**
   ```bash
   # Using cssnano
   npx cssnano styles-rtl.css styles-rtl.min.css
   ```

3. **Update HTML to use minified files:**
   ```html
   <link rel="stylesheet" href="styles-rtl.min.css">
   <script src="translations.min.js"></script>
   <script src="i18n.min.js"></script>
   ```

4. **Enable Gzip Compression (Server-side)**

   **Apache (.htaccess):**
   ```apache
   <IfModule mod_deflate.c>
       AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript
   </IfModule>
   ```

   **Nginx:**
   ```nginx
   gzip on;
   gzip_types text/html text/css text/javascript application/javascript;
   ```

5. **Cache Static Files**

   **Apache:**
   ```apache
   <IfModule mod_expires.c>
       ExpiresActive On
       ExpiresByType text/css "access plus 1 year"
       ExpiresByType text/javascript "access plus 1 year"
       ExpiresByType application/javascript "access plus 1 year"
   </IfModule>
   ```

---

## 🚀 Deployment

### Before Going Live

1. **Replace your old index.html:**
   ```bash
   # Backup first!
   mv index.html index.html.old
   mv index-optimized.html index.html
   ```

2. **Upload these files to your server:**
   - `index.html` (upgraded version)
   - `translations.js`
   - `i18n.js`
   - `styles-rtl.css`
   - `sitemap.xml`
   - `robots.txt`

3. **Test on production:**
   - Visit your website
   - Test language switching
   - Check mobile version
   - Verify SEO tags

4. **Submit sitemap to Google:**
   - Go to [Google Search Console](https://search.google.com/search-console)
   - Add your sitemap URL: `https://yoursite.com/sitemap.xml`

---

## 📈 Monitoring

### Track Language Usage

Add to your analytics:

```javascript
// Track language switches
i18n.onChange((newLang) => {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'language_change', {
            'new_language': newLang
        });
    }

    // Or custom analytics
    console.log('Language switched to:', newLang);
});
```

### Monitor Performance

```javascript
// Track page load time
window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page load time:', pageLoadTime + 'ms');
});
```

---

## ✅ Final Verification

Run through this checklist:

- [ ] Backup of original file created
- [ ] Bilingual files added (translations.js, i18n.js, styles-rtl.css)
- [ ] Language switcher visible
- [ ] Meta tags updated
- [ ] Translation attributes added to all elements
- [ ] Search functionality working
- [ ] Navigation working
- [ ] Tested in multiple browsers
- [ ] Tested on mobile
- [ ] Language persists after reload
- [ ] SEO tags present
- [ ] Performance acceptable (<3s load time)

---

## 🎉 Success!

Your website is now bilingual! Users can:

✅ Switch between English and Persian
✅ See content in their preferred language
✅ Share language-specific links
✅ Experience proper RTL/LTR layout
✅ Have their preference remembered

---

## 📞 Need Help?

- **Troubleshooting**: See README-BILINGUAL.md → Troubleshooting section
- **Examples**: Check IMPLEMENTATION-GUIDE.md
- **Architecture**: Review ARCHITECTURE.md

---

**Last Updated:** June 2025
**Version:** 1.0
