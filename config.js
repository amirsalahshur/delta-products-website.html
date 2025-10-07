/**
 * Bilingual Website Configuration
 * Customize these settings for your needs
 */

const BilingualConfig = {
    // ========================================
    // LANGUAGE SETTINGS
    // ========================================

    // Default language when user visits for the first time
    defaultLanguage: 'en', // Options: 'en' or 'fa'

    // Available languages
    supportedLanguages: ['en', 'fa'],

    // Show/hide language switcher
    showLanguageSwitcher: true,

    // Language switcher position
    languageSwitcherPosition: {
        desktop: { top: '20px', right: '20px' }, // For LTR (English)
        mobile: { top: '10px', right: '10px' }
    },

    // Auto-detect user's browser language
    autoDetectLanguage: true,

    // Save language preference to localStorage
    persistLanguage: true,

    // Update URL with language parameter
    updateURLWithLang: true,

    // Reload page when switching language (false = smooth transition)
    reloadOnSwitch: false,

    // ========================================
    // FONT SETTINGS
    // ========================================

    fonts: {
        // Persian font options
        // You can change to: 'IRANSans', 'Samim', 'Shabnam', 'Yekan'
        persian: {
            name: 'Vazirmatn',
            fallbacks: ['Tahoma', 'Iranian Sans', 'sans-serif'],
            cdnURL: 'https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css'
        },

        // English font options
        english: {
            name: 'Segoe UI',
            fallbacks: ['Tahoma', 'Geneva', 'Verdana', 'sans-serif']
        }
    },

    // ========================================
    // SEO SETTINGS
    // ========================================

    seo: {
        // Enable automatic meta tag updates
        autoUpdateMetaTags: true,

        // Enable hreflang tags
        useHreflang: true,

        // Enable Open Graph tags
        useOpenGraph: true,

        // Your website URL (update this!)
        siteURL: 'https://www.deltaww.ir',

        // Default social media image
        defaultOGImage: 'https://www.deltaww.ir/og-image.jpg',

        // Company name
        companyName: {
            en: 'Kamyab Maram Group',
            fa: 'گروه کامیاب مرام'
        }
    },

    // ========================================
    // UI/UX SETTINGS
    // ========================================

    ui: {
        // Animation duration (milliseconds)
        transitionDuration: 300,

        // Show loading indicator during language switch
        showLoadingIndicator: false,

        // Smooth scroll to anchors
        smoothScroll: true,

        // Highlight active language button
        highlightActiveLanguage: true,

        // Language button style
        languageButtons: {
            style: 'rounded', // Options: 'rounded', 'square', 'pill'
            showFlags: false   // Show flag icons (requires flag images)
        }
    },

    // ========================================
    // RTL/LTR SETTINGS
    // ========================================

    rtl: {
        // Automatically flip layout for RTL languages
        autoFlipLayout: true,

        // Elements that should NOT flip in RTL
        // (like logos, product codes, phone numbers)
        noFlipSelectors: [
            '.logo',
            '.phone-number',
            '.product-code',
            '.model-number',
            '.email',
            '.price',
            'code',
            'pre'
        ],

        // Mirror icons in RTL (arrows, chevrons, etc.)
        mirrorIcons: true,

        // Selectors for icons to mirror
        iconSelectors: [
            '.arrow-icon',
            '.chevron-icon',
            '.next-icon',
            '.prev-icon'
        ]
    },

    // ========================================
    // CONTENT SETTINGS
    // ========================================

    content: {
        // Show original text if translation is missing
        showFallbackContent: true,

        // Fallback language
        fallbackLanguage: 'en',

        // Cache translations in sessionStorage
        cacheTranslations: true,

        // Lazy load translations for better performance
        lazyLoadTranslations: false
    },

    // ========================================
    // ANALYTICS SETTINGS
    // ========================================

    analytics: {
        // Track language switches
        trackLanguageSwitch: true,

        // Google Analytics tracking ID (update this!)
        gaTrackingID: 'UA-XXXXXXXXX-X',

        // Event name for language switch
        languageSwitchEvent: 'language_change',

        // Track which detection method was used
        trackDetectionMethod: true
    },

    // ========================================
    // ACCESSIBILITY SETTINGS
    // ========================================

    accessibility: {
        // Add ARIA labels automatically
        autoAddAriaLabels: true,

        // Announce language changes to screen readers
        announceLanguageChange: true,

        // High contrast mode support
        highContrastMode: true,

        // Reduced motion support
        respectReducedMotion: true,

        // Keyboard navigation for language switcher
        keyboardNavigation: true
    },

    // ========================================
    // ADVANCED SETTINGS
    // ========================================

    advanced: {
        // Debug mode (shows console logs)
        debug: false,

        // Custom language detection function
        customDetection: null,

        // Custom translation loading function
        customTranslationLoader: null,

        // Callback after language switch
        onLanguageChange: null,

        // Callback before language switch
        beforeLanguageChange: null
    }
};

// ========================================
// PERSIAN FONT ALTERNATIVES
// ========================================

const PersianFonts = {
    vazirmatn: {
        name: 'Vazirmatn',
        url: 'https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css',
        description: 'Modern, professional, highly readable'
    },
    iransans: {
        name: 'IRANSans',
        url: 'https://cdn.jsdelivr.net/gh/rastikerdar/iran-sans@v5.0.0/dist/font-face.css',
        description: 'Clean and elegant, good for professional sites'
    },
    samim: {
        name: 'Samim',
        url: 'https://cdn.jsdelivr.net/gh/rastikerdar/samim-font@v5.0.0/dist/font-face.css',
        description: 'Balanced and versatile'
    },
    shabnam: {
        name: 'Shabnam',
        url: 'https://cdn.jsdelivr.net/gh/rastikerdar/shabnam-font@v5.0.0/dist/font-face.css',
        description: 'Elegant curves, great for creative sites'
    },
    yekan: {
        name: 'Yekan',
        url: 'https://cdn.jsdelivr.net/gh/rastikerdar/yekan@v2.0.0/dist/font-face.css',
        description: 'Corporate and serious look'
    }
};

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Apply custom configuration
 */
function applyConfig(customConfig) {
    Object.assign(BilingualConfig, customConfig);
}

/**
 * Get configuration value
 */
function getConfig(path) {
    return path.split('.').reduce((obj, key) => obj?.[key], BilingualConfig);
}

/**
 * Switch Persian font
 */
function switchPersianFont(fontName) {
    const font = PersianFonts[fontName];
    if (!font) {
        console.error(`Font ${fontName} not found. Available fonts:`, Object.keys(PersianFonts));
        return;
    }

    // Remove old font link
    const oldLink = document.querySelector('link[data-persian-font]');
    if (oldLink) oldLink.remove();

    // Add new font link
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = font.url;
    link.setAttribute('data-persian-font', fontName);
    document.head.appendChild(link);

    // Update font family in CSS
    document.documentElement.style.setProperty('--persian-font', font.name);

    console.log(`Persian font changed to: ${font.name}`);
}

// ========================================
// EXPORT
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BilingualConfig,
        PersianFonts,
        applyConfig,
        getConfig,
        switchPersianFont
    };
}

// ========================================
// USAGE EXAMPLES
// ========================================

/*

// Example 1: Change default language to Persian
BilingualConfig.defaultLanguage = 'fa';

// Example 2: Disable auto-detection
BilingualConfig.autoDetectLanguage = false;

// Example 3: Switch Persian font
switchPersianFont('iransans');

// Example 4: Customize language switcher position
BilingualConfig.languageSwitcherPosition.desktop = { top: '10px', left: '10px' };

// Example 5: Add callback on language change
BilingualConfig.advanced.onLanguageChange = (newLang) => {
    console.log('Language changed to:', newLang);
    // Your custom code here
};

// Example 6: Enable debug mode
BilingualConfig.advanced.debug = true;

// Example 7: Disable URL updates
BilingualConfig.updateURLWithLang = false;

// Example 8: Custom configuration
applyConfig({
    defaultLanguage: 'fa',
    ui: {
        transitionDuration: 500,
        showLoadingIndicator: true
    }
});

*/
