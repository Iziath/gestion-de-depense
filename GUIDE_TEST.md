# Guide de Test - Application de Gestion de Dépenses

## 📱 Prérequis

1. **Node.js** installé sur votre ordinateur
2. **Expo Go** installé sur votre téléphone :
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🚀 Étapes pour lancer l'application

### 1. Installer les dépendances

Ouvrez un terminal dans le dossier du projet et exécutez :

```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

Ou directement :

```bash
npx expo start
```

### 3. Tester sur votre téléphone

Après avoir lancé `npm run dev`, vous verrez un QR code dans le terminal.

**Option A : Scanner avec Expo Go**
- Ouvrez l'application **Expo Go** sur votre téléphone
- Scannez le QR code affiché dans le terminal
- L'application se chargera sur votre téléphone

**Option B : Utiliser les raccourcis clavier**
- Appuyez sur `a` pour ouvrir sur Android
- Appuyez sur `i` pour ouvrir sur iOS (nécessite un Mac avec Xcode)
- Appuyez sur `w` pour ouvrir dans le navigateur web

## ✅ Checklist de Test

### 📊 Page Dashboard (Accueil)
- [ ] Vérifier que le header avec le gradient bleu s'affiche correctement
- [ ] Vérifier que le total des dépenses s'affiche (0€ si aucune dépense)
- [ ] Vérifier que les cartes de statistiques s'affichent (Dépenses, Moyenne)
- [ ] Vérifier que le graphique circulaire s'affiche (vide si aucune dépense)
- [ ] Vérifier que la section "Dépenses récentes" s'affiche
- [ ] Vérifier que le texte "Aucune dépense enregistrée" apparaît si aucune dépense

### ➕ Page Ajouter
- [ ] Vérifier que le formulaire s'affiche correctement
- [ ] Tester l'ajout d'une dépense avec :
  - Montant (ex: 25.50)
  - Description (ex: "Courses")
  - Date (format YYYY-MM-DD)
  - Catégorie (tester plusieurs catégories)
- [ ] Vérifier que les icônes de catégories s'affichent
- [ ] Vérifier que la sélection de catégorie fonctionne
- [ ] Vérifier que le bouton "Ajouter la dépense" fonctionne
- [ ] Vérifier qu'un message de succès apparaît après l'ajout
- [ ] Vérifier que le formulaire se réinitialise après l'ajout

### 📋 Page Historique
- [ ] Vérifier que la liste des dépenses s'affiche
- [ ] Vérifier que les filtres par catégorie fonctionnent
- [ ] Tester le filtre "Toutes" pour voir toutes les dépenses
- [ ] Tester chaque filtre de catégorie
- [ ] Vérifier que le total filtré s'affiche dans le header
- [ ] Tester la suppression d'une dépense (appuyer sur une carte)
- [ ] Vérifier que la confirmation de suppression apparaît
- [ ] Vérifier que la dépense disparaît après suppression

### 👤 Page Profil
- [ ] Vérifier que les statistiques s'affichent :
  - Total des dépenses
  - Nombre de dépenses
  - Moyenne par dépense
  - Première dépense (si applicable)
- [ ] Tester le bouton "Exporter les données" (affiche un message)
- [ ] Tester le bouton "Aide" (affiche les instructions)
- [ ] Tester le bouton "Supprimer toutes les données"
- [ ] Vérifier que la confirmation apparaît
- [ ] Vérifier que toutes les données sont supprimées après confirmation

### 🎨 Tests de Design Responsive
- [ ] Vérifier que l'application s'affiche correctement sur petit écran
- [ ] Vérifier que l'application s'affiche correctement sur grand écran
- [ ] Vérifier que les safe areas fonctionnent (pas de contenu caché par l'encoche)
- [ ] Vérifier que la barre de navigation en bas est accessible
- [ ] Vérifier que tous les textes sont lisibles
- [ ] Vérifier que les boutons sont facilement cliquables

### 🔄 Tests de Navigation
- [ ] Vérifier que la navigation entre les onglets fonctionne
- [ ] Vérifier que les icônes de navigation s'affichent
- [ ] Vérifier que l'onglet actif est mis en évidence

### 💾 Tests de Persistance
- [ ] Ajouter plusieurs dépenses
- [ ] Fermer complètement l'application
- [ ] Rouvrir l'application
- [ ] Vérifier que toutes les dépenses sont toujours présentes

## 🐛 Problèmes courants et solutions

### Le QR code ne s'affiche pas
- Vérifiez que vous êtes dans le bon dossier
- Vérifiez que les dépendances sont installées (`npm install`)
- Essayez de redémarrer le serveur (`Ctrl+C` puis `npm run dev`)

### L'application ne se charge pas sur le téléphone
- Vérifiez que votre téléphone et votre ordinateur sont sur le même réseau Wi-Fi
- Vérifiez que le pare-feu n'bloque pas la connexion
- Essayez de redémarrer Expo Go

### Les icônes ne s'affichent pas
- Vérifiez que `lucide-react-native` est installé
- Redémarrez l'application

### Les données ne se sauvegardent pas
- Vérifiez que `@react-native-async-storage/async-storage` est installé
- Redémarrez l'application

## 📝 Notes de test

Après chaque test, notez :
- ✅ Fonctionne correctement
- ⚠️ Problème mineur
- ❌ Problème majeur

## 🎯 Scénarios de test recommandés

### Scénario 1 : Nouvel utilisateur
1. Ouvrir l'application
2. Vérifier que le dashboard affiche 0€
3. Aller sur "Ajouter"
4. Ajouter 3-4 dépenses de différentes catégories
5. Retourner au dashboard et vérifier les statistiques
6. Aller sur "Historique" et vérifier toutes les dépenses

### Scénario 2 : Utilisateur existant
1. Ouvrir l'application avec des données existantes
2. Vérifier que toutes les données sont présentes
3. Ajouter une nouvelle dépense
4. Vérifier qu'elle apparaît dans l'historique
5. Supprimer une dépense
6. Vérifier qu'elle disparaît

### Scénario 3 : Filtrage
1. Ajouter des dépenses de différentes catégories
2. Aller sur "Historique"
3. Tester chaque filtre de catégorie
4. Vérifier que seules les dépenses de la catégorie sélectionnée s'affichent

### Scénario 4 : Suppression complète
1. Ajouter plusieurs dépenses
2. Aller sur "Profil"
3. Cliquer sur "Supprimer toutes les données"
4. Confirmer la suppression
5. Vérifier que toutes les données ont disparu
6. Vérifier que le dashboard affiche 0€

