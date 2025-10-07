/**
 * Internationalization (i18n) Manager
 * Handles language switching, storage, detection, and dynamic content loading
 */

class I18nManager {
    constructor() {
        this.currentLang = this.detectLanguage();
        this.translations = translations;
        this.observers = [];
    }

    /**
     * Detect user's preferred language
     * Priority: 1. localStorage 2. URL parameter 3. Browser language 4. Default (en)
     */
    detectLanguage() {
        // Check localStorage
        const storedLang = localStorage.getItem('preferred-language');
        if (storedLang && (storedLang === 'en' || storedLang === 'fa')) {
            return storedLang;
        }

        // Check URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        if (langParam && (langParam === 'en' || langParam === 'fa')) {
            return langParam;
        }

        // Check browser language
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith('fa') || browserLang.startsWith('per')) {
            return 'fa';
        }

        // Default to English
        return 'en';
    }

    /**
     * Switch language and update entire page
     */
    switchLanguage(lang, reload = false) {
        if (lang !== 'en' && lang !== 'fa') {
            console.error('Invalid language. Only "en" and "fa" are supported.');
            return;
        }

        this.currentLang = lang;

        // Save to localStorage
        localStorage.setItem('preferred-language', lang);

        // Update URL without reload
        const url = new URL(window.location);
        url.searchParams.set('lang', lang);
        window.history.pushState({}, '', url);

        // Update HTML attributes
        this.updateHTMLAttributes(lang);

        // Update page content
        this.updatePageContent(lang);

        // Notify observers
        this.notifyObservers(lang);

        // Reload page if requested (for full page refresh)
        if (reload) {
            window.location.reload();
        }
    }

    /**
     * Update HTML tag attributes for language and direction
     */
    updateHTMLAttributes(lang) {
        const html = document.documentElement;
        const body = document.body;

        // Set language
        html.setAttribute('lang', lang);

        // Set direction
        const dir = lang === 'fa' ? 'rtl' : 'ltr';
        html.setAttribute('dir', dir);
        body.setAttribute('dir', dir);

        // Add language class for CSS targeting
        body.classList.remove('lang-en', 'lang-fa');
        body.classList.add(`lang-${lang}`);
    }

    /**
     * Update all page content with translations
     */
    updatePageContent(lang) {
        const t = this.translations[lang];

        // Update document title
        document.title = t.title + ' - ' + t.subtitle;

        // Update elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getNestedTranslation(t, key);

            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update elements with data-i18n-html attribute (allows HTML content)
        document.querySelectorAll('[data-i18n-html]').forEach(element => {
            const key = element.getAttribute('data-i18n-html');
            const translation = this.getNestedTranslation(t, key);

            if (translation) {
                element.innerHTML = translation;
            }
        });

        // Update meta tags
        this.updateMetaTags(lang);
    }

    /**
     * Get nested translation value using dot notation
     * Example: "nav.about" returns translations[lang].nav.about
     */
    getNestedTranslation(obj, path) {
        return path.split('.').reduce((prev, curr) => {
            return prev ? prev[curr] : null;
        }, obj);
    }

    /**
     * Update meta tags for SEO
     */
    updateMetaTags(lang) {
        const t = this.translations[lang];

        // Update description
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = t.subtitle;

        // Update Open Graph tags
        this.updateOpenGraphTags(lang, t);

        // Update hreflang tags
        this.updateHreflangTags();
    }

    /**
     * Update Open Graph tags for social media
     */
    updateOpenGraphTags(lang, t) {
        const ogTags = {
            'og:title': t.title,
            'og:description': t.subtitle,
            'og:locale': lang === 'fa' ? 'fa_IR' : 'en_US',
            'og:type': 'website',
            'og:site_name': t.title
        };

        Object.entries(ogTags).forEach(([property, content]) => {
            let tag = document.querySelector(`meta[property="${property}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                tag.setAttribute('property', property);
                document.head.appendChild(tag);
            }
            tag.content = content;
        });
    }

    /**
     * Update hreflang tags for multilingual SEO
     */
    updateHreflangTags() {
        // Remove existing hreflang tags
        document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(tag => tag.remove());

        // Get current URL without lang parameter
        const baseUrl = window.location.origin + window.location.pathname;

        // Add hreflang tags for each language
        const languages = [
            { code: 'en', url: `${baseUrl}?lang=en` },
            { code: 'fa', url: `${baseUrl}?lang=fa` },
            { code: 'x-default', url: `${baseUrl}?lang=en` } // Default language
        ];

        languages.forEach(({ code, url }) => {
            const link = document.createElement('link');
            link.rel = 'alternate';
            link.hreflang = code;
            link.href = url;
            document.head.appendChild(link);
        });
    }

    /**
     * Get current language
     */
    getCurrentLanguage() {
        return this.currentLang;
    }

    /**
     * Get translation object for current language
     */
    getCurrentTranslations() {
        return this.translations[this.currentLang];
    }

    /**
     * Get specific translation for current language
     */
    t(key) {
        return this.getNestedTranslation(this.getCurrentTranslations(), key);
    }

    /**
     * Register observer for language changes
     */
    onChange(callback) {
        this.observers.push(callback);
    }

    /**
     * Notify all observers of language change
     */
    notifyObservers(lang) {
        this.observers.forEach(callback => callback(lang));
    }

    /**
     * Initialize the i18n system
     */
    init() {
        // Set initial language
        this.updateHTMLAttributes(this.currentLang);

        // Update content on DOMContentLoaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.updatePageContent(this.currentLang);
            });
        } else {
            this.updatePageContent(this.currentLang);
        }

        // Setup language switcher buttons
        this.setupLanguageSwitcher();

        console.log(`i18n initialized with language: ${this.currentLang}`);
    }

    /**
     * Setup language switcher event listeners
     */
    setupLanguageSwitcher() {
        document.addEventListener('click', (e) => {
            const langButton = e.target.closest('[data-lang-switch]');
            if (langButton) {
                const targetLang = langButton.getAttribute('data-lang-switch');
                this.switchLanguage(targetLang);
            }
        });
    }

    /**
     * Get opposite language (for toggle functionality)
     */
    getOppositeLang() {
        return this.currentLang === 'en' ? 'fa' : 'en';
    }
}

// Create global instance
const i18n = new I18nManager();

// Auto-initialize
if (typeof window !== 'undefined') {
    i18n.init();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = i18n;
}
