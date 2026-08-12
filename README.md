# StudyLife - Système de Gestion de la Vie Étudiante

## Description

StudyLife est une application web complète conçue pour aider les étudiants à gérer tous les aspects de leur vie universitaire. Cette application centralise les informations importantes concernant les études et facilite l'organisation et la communication.

## Fonctionnalités

### 📚 Gestion des Cours
- Consultation de l'emploi du temps
- Inscription aux cours
- Accès aux ressources pédagogiques (documents, vidéos, liens)
- Informations sur les enseignants
- Rappels pour les examens et dates limites

### 📊 Suivi des Notes et Résultats
- Saisie et suivi des notes par matière
- Calcul automatique de la moyenne générale
- Graphiques de visualisation de l'évolution des notes
- Historique complet des évaluations
- Classification par type d'évaluation (examen, TP, devoir)

### 📝 Gestion des Devoirs et Examens
- Ajout de devoirs avec dates limites
- Système de priorités (haute, moyenne, basse)
- Rappels automatiques
- Suivi de l'avancement des tâches
- Filtrage par statut (en cours, terminés, en retard)

### 📞 Annuaire
- Contacts des enseignants, assistants et étudiants
- Recherche rapide par nom ou matière
- Informations de contact (email, téléphone)
- Organisation par catégories (enseignants, étudiants, personnel)

### 👥 Gestion des Projets de Groupe
- Création et gestion de projets collaboratifs
- Attribution de tâches aux membres
- Suivi de l'avancement avec barres de progression
- Système de chat intégré (en développement)
- Partage de fichiers

### 💬 Forum de Discussion et d'Entraide
- Espace de questions-réponses entre étudiants
- Catégories thématiques
- Aide aux devoirs et projets
- Discussions académiques

### 📅 Gestion des Absences et Retards
- Suivi de l'assiduité
- Calendrier visuel des présences
- Statistiques de fréquentation
- Alertes pour taux d'absence élevé

### 🔔 Notifications et Rappels
- Notifications push pour les examens
- Rappels pour les devoirs non rendus
- Alertes pour les événements importants
- Système de badges de notification

## Technologies Utilisées

### Frontend
- **HTML5** : Structure sémantique de l'application
- **CSS3** : Styles modernes avec animations et responsive design
- **JavaScript (ES6+)** : Logique interactive et gestion des données
- **Font Awesome** : Icônes vectorielles

### Fonctionnalités Techniques
- **Design Responsive** : Compatible mobile, tablette et desktop
- **Interface Moderne** : Design Material Design inspiré
- **Animations CSS** : Transitions fluides et feedback visuel
- **Stockage Local** : Données persistantes côté client
- **Modularité** : Code organisé et maintenable

## Installation et Utilisation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel pour le développement)

### Installation

1. **Cloner ou télécharger le projet**
   ```bash
   git clone [url-du-projet]
   cd studylife
   ```

2. **Ouvrir l'application**
   - Ouvrir directement `index.html` dans un navigateur
   - Ou utiliser un serveur local :
     ```bash
     # Avec Python
     python -m http.server 8000
     
     # Avec Node.js (http-server)
     npx http-server
     
     # Avec PHP
     php -S localhost:8000
     ```

3. **Accéder à l'application**
   - Navigateur : `file:///chemin/vers/index.html`
   - Serveur local : `http://localhost:8000`

## Structure du Projet

```
studylife/
├── index.html          # Page principale
├── styles.css          # Feuilles de style
├── script.js           # Logique JavaScript
├── README.md           # Documentation
└── assets/             # Ressources (images, fonts)
```

## Utilisation

### Navigation
- Utilisez la barre latérale pour naviguer entre les sections
- Le menu hamburger permet l'accès mobile
- Les notifications sont accessibles via l'icône cloche

### Gestion des Données
- Ajoutez des cours via le bouton "Ajouter un cours"
- Saisissez vos notes dans la section "Notes & Résultats"
- Créez des devoirs dans "Devoirs & Examens"
- Les données sont sauvegardées localement

### Fonctionnalités Avancées
- Filtrage des devoirs par statut
- Recherche dans l'annuaire
- Graphiques de progression des notes
- Calendrier d'assiduité interactif

## Personnalisation

### Thèmes et Couleurs
Modifiez les variables CSS dans `styles.css` :
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #27ae60;
  --warning-color: #f39c12;
  --danger-color: #e74c3c;
}
```

### Ajout de Fonctionnalités
1. Modifiez la structure HTML dans `index.html`
2. Ajoutez les styles correspondants dans `styles.css`
3. Implémentez la logique dans `script.js`

## Évolutions Futures

### Version 2.0 (Prévue)
- **Backend complet** avec base de données
- **Authentification** et gestion multi-utilisateurs
- **API REST** pour synchronisation
- **Application mobile** (React Native/Flutter)
- **Notifications push** réelles
- **Intégration calendrier** (Google Calendar, Outlook)
- **Export PDF** des relevés de notes
- **Chat en temps réel** pour les projets

### Améliorations Techniques
- Migration vers un framework moderne (React/Vue.js)
- Base de données (MySQL/PostgreSQL)
- Serveur backend (Node.js/PHP/Python)
- Système d'authentification sécurisé
- API pour applications mobiles

## Contribution

### Comment Contribuer
1. Fork le projet
2. Créez une branche pour votre fonctionnalité
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

### Standards de Code
- Utilisez des noms de variables explicites
- Commentez le code complexe
- Respectez l'indentation (2 espaces)
- Testez sur différents navigateurs

## Support et Contact

### Problèmes Connus
- Les données sont stockées localement (pas de synchronisation)
- Fonctionnalités limitées sans backend
- Chat des projets en développement

### Signaler un Bug
1. Vérifiez que le bug n'est pas déjà signalé
2. Décrivez les étapes pour reproduire
3. Incluez des captures d'écran si nécessaire
4. Précisez votre navigateur et OS

## Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## Remerciements

- Font Awesome pour les icônes
- Inspiration design : Material Design
- Communauté étudiante pour les retours

---

**StudyLife** - Simplifiez votre vie étudiante ! 🎓

*Développé avec ❤️ pour la communauté étudiante*