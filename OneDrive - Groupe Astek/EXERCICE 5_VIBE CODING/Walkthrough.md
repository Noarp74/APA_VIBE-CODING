# Walkthrough - VibeDocs (Base Documentaire)

Ce document présente l'application **VibeDocs**, une base documentaire moderne capable de générer des documents Word, PowerPoint, PDF et Excel directement depuis le navigateur.

## 🌟 Fonctionnalités Clés

### 1. Interface "Glassmorphism"
L'application arbore un design moderne et immersif :
*   Effets de transparence et de flou (`backdrop-filter`).
*   Animations fluides lors de la navigation et du chargement.
*   Mode sombre par défaut avec des accents néons.

### 2. Génération Multi-Formats
Grâce à une usine de génération intelligente (`GeneratorFactory`), l'application supporte :
*   **Word (.docx)** : Pour les Notes de Cadrage et PMP.
*   **PowerPoint (.pptx)** : Pour les présentations COPIL et Roadmaps.
*   **Excel (.xlsx)** : Pour les plannings d'équipe.
*   *PDF (.pdf) : Intégré via l'impression native ou jpsdf (selon template).*

### 3. Gestion des Emails
*   L'application prépare automatiquement un email avec les données saisies.
*   Utilisation intelligente du protocole `mailto:` pour ouvrir votre client de messagerie par défaut sans configuration serveur complexe.

### 4. Performance "No-Build" ("Vibe" Optimisé)
*   **Architecture** : ES Modules natifs + CDNs.
*   **Optimisation** : Chargement différé (`defer`) des librairies lourdes (docx, pptx, exceljs) pour un affichage instantané de l'interface (~100ms).
*   **Zéro Installation** : Pas de `npm install` nécessaire, lancez juste `index.html`.

## 🚀 Guide d'Utilisation

1.  **Lancement** : Ouvrez le fichier `doc-generator/index.html` dans votre navigateur (Chrome/Edge recommandés).
2.  **Dashboard** : Sélectionnez un modèle (ex: "Note de Cadrage" ou "Présentation COPIL").
3.  **Saisie** : Remplissez le formulaire dynamique.
4.  **Génération** : Cliquez sur "Générer".
    *   Le document se télécharge automatiquement.
    *   Votre logiciel de messagerie s'ouvre avec un brouillon pré-rempli (si l'option est cochée).

## 🛠️ Stack Technique
*   **Core** : Vanilla JS, CSS3 Variables.
*   **Libraries** : `docx`, `pptxgenjs`, `exceljs`, `jspdf`, `lucide` (Icones).
*   **Stockage** : LocalStorage (pour la persistance future).

## ⚠️ Notes Importantes
L'application fonctionne entièrement **côté client** (dans votre navigateur). Aucune donnée n'est envoyée à un serveur externe, garantissant une confidentialité totale de vos documents.
