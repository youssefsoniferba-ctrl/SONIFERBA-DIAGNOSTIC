# Guide de Configuration Firebase pour Soniferba Diagnostic

## 📋 Étape 1 : Créer un Projet Firebase

1. **Aller sur Firebase Console** : [https://console.firebase.google.com/](https://console.firebase.google.com/)

2. **Créer un nouveau projet** :
   - Cliquez sur "Ajouter un projet"
   - Nom du projet : `soniferba-diagnostic` (ou votre choix)
   - Acceptez les conditions
   - Désactivez Google Analytics (optionnel pour ce projet)
   - Cliquez sur "Créer le projet"

## 📦 Étape 2 : Activer Firebase Storage

1. Dans votre projet Firebase, allez dans **"Storage"** dans le menu de gauche
2. Cliquez sur **"Commencer"**
3. Choisissez **"Mode test"** pour commencer (vous pourrez sécuriser plus tard)
4. Sélectionnez votre région (Europe pour la France : `europe-west1`)
5. Cliquez sur **"Terminé"**

## 🔑 Étape 3 : Obtenir les Clés de Configuration

1. Cliquez sur l'icône **⚙️ Paramètres** → **Paramètres du projet**
2. Faites défiler jusqu'à **"Vos applications"**
3. Cliquez sur l'icône **Web** `</>`
4. Nom de l'application : `Soniferba Diagnostic Web`
5. **NE PAS** cocher "Configurer Firebase Hosting"
6. Cliquez sur **"Enregistrer l'application"**

Vous verrez un code comme celui-ci :

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "soniferba-diagnostic.firebaseapp.com",
  projectId: "soniferba-diagnostic",
  storageBucket: "soniferba-diagnostic.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## 📝 Étape 4 : Configurer l'Application

1. **Ouvrez le fichier** `firebase-config.js` dans votre projet
2. **Remplacez** les valeurs par défaut par vos propres clés :

```javascript
// firebase-config.js
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",              // ← Collez votre clé ici
  authDomain: "VOTRE_AUTH_DOMAIN",      // ← Collez votre domaine ici
  projectId: "VOTRE_PROJECT_ID",        // ← Collez votre ID projet ici
  storageBucket: "VOTRE_STORAGE_BUCKET",// ← Collez votre bucket ici
  messagingSenderId: "VOTRE_SENDER_ID", // ← Collez votre sender ID ici
  appId: "VOTRE_APP_ID"                 // ← Collez votre app ID ici
};
```

3. **Sauvegardez** le fichier

## 🔒 Étape 5 : Configurer les Règles de Sécurité (Important !)

1. Dans Firebase Console, allez dans **Storage** → **Règles**
2. Remplacez les règles par défaut par :

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /diagnostics/{allPaths=**} {
      // Permet la lecture et l'écriture pour tous (mode test)
      // TODO: Ajouter l'authentification en production
      allow read, write: if true;
    }
  }
}
```

3. Cliquez sur **"Publier"**

> **⚠️ IMPORTANT** : Ces règles permettent à tout le monde d'uploader et lire des photos. C'est OK pour tester, mais pour la production, vous devrez ajouter l'authentification Firebase.

## ✅ Étape 6 : Tester l'Application

1. Ouvrez `index.html` dans votre navigateur
2. Prenez une photo ou uploadez une image
3. Vérifiez dans Firebase Console → Storage que la photo apparaît dans le dossier `diagnostics/`

## 🎉 C'est Terminé !

Votre application est maintenant connectée à Firebase Storage. Les photos sont automatiquement uploadées dans le cloud !

## 📊 Vérifier l'Utilisation

- **Stockage utilisé** : Firebase Console → Storage → Utilisation
- **Quota gratuit** : 5 GB de stockage, 1 GB/jour de téléchargement
- **Coût au-delà** : ~0,026 €/GB/mois

## 🆘 Problèmes Courants

### "Firebase is not defined"
→ Vérifiez que les scripts Firebase sont bien chargés dans `index.html`

### "Permission denied"
→ Vérifiez les règles de sécurité dans Firebase Console → Storage → Règles

### Les photos ne s'affichent pas
→ Ouvrez la console du navigateur (F12) pour voir les erreurs

## 📞 Support

Si vous avez des questions, consultez :
- [Documentation Firebase Storage](https://firebase.google.com/docs/storage)
- [Guide de sécurité](https://firebase.google.com/docs/storage/security)
