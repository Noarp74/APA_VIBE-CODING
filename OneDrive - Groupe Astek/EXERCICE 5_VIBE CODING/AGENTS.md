# Agend.md - Projet Base Documentaire & Générateur Automatique

## 1. Contexte du Projet
L'objectif est de développer une **plateforme web moderne (Base Documentaire)** permettant la centralisation, la gestion et la **génération automatique de documents** professionnels. 
L'application doit permettre aux utilisateurs de saisir des données via des formulaires dynamiques et de générer instantanément des livrables aux formats standards du marché (**PDF, Word, PowerPoint, Excel**), basés sur des modèles (templates) prédéfinis. 

Ce projet s'inscrit dans la continuité de l'EXERCICE 4 ("C:\Users\arnaud.palatchi\OneDrive - Groupe Astek\EXERCICE 4_VIBE CODING" mais vise une solution plus robuste, plus complète et visuellement "Premium" (Vibe Coding).

## 2. Expression de Besoins & Améliorations
Cette section reprend les besoins initiaux de l'EXERCICE 4 en les enrichissant pour répondre à l'ambition d'une véritable "Base Documentaire".
Nouvelle fonctionnalité : permettre l'envoi des documents générés par l'application via un email à l'adresse de l'utilisateur : "arnaudpalatchi@gmail.com".
le destinataire du mail sera "apalatchi@outlook.fr".

### 2.1 Fonctionnalités Principales (Core Features)
*   **Tableau de Bord (Dashboard) "Glassmorphism"** :
    *   Vue d'ensemble des modèles disponibles.
    *   Accès rapide aux derniers documents générés (Historique local).
    *   Design immersif avec effets de transparence et dégradés néons (Aura, Gradient).
*   **Générateur Multi-Formats (Amélioration Majeure)** :
    *   **PDF** (via `jspdf` / `pdfmake`) : Pour les documents finaux inaltérables.
    *   **Word (.docx)** (via `docx.js`) : Pour les documents éditables (Notes de cadrage, PMP).
    *   **PowerPoint (.pptx)** (via `pptxgenjs`) : Pour les présentations (COPIL, Roadmap visuelle).
*   **Formulaires Intelligents & Dynamiques** :
    *   Les champs s'adaptent selon le template choisi.
    *   Sauvegarde automatique de la saisie (Auto-save) pour ne pas perdre de données.
    *   Prévisualisation (Preview) des données avant génération.
*   **Gestion des Templates (Modèles)** :
    *   Catalogue extensible de modèles.
    *   Possibilité de définir des méta-données globales (Nom du projet, Chef de projet, Date) réutilisables sur tous les documents.
*   **Gestion des Emails** :
    *   Possibilité de définir des destinataires (destinataire par défaut : "apalatchi@outlook.fr").
    *   Possibilité de définir des sujets (sujet par défaut : "Document généré par VibeDocs").
    *   Possibilité de définir des corps (corps par défaut : "Document généré par VibeDocs").

### 2.2 Catalogue de Templates (Étendus)
Les modèles suivants seront intégrés nativement :
1.  **Note de Cadrage** (Word/PDF) : Contexte, Objectifs, Périmètre, Planning macro.
2.  **Plan de Management de Projet (PMP)** (Word) : Gouvernance, Communication, Qualité, Risques.
3.  **Présentation COPIL** (PowerPoint) : Slide Executive Summary, Avancement, KPIs, Prochaines étapes.
4.  **Roadmap Technique & Planning** (PowerPoint/PDF) : Visuel Timeline, Jalons clés, Livrables.
5.  **Fiche de Suivi de Tâches / Team Planning** (PDF/Word) : Tableau de répartition des actions.
6.  **[NOUVEAU] Compte-Rendu de Réunion** (Word) : Participants, Décisions, Actions.
7.  **[NOUVEAU] Spécifications Fonctionnelles** (Word) : Structure type pour décrire les features.

### 2.3 Architecture Technique & "Vibe"
*   **Type** : Single Page Application (SPA), pas de rechargement de page.
*   **Stack** : 
    *   **Core** : Vanilla JavaScript (ES6+) pour la performance et la maîtrise du DOM.
    *   **Design System** : CSS3 Moderne (Variables, Flexbox/Grid), Glassmorphism UI, Animations fluides (Transitions, Hover effects).
*   **Bibliothèques Clés (Côté Client - 100% Privacy)** :
    *   `jspdf` : Génération PDF.
    *   `docx` : Génération Word.
    *   `pptxgenjs` : Génération PowerPoint.
    *   `exceljs` : Génération Excel.
    *   `localForage` ou `localStorage` : Persistance des données (Base documentaire locale).

## 3. Stratégie de Mise en Œuvre
1.  Setup du projet avec **Vite** (Optimisation dev experience).
2.  Implémentation du **Design System "Vibe"** (CSS Global).
3.  Développement du **Moteur de Génération** (Factory Pattern pour gérer les différents formats).
4.  Création des **Formulaires UI** pour chaque template.
5.  Intégration des librairies d'export (`docx`, `pptx`, `pdf`, `exceljs`).
6.  Tests et Recette (Génération réelle de fichiers et vérification ouverture dans MS Office/Adobe).
