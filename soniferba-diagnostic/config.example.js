// Configuration Template for Soniferba Diagnostic
// Copy this file to config.js and fill in your API credentials

const CONFIG = {
    // Kwixeo Configuration
    kwixeo: {
        apiKey: 'YOUR_KWIXEO_API_KEY',
        apiSecret: 'YOUR_KWIXEO_API_SECRET',
        enabled: false // Set to true when configured
    },

    // SumUp Configuration
    sumup: {
        affiliateKey: 'YOUR_SUMUP_AFFILIATE_KEY',
        appId: 'YOUR_SUMUP_APP_ID',
        enabled: false // Set to true when configured
    },

    // Application Settings
    app: {
        companyName: 'Soniferba',
        diagnosticFee: 80.00,
        currency: 'EUR',
        taxRate: 20,
        autoSave: true,
        autoSaveInterval: 30000 // 30 seconds
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
