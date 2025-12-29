// Firebase Configuration
// IMPORTANT: Remplacez ces valeurs par vos propres clés Firebase
// Suivez le guide FIREBASE_SETUP.md pour obtenir vos clés

const firebaseConfig = {
    apiKey: "VOTRE_API_KEY_ICI",
    authDomain: "votre-projet.firebaseapp.com",
    projectId: "votre-projet-id",
    storageBucket: "votre-projet.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890"
};

// Ne modifiez pas le code ci-dessous
let firebaseApp = null;
let storage = null;

// Initialiser Firebase si configuré
try {
    if (firebaseConfig.apiKey !== "VOTRE_API_KEY_ICI" && typeof firebase !== 'undefined') {
        firebaseApp = firebase.initializeApp(firebaseConfig);
        storage = firebase.storage();
        console.log('✅ Firebase initialisé avec succès');
    } else {
        console.log('ℹ️ Firebase non configuré - utilisation du stockage local');
    }
} catch (error) {
    console.error('❌ Erreur lors de l\'initialisation de Firebase:', error);
    console.log('ℹ️ Fallback vers le stockage local');
}

// Export pour utilisation dans app.js
window.firebaseStorage = storage;
window.isFirebaseConfigured = storage !== null;
