# 🏗️ Bilingual Website Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     USER VISITS WEBSITE                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              LANGUAGE DETECTION SYSTEM                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  1. Check localStorage (preferred-language)              │  │
│  │  2. Check URL parameter (?lang=fa or ?lang=en)          │  │
│  │  3. Check browser language (navigator.language)          │  │
│  │  4. Use default (en)                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    APPLY LANGUAGE                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  • Set HTML lang="fa" or lang="en"                       │  │
│  │  • Set HTML dir="rtl" or dir="ltr"                       │  │
│  │  • Add body class "lang-fa" or "lang-en"                 │  │
│  │  • Load appropriate font (Vazirmatn or Segoe UI)        │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  LOAD CONTENT                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  • Find all elements with [data-i18n] attribute         │  │
│  │  • Replace content with translation                      │  │
│  │  • Update meta tags                                      │  │
│  │  • Update Open Graph tags                               │  │
│  │  • Generate hreflang tags                               │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  APPLY STYLING                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  [dir="rtl"] CSS rules → Persian (RTL)                  │  │
│  │  • Text align right                                      │  │
│  │  • Reverse flex direction                               │  │
│  │  • Flip borders (left → right)                          │  │
│  │  • Mirror icons                                          │  │
│  │                                                           │  │
│  │  [dir="ltr"] CSS rules → English (LTR)                  │  │
│  │  • Text align left                                       │  │
│  │  • Normal flex direction                                │  │
│  │  • Standard borders                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    RENDER PAGE                                   │
│                                                                  │
│  ┌────────────────────────────────────────────────┐            │
│  │  Language Switcher   [ English ] [ فارسی ]     │            │
│  └────────────────────────────────────────────────┘            │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Content displayed in selected language                 │   │
│  │  Layout properly aligned (RTL or LTR)                   │   │
│  │  Font appropriate for language                          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        WEBSITE                                │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  HTML Layer (index-bilingual.html)                     │ │
│  │  • Semantic markup                                     │ │
│  │  • data-i18n attributes                                │ │
│  │  • Language switcher button                            │ │
│  │  • SEO meta tags                                       │ │
│  └────────────┬───────────────────────────────────────────┘ │
│               │                                              │
│  ┌────────────┴───────────────────────────────────────────┐ │
│  │  CSS Layer (styles-rtl.css)                            │ │
│  │  • Direction-aware styles [dir="rtl"] [dir="ltr"]     │ │
│  │  • Persian font (@import Vazirmatn)                    │ │
│  │  • Responsive breakpoints                              │ │
│  │  • Accessibility features                              │ │
│  └────────────┬───────────────────────────────────────────┘ │
│               │                                              │
│  ┌────────────┴───────────────────────────────────────────┐ │
│  │  JavaScript Layer                                       │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │  translations.js                                  │ │ │
│  │  │  • Translation strings (en, fa)                   │ │ │
│  │  │  • Nested object structure                        │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │  i18n.js (Core Manager)                          │ │ │
│  │  │  • Language detection                             │ │ │
│  │  │  • DOM manipulation                               │ │ │
│  │  │  • Event system                                   │ │ │
│  │  │  • Storage management                             │ │ │
│  │  │  • SEO tag generation                             │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │  config.js (Optional)                            │ │ │
│  │  │  • Customization options                         │ │ │
│  │  │  • Feature flags                                 │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
USER CLICKS LANGUAGE BUTTON
         │
         ▼
┌────────────────────┐
│ Language Button    │
│ data-lang-switch   │
│ ="fa"              │
└─────────┬──────────┘
          │
          ▼
┌────────────────────────────┐
│ i18n.switchLanguage('fa')  │
└─────────┬──────────────────┘
          │
          ├──────────────────────────────────────┐
          │                                      │
          ▼                                      ▼
┌───────────────────────┐            ┌─────────────────────┐
│ Update HTML Attributes│            │ Save to Storage     │
│ • lang="fa"           │            │ localStorage.set    │
│ • dir="rtl"           │            │ ('preferred-lang')  │
│ • class="lang-fa"     │            └─────────────────────┘
└───────────┬───────────┘
            │
            ▼
┌─────────────────────────────┐
│ Load Translations           │
│ translations.fa = {...}     │
└───────────┬─────────────────┘
            │
            ▼
┌─────────────────────────────────────────┐
│ Update DOM Elements                      │
│ querySelectorAll('[data-i18n]')         │
│ element.textContent = translation       │
└───────────┬─────────────────────────────┘
            │
            ├─────────────────────────────────────┐
            │                                     │
            ▼                                     ▼
┌─────────────────────┐              ┌──────────────────────┐
│ Update Meta Tags    │              │ Update URL           │
│ • <title>           │              │ ?lang=fa             │
│ • description       │              │ (without reload)     │
│ • hreflang          │              └──────────────────────┘
│ • Open Graph        │
└─────────────────────┘
            │
            ▼
┌──────────────────────────────┐
│ Apply CSS Styles             │
│ [dir="rtl"] rules applied    │
│ • Text right-aligned         │
│ • Layout mirrored            │
└──────────────────────────────┘
            │
            ▼
┌──────────────────────────────┐
│ Trigger Events               │
│ i18n.onChange(callback)      │
└──────────────────────────────┘
            │
            ▼
┌──────────────────────────────┐
│ PAGE UPDATED IN PERSIAN      │
│ (No page reload!)            │
└──────────────────────────────┘
```

---

## File Dependencies

```
index-bilingual.html
    │
    ├─── styles-rtl.css
    │       │
    │       └─── Vazirmatn Font (CDN)
    │
    ├─── translations.js
    │       └─── (No dependencies)
    │
    └─── i18n.js
            └─── depends on: translations.js
```

---

## Language Detection Flow

```
                    USER VISITS SITE
                          │
                          ▼
        ┌─────────────────────────────────────┐
        │ Is there a language preference in   │
        │ localStorage?                       │
        └───────────┬──────────┬──────────────┘
                    │          │
                YES │          │ NO
                    │          │
                    ▼          ▼
            Use Stored   ┌─────────────────────┐
            Language     │ Is ?lang= in URL?   │
                         └──────┬────────┬─────┘
                                │        │
                           YES  │        │ NO
                                │        │
                                ▼        ▼
                          Use URL   ┌─────────────────────┐
                          Param     │ Check browser lang  │
                                    │ navigator.language  │
                                    └──────┬───────┬──────┘
                                           │       │
                                 Starts    │       │ Other
                                 with 'fa' │       │
                                           │       │
                                           ▼       ▼
                                      Use 'fa'  Use 'en'
                                                (default)
                                           │       │
                                           └───┬───┘
                                               │
                                               ▼
                                    Save to localStorage
                                               │
                                               ▼
                                    Apply to HTML/DOM
```

---

## Translation Lookup Process

```
HTML Element: <h1 data-i18n="about.title">

        │
        ▼
┌───────────────────────┐
│ Get data-i18n value   │
│ key = "about.title"   │
└─────────┬─────────────┘
          │
          ▼
┌─────────────────────────────┐
│ Get current language        │
│ lang = i18n.currentLang     │
│ (e.g., "fa")                │
└─────────┬───────────────────┘
          │
          ▼
┌─────────────────────────────────┐
│ Split key by dots               │
│ ["about", "title"]              │
└─────────┬───────────────────────┘
          │
          ▼
┌─────────────────────────────────┐
│ Navigate translation object     │
│ translations.fa.about.title     │
└─────────┬───────────────────────┘
          │
          ├──────────────────────────────┐
          │                              │
    FOUND │                              │ NOT FOUND
          │                              │
          ▼                              ▼
┌──────────────────────┐      ┌─────────────────────┐
│ Return translation   │      │ Try fallback (en)   │
│ "درباره ما"         │      │ or return key       │
└─────────┬────────────┘      └──────────┬──────────┘
          │                              │
          └────────────┬─────────────────┘
                       │
                       ▼
            ┌────────────────────────┐
            │ Update element content │
            │ element.textContent =  │
            │ translation            │
            └────────────────────────┘
```

---

## RTL/LTR Styling Logic

```
                    PAGE LOADS
                         │
                         ▼
        ┌────────────────────────────────┐
        │ Check HTML dir attribute       │
        └────────┬───────────┬───────────┘
                 │           │
            dir="rtl"   dir="ltr"
                 │           │
                 ▼           ▼
    ┌────────────────┐  ┌────────────────┐
    │ RTL Styles     │  │ LTR Styles     │
    │                │  │                │
    │ • text-align:  │  │ • text-align:  │
    │   right        │  │   left         │
    │                │  │                │
    │ • flex-        │  │ • flex-        │
    │   direction:   │  │   direction:   │
    │   row-reverse  │  │   row          │
    │                │  │                │
    │ • border-      │  │ • border-      │
    │   right        │  │   left         │
    │                │  │                │
    │ • margin-      │  │ • margin-      │
    │   right        │  │   left         │
    │                │  │                │
    │ • transform:   │  │ • transform:   │
    │   scaleX(-1)   │  │   none         │
    │   (for icons)  │  │                │
    └────────────────┘  └────────────────┘
```

---

## SEO Tag Generation

```
Language Changed
        │
        ▼
┌─────────────────────────────────┐
│ updateMetaTags(lang)            │
└─────────────┬───────────────────┘
              │
              ├───────────────────────────────┐
              │                               │
              ▼                               ▼
┌──────────────────────────┐    ┌─────────────────────────┐
│ Update Basic Meta Tags   │    │ Generate Hreflang Tags  │
│                          │    │                         │
│ • <title>                │    │ <link rel="alternate"   │
│ • <meta description>     │    │  hreflang="en"          │
│ • <html lang="">         │    │  href="?lang=en">       │
└──────────────────────────┘    │                         │
              │                 │ <link rel="alternate"   │
              │                 │  hreflang="fa"          │
              │                 │  href="?lang=fa">       │
              │                 │                         │
              │                 │ <link rel="alternate"   │
              │                 │  hreflang="x-default"   │
              │                 │  href="?lang=en">       │
              │                 └─────────────────────────┘
              │
              ▼
┌──────────────────────────────────┐
│ Update Open Graph Tags           │
│                                  │
│ • og:title                       │
│ • og:description                 │
│ • og:locale (en_US or fa_IR)    │
│ • og:type                        │
└──────────────────────────────────┘
```

---

## Storage Architecture

```
┌────────────────────────────────────────────────────┐
│              BROWSER STORAGE                        │
│                                                     │
│  localStorage                                       │
│  ├── preferred-language: "fa"                      │
│  └── (persistent across sessions)                  │
│                                                     │
│  sessionStorage (optional)                          │
│  ├── translations-en: {...}                        │
│  ├── translations-fa: {...}                        │
│  └── (cleared when browser closes)                 │
│                                                     │
│  URL Parameters                                     │
│  └── ?lang=fa or ?lang=en                          │
│      (shareable, bookmarkable)                     │
└────────────────────────────────────────────────────┘
```

---

## Event System

```
┌────────────────────────────────────────────────────┐
│              i18n Event System                      │
│                                                     │
│  ┌──────────────────────────────────────────────┐ │
│  │ Language Change Event                        │ │
│  │                                              │ │
│  │  User clicks button                         │ │
│  │         │                                    │ │
│  │         ▼                                    │ │
│  │  i18n.switchLanguage('fa')                  │ │
│  │         │                                    │ │
│  │         ▼                                    │ │
│  │  updateHTMLAttributes()                     │ │
│  │  updatePageContent()                        │ │
│  │  updateMetaTags()                           │ │
│  │         │                                    │ │
│  │         ▼                                    │ │
│  │  notifyObservers(newLang) ────────────────┐ │ │
│  └───────────────────────────────────────────┼─┘ │
│                                               │   │
│  ┌────────────────────────────────────────────┼─┐ │
│  │ Registered Callbacks                       │ │ │
│  │                                            │ │ │
│  │  Callback 1: Update custom content    <───┘ │ │
│  │  Callback 2: Log analytics                 │ │
│  │  Callback 3: Update dynamic elements       │ │
│  │  Callback 4: Your custom logic             │ │
│  └────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

---

## Performance Optimization

```
┌────────────────────────────────────────────────────┐
│           PERFORMANCE STRATEGY                      │
│                                                     │
│  1. Font Loading                                   │
│     • Preconnect to CDN                            │
│     • font-display: swap                           │
│     • Subset fonts for Persian characters only     │
│                                                     │
│  2. JavaScript                                      │
│     • Defer non-critical scripts                   │
│     • Minify in production                         │
│     • Gzip compression                             │
│                                                     │
│  3. CSS                                            │
│     • Critical CSS inline                          │
│     • Async load full stylesheet                   │
│     • Minify and combine                           │
│                                                     │
│  4. Translation Loading                             │
│     • Cache in sessionStorage                      │
│     • Lazy load additional languages               │
│     • Bundle with main JS                          │
│                                                     │
│  5. DOM Updates                                     │
│     • Batch updates                                │
│     • Use requestAnimationFrame                    │
│     • Virtual scrolling for long lists             │
└────────────────────────────────────────────────────┘
```

---

## Error Handling

```
┌────────────────────────────────────────────────────┐
│           ERROR HANDLING STRATEGY                   │
│                                                     │
│  Translation Not Found                              │
│  │                                                  │
│  ├─→ Try fallback language (en)                    │
│  ├─→ Return key name                               │
│  └─→ Log warning to console                        │
│                                                     │
│  Font Loading Failed                                │
│  │                                                  │
│  └─→ Use fallback fonts (Tahoma, sans-serif)       │
│                                                     │
│  localStorage Not Available                         │
│  │                                                  │
│  └─→ Use URL parameter only                        │
│                                                     │
│  Invalid Language Code                              │
│  │                                                  │
│  ├─→ Log error                                     │
│  └─→ Use default language (en)                     │
│                                                     │
│  Script Load Failed                                 │
│  │                                                  │
│  └─→ Show content in default language              │
└────────────────────────────────────────────────────┘
```

---

## Security Considerations

```
┌────────────────────────────────────────────────────┐
│           SECURITY MEASURES                         │
│                                                     │
│  XSS Prevention                                     │
│  • Use textContent instead of innerHTML             │
│  • Sanitize user input                             │
│  • Content Security Policy headers                  │
│                                                     │
│  Data Validation                                    │
│  • Validate language codes (only 'en', 'fa')       │
│  • Validate translation keys                       │
│  • Type checking in config                         │
│                                                     │
│  Storage Security                                   │
│  • Only store language preference                  │
│  • No sensitive data in localStorage               │
│  • HTTPS only in production                        │
│                                                     │
│  CDN Security                                       │
│  • Use SRI (Subresource Integrity) hashes         │
│  • Verify CDN SSL certificates                     │
│  • Have fallback for CDN failure                   │
└────────────────────────────────────────────────────┘
```

---

## Testing Architecture

```
┌────────────────────────────────────────────────────┐
│              TESTING LAYERS                         │
│                                                     │
│  Unit Tests (Recommended)                           │
│  ├── i18n.detectLanguage()                         │
│  ├── i18n.switchLanguage()                         │
│  ├── i18n.t()                                      │
│  └── Config validation                             │
│                                                     │
│  Integration Tests                                  │
│  ├── Language switch flow                          │
│  ├── Storage persistence                           │
│  ├── URL parameter handling                        │
│  └── Meta tag updates                              │
│                                                     │
│  Visual Tests                                       │
│  ├── RTL layout correct                            │
│  ├── Font loading                                  │
│  ├── Responsive breakpoints                        │
│  └── Cross-browser rendering                       │
│                                                     │
│  E2E Tests                                          │
│  ├── Full user journey                             │
│  ├── Language persistence                          │
│  ├── Navigation                                    │
│  └── Form submission                               │
└────────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌────────────────────────────────────────────────────┐
│              DEPLOYMENT STRATEGY                    │
│                                                     │
│  Production Build                                   │
│  ├── Minify JavaScript                             │
│  ├── Minify CSS                                    │
│  ├── Optimize images                               │
│  ├── Enable Gzip/Brotli                            │
│  └── Generate source maps                          │
│                                                     │
│  CDN Strategy                                       │
│  ├── Host static files on CDN                      │
│  ├── Cache translations                            │
│  ├── Edge caching for fonts                        │
│  └── Version URLs for cache busting                │
│                                                     │
│  Server Configuration                               │
│  ├── Enable HTTP/2                                 │
│  ├── Set cache headers                             │
│  ├── Compress responses                            │
│  └── Setup redirects                               │
│                                                     │
│  Monitoring                                         │
│  ├── Page load times                               │
│  ├── Language switch tracking                      │
│  ├── Error logging                                 │
│  └── User language distribution                    │
└────────────────────────────────────────────────────┘
```

---

This architecture provides a solid, scalable foundation for your bilingual website that can easily be extended and maintained.
