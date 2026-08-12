# Démonstration StudyLife

## Comment tester l'application

### Méthode 1 : Ouverture directe
1. Ouvrez le fichier `index.html` directement dans votre navigateur
2. Faites un clic droit sur `index.html` → "Ouvrir avec" → Votre navigateur préféré
3. Ou glissez-déposez le fichier dans une fenêtre de navigateur

### Méthode 2 : Serveur local
Si vous avez Node.js installé :
```bash
cd "c:\Users\KL.DESKTOP-9QN808O\Documents\mon autre"
npx http-server -p 8000 -o
```

Ou avec Python :
```bash
cd "c:\Users\KL.DESKTOP-9QN808O\Documents\mon autre"
python -m http.server 8000
```

Puis ouvrez : http://localhost:8000

## Fonctionnalités à tester

### 🏠 Tableau de bord
- **Statistiques en temps réel** : Nombre de cours, moyenne générale, devoirs en cours
- **Événements à venir** : Examens et échéances importantes
- **Dernières notes** : Aperçu des résultats récents
- **Design responsive** : Testez sur différentes tailles d'écran

### 📚 Gestion des cours
- Cliquez sur "Ajouter un cours" pour tester le formulaire
- Visualisez les cours existants avec leurs informations
- Testez les boutons "Voir les ressources" et "Emploi du temps"

### 📊 Notes et résultats
- **Graphique interactif** : Visualisation de l'évolution des notes
- **Tableau détaillé** : Toutes les notes avec filtres
- **Ajout de notes** : Formulaire complet avec validation
- **Calcul automatique** : Moyenne pondérée en temps réel

### 📝 Devoirs et examens
- **Filtres dynamiques** : Tous, En cours, Terminés, En retard
- **Système de priorités** : Haute, Moyenne, Basse
- **Gestion des statuts** : Marquer comme terminé/non terminé
- **Interface intuitive** : Cartes avec informations complètes

### 📞 Annuaire
- **Onglets organisés** : Enseignants, Étudiants, Personnel
- **Recherche en temps réel** : Filtrage par nom ou matière
- **Cartes de contact** : Informations complètes avec icônes

### 👥 Projets de groupe
- **Barres de progression** : Suivi visuel de l'avancement
- **Membres d'équipe** : Avatars et compteur
- **Statuts colorés** : En cours, Terminé, En attente
- **Actions rapides** : Voir détails, Chat

### 💬 Forum d'entraide
- **Catégories thématiques** : Organisation claire
- **Sujets récents** : Aperçu des discussions
- **Interface moderne** : Design épuré et professionnel

### 📅 Suivi d'assiduité
- **Statistiques visuelles** : Taux de présence, absences, retards
- **Calendrier interactif** : Visualisation mensuelle
- **Codes couleur** : Vert (présent), Rouge (absent), Orange (retard)

## Tests d'interaction

### Navigation
- ✅ Cliquez sur les éléments de la barre latérale
- ✅ Testez le menu hamburger sur mobile
- ✅ Vérifiez les transitions entre sections

### Formulaires
- ✅ Ajoutez un nouveau cours
- ✅ Saisissez une nouvelle note
- ✅ Créez un devoir avec priorité
- ✅ Testez la validation des champs

### Fonctionnalités interactives
- ✅ Filtrez les devoirs par statut
- ✅ Recherchez dans l'annuaire
- ✅ Changez d'onglet dans l'annuaire
- ✅ Marquez des devoirs comme terminés

### Responsive Design
- ✅ Redimensionnez la fenêtre du navigateur
- ✅ Testez sur mobile (F12 → Mode responsive)
- ✅ Vérifiez l'adaptation des grilles
- ✅ Testez la navigation mobile

## Données de démonstration

L'application contient des données pré-remplies pour la démonstration :

### Cours
- Mathématiques (MATH101) - Prof. Martin Dubois
- Physique (PHYS201) - Prof. Sophie Laurent
- Informatique (INFO301) - Prof. Pierre Martin

### Notes
- Mathématiques : 16/20 (Examen)
- Physique : 16/20 (TP)
- Anglais : 18/20 (Oral)
- Histoire : 12/20 (Devoir)

### Devoirs
- Rapport de Physique (Priorité haute)
- Exercices Mathématiques (Priorité moyenne)
- Projet Informatique (Priorité haute)

### Projets
- Application Mobile (65% terminé)
- Recherche en Physique (25% terminé)

## Fonctionnalités avancées

### Notifications
- Cliquez sur l'icône cloche pour tester les notifications
- Les notifications apparaissent en haut à droite
- Animation d'entrée et de sortie

### Graphiques
- Graphique linéaire des notes dans la section "Notes & Résultats"
- Rendu avec Canvas HTML5
- Données dynamiques basées sur les notes saisies

### Stockage local
- Les données ajoutées sont sauvegardées localement
- Rechargez la page pour vérifier la persistance
- Utilisez les outils de développement pour voir le localStorage

## Personnalisation

### Thème
Modifiez les couleurs dans `styles.css` :
```css
/* Variables de couleurs principales */
.sidebar {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Données
Modifiez les données dans `script.js` :
```javascript
// Section appData pour personnaliser les données
let appData = {
    courses: [...],
    grades: [...],
    assignments: [...]
};
```

## Problèmes connus

1. **Données temporaires** : Les données sont stockées localement
2. **Chat non fonctionnel** : Fonctionnalité en développement
3. **Notifications basiques** : Pas de notifications push réelles

## Prochaines étapes

1. **Backend** : Développement d'une API REST
2. **Base de données** : MySQL/PostgreSQL
3. **Authentification** : Système de connexion sécurisé
4. **Mobile** : Application native React Native/Flutter
5. **Temps réel** : WebSockets pour le chat et notifications

---

**Profitez de votre test de StudyLife !** 🎓

*Pour toute question ou suggestion, n'hésitez pas à consulter le README.md*