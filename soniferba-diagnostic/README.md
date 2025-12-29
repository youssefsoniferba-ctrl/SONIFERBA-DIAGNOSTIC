# Soniferba Diagnostic

Application web responsive pour techniciens permettant de digitaliser le processus de diagnostic des automatismes (portails, barrières, etc.) avec intégration de facturation et paiement mobile.

## 🚀 Fonctionnalités

- ✅ Formulaire de diagnostic complet basé sur les standards Soniferba
- ✅ Système de checkboxes pour évaluer l'état (BON/MOYEN/H.S)
- ✅ Sauvegarde automatique dans le navigateur (localStorage)
- ✅ Bouton de réinitialisation
- ✅ Design moderne et responsive (mobile/tablette)
- ✅ Génération de devis PDF
- ✅ Intégration Kwixeo pour la facturation
- ✅ Intégration SumUp pour le paiement mobile
- ✅ Progressive Web App (PWA) - installable sur mobile

## 📱 Installation

### Option 1: Utilisation directe
1. Ouvrez `index.html` dans votre navigateur
2. L'application fonctionne immédiatement

### Option 2: Serveur local (recommandé)
```bash
# Installer un serveur HTTP simple
npm install -g serve

# Lancer le serveur
serve soniferba-diagnostic

# Ou avec Python
python3 -m http.server 8000
```

### Option 3: Installation sur mobile/tablette
1. Ouvrez l'application dans Safari (iOS) ou Chrome (Android)
2. iOS: Appuyez sur le bouton "Partager" puis "Sur l'écran d'accueil"
3. Android: Menu → "Installer l'application"

## ⚙️ Configuration des Intégrations

### Kwixeo (Facturation)

1. Créez un compte sur [Kwixeo](https://www.kwixeo.com)
2. Récupérez vos clés API depuis votre tableau de bord
3. Copiez `config.example.js` vers `config.js`
4. Remplissez vos identifiants:
```javascript
kwixeo: {
    apiKey: 'votre_cle_api',
    apiSecret: 'votre_secret',
    enabled: true
}
```

### SumUp (Paiement Mobile)

1. Créez un compte marchand sur [SumUp](https://www.sumup.com)
2. Téléchargez l'application SumUp sur votre mobile
3. Récupérez votre clé d'affiliation depuis le dashboard
4. Configurez dans `config.js`:
```javascript
sumup: {
    affiliateKey: 'votre_cle_affiliation',
    appId: 'votre_app_id',
    enabled: true
}
```

## 📖 Utilisation

### 1. Remplir le diagnostic
- Entrez les informations du site
- Sélectionnez le type de fermeture et manœuvre
- Cochez l'état de chaque élément (BON/MOYEN/H.S)
- Ajoutez des commentaires si nécessaire

### 2. Générer un devis
- Cliquez sur "Générer Devis"
- Un PDF sera créé avec les informations du diagnostic
- Si Kwixeo est configuré, une facture sera automatiquement créée

### 3. Encaisser le paiement
- Cliquez sur "Payer avec SumUp"
- L'application SumUp se lancera automatiquement
- Suivez les instructions pour accepter le paiement

### 4. Réinitialiser
- Cliquez sur "Réinitialiser" pour vider le formulaire
- Les données sauvegardées seront effacées

## 🛠️ Structure du Projet

```
soniferba-diagnostic/
├── index.html              # Page principale
├── styles.css              # Styles et design
├── app.js                  # Logique principale
├── manifest.json           # Configuration PWA
├── config.example.js       # Template de configuration
├── integrations/
│   ├── kwixeo.js          # Module Kwixeo
│   └── sumup.js           # Module SumUp
└── README.md              # Documentation
```

## 🎨 Personnalisation

### Modifier les couleurs
Éditez les variables CSS dans `styles.css`:
```css
:root {
    --primary: #1e40af;
    --secondary: #0891b2;
    --success: #059669;
}
```

### Ajouter des éléments au diagnostic
1. Ouvrez `index.html`
2. Ajoutez une nouvelle ligne dans la section appropriée
3. Suivez le modèle existant pour les checkboxes

## 📱 Compatibilité

- ✅ Chrome/Edge (Desktop & Mobile)
- ✅ Safari (iOS & macOS)
- ✅ Firefox
- ✅ Samsung Internet
- ✅ Tablettes (iPad, Android)

## 🔒 Sécurité

- Les données sont sauvegardées localement (localStorage)
- Aucune donnée n'est envoyée à des serveurs tiers sans configuration
- Les clés API doivent être gardées confidentielles
- Pour la production, utilisez HTTPS

## 📝 Support

Pour toute question ou problème:
- Email: support@soniferba.com
- Documentation Kwixeo: https://www.kwixeo.com/api-docs
- Documentation SumUp: https://developer.sumup.com/

## 📄 Licence

© 2025 Soniferba - Tous droits réservés

---

**Version:** 1.0.0  
**Dernière mise à jour:** 29 Décembre 2025
