# 🏰 Les Mystères de Marrakech

Une invitation interactive façon escape game créée par Safia.

## 🚀 Déploiement sur Netlify

### Option 1 : Déploiement via GitHub (Recommandé)

1. **Crée un compte GitHub** si tu n'en as pas : https://github.com
2. **Crée un nouveau repository** : clique sur "New repository"
3. **Upload les fichiers** du projet
4. **Va sur Netlify** : https://app.netlify.com
5. Clique sur **"Add new site"** → **"Import an existing project"**
6. Connecte ton compte **GitHub**
7. Sélectionne ton repository
8. Netlify détectera automatiquement les paramètres (grâce au fichier netlify.toml)
9. Clique sur **"Deploy site"**

### Option 2 : Déploiement manuel (Drag & Drop)

1. **Installe les dépendances** : `npm install`
2. **Build le projet** : `npm run build`
3. Va sur https://app.netlify.com
4. **Drag & drop** le dossier `dist` sur la page Netlify

## 📁 Structure du projet

```
marrakech-mystery/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # Application principale
│   └── main.jsx         # Point d'entrée
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml         # Config Netlify
└── README.md
```

## 🎮 Les 5 Énigmes

1. **Les Portes du Riad** - Jeu de mémoire (style Simon) - Réussir 4 niveaux
2. **Le Cryptogramme du Souk** - Déchiffrage César (-7) : GLSSPNL → **ZELLIGE**
3. **Les Phases de la Lune** - Séquence logique → **☽☽** (2 lunes)
4. **Le Marchand d'Épices** - Équations visuelles → **12** (Safran=7, Cumin=3, Menthe=2)
5. **La Révélation Finale** - Énigme poétique → **MARIAGE**

## 💕 Créé avec amour pour célébrer le mariage de Safia !
