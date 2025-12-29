// SumUp Integration Module
// Documentation: https://developer.sumup.com/

class SumUpClient {
    constructor(affiliateKey, appId) {
        this.affiliateKey = affiliateKey;
        this.appId = appId;
        this.baseUrl = 'https://api.sumup.com/v0.1';
    }

    // Initiate Payment
    async initiatePayment(amount, currency = 'EUR', description = '') {
        try {
            const paymentData = {
                amount: parseFloat(amount).toFixed(2),
                currency: currency,
                description: description,
                affiliate_key: this.affiliateKey
            };

            // For mobile integration, use SumUp SDK
            if (this.isMobileDevice()) {
                return this.launchMobileSDK(paymentData);
            } else {
                // For web, redirect to SumUp checkout
                return this.launchWebCheckout(paymentData);
            }
        } catch (error) {
            console.error('SumUp Payment Error:', error);
            throw error;
        }
    }

    // Check if running on mobile device
    isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    // Launch Mobile SDK (requires SumUp app installed)
    async launchMobileSDK(paymentData) {
        // This would use the SumUp mobile SDK
        // For iOS: sumupSDK://pay
        // For Android: Intent-based launch

        const sumupUrl = `sumupSDK://pay?amount=${paymentData.amount}&currency=${paymentData.currency}&title=${encodeURIComponent(paymentData.description)}`;

        console.log('[SumUp] Launching mobile SDK:', sumupUrl);

        // Try to open SumUp app
        window.location.href = sumupUrl;

        // Fallback: show instructions if app not installed
        setTimeout(() => {
            if (document.hasFocus()) {
                this.showInstallInstructions();
            }
        }, 2000);

        return {
            success: true,
            method: 'mobile_sdk',
            data: paymentData
        };
    }

    // Launch Web Checkout
    async launchWebCheckout(paymentData) {
        // Create checkout session
        const response = await this.mockApiCall('/checkouts', 'POST', paymentData);

        if (response.success) {
            // Redirect to SumUp checkout page
            window.open(response.checkoutUrl, '_blank');
        }

        return response;
    }

    // Show installation instructions
    showInstallInstructions() {
        const message = `
            Pour utiliser le paiement mobile SumUp:
            
            1. Téléchargez l'application SumUp depuis votre store
            2. Connectez-vous avec vos identifiants marchands
            3. Réessayez le paiement
            
            Ou utilisez un lecteur de carte SumUp connecté.
        `;

        alert(message);
    }

    // Verify Payment Status
    async verifyPayment(transactionId) {
        try {
            const response = await this.mockApiCall(`/transactions/${transactionId}`, 'GET');
            return response;
        } catch (error) {
            console.error('SumUp Verification Error:', error);
            throw error;
        }
    }

    // Mock API call (replace with actual implementation)
    async mockApiCall(endpoint, method, data = null) {
        console.log(`[MOCK] SumUp API Call: ${method} ${endpoint}`, data);

        return new Promise((resolve) => {
            setTimeout(() => {
                if (method === 'POST' && endpoint === '/checkouts') {
                    resolve({
                        success: true,
                        checkoutId: 'CHK-' + Date.now(),
                        checkoutUrl: 'https://checkout.sumup.com/mock-checkout',
                        data: data
                    });
                } else if (method === 'GET') {
                    resolve({
                        success: true,
                        status: 'PAID',
                        transactionId: endpoint.split('/').pop()
                    });
                }
            }, 1000);
        });
    }
}

// Export for use in main app
window.SumUpClient = SumUpClient;
