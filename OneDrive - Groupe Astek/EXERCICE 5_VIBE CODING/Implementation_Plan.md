# Plan d'Implémentation - Base Documentaire & Générateur Automatique

Ce document détaille les étapes techniques pour réaliser le projet défini dans **AGENTS.md**.

## 1. Architecture & Initialisation
*   **Objectif** : Mettre en place un environnement de développement sain et performant.
*   **Stack** : Vite + Vanilla JS + CSS3 (Variables & Glassmorphism).
*   **Structure du Projet** :
    ```
    /src
      /assets       (Images, Icons, Fonts)
      /components   (Header, Dashboard, Forms, Modal)
      /core         (Engine, StateManager, Storage)
      /generators   (PDFGenerator, DocxGenerator, PptxGenerator, ExcelGenerator)
      /styles       (main.css, glassmorphism.css, animations.css)
      main.js       (Point d'entrée)
    ```

## 2. Design System "Vibe" (Glassmorphism)
*   **Objectif** : Créer l'identitié visuelle "Premium".
*   **Tâches** :
    *   Définition de la palette de couleurs (Néons, Gradients, Backgrounds sombres).
    *   Création des classes utilitaires CSS pour l'effet "Glass" (backdrop-filter, border-radius, shadows).
    *   Implémentation des animations (FadeStream, SlideIn).

## 3. Core Engine (Moteur de l'Application)
*   **Objectif** : Gérer l'état de l'application et la persistance des données.
*   **Tâches** :
    *   Implémenter le **Routing** simple (Dashboard <-> Formulaire).
    *   Implémenter le **Service de Stockage** (LocalForage/LocalStorage) pour l'historique et les borrullons.
    *   Créer le **State Manager** global (Données du template en cours).

## 4. Implémentation des Générateurs de Documents
*   **Objectif** : Transformer les données JSON en fichiers binaires téléchargeables.
*   **Modules à développer** :
    *   **PDF** (`jspdf` + `jspdf-autotable`) : Mise en page stricte.
    *   **Word** (`docx`) : Structure des paragraphes, titres et tableaux.
    *   **PowerPoint** (`pptxgenjs`) : Création de slides, master slides et graphiques.
    *   **Excel** (`exceljs`) : Création de feuilles de calculs et tableaux de données.

## 5. Intégration de la Fonctionnalité Email
*   **Contrainte** : Envoi d'email depuis le navigateur (Client-side).
*   **Solution proposée** : Utilisation de **EmailJS** (Service tiers gratuit/freemium) ou lien `mailto:` (limité sans pièce jointe).
    *   *Note : L'envoi de pièces jointes (le document généré) directement depuis le navigateur nécessite un service tiers comme EmailJS qui accepte les blobs/base64, ou un backend dédié.*
*   **Tâches** :
    *   Intégration du SDK EmailJS.
    *   Configuration du template d'email (Destinataire par défaut: `arnaudpalatchi@gmail.com`).
    *   Conversion du fichier généré en Base64 pour attachement (si supporté par le tier tier) ou envoi d'un lien de téléchargement (si hébergé).
    *   *Alternative "Zero-Backend"* : Générer le fichier -> L'utilisateur le télécharge -> Ouverture automatique du client mail de l'utilisateur avec un message pré-rempli.

## 6. Développement des Templates (Sprints)
Chaque template suit le cycle : Interface de Saisie -> Mapping Données -> Génération Fichier.

### Phase 6.1 : Documents Cadrage & Gestion (Word)
*   **Note de Cadrage** : Formulaire (Context, Objectifs) -> Export DOCX.
*   **Plan de Management de Projet (PMP)** : Formulaire complexe -> Export DOCX.
*   **Comptes-Rendus** : Formulaire répétable (Liste participants, items) -> Export DOCX.
*   **Spécifications** : Structure hiérarchique -> Export DOCX.

### Phase 6.2 : Présentations & Visuels (PowerPoint)
*   **COPIL** : Slides KPI, Avancement -> Export PPTX.
*   **Roadmap** : Timeline visuelle -> Export PPTX/PDF.

### Phase 6.3 : Listes & Suivi (Excel/PDF)
*   **Team Planning** : Tableau ressources/tâches -> Export XLS/PDF.

## 7. Recette & Validation
*   Tests de génération sur chaque format.
*   Validation de l'ouverture des fichiers dans Microsoft Office.
*   Test de la fonctionnalité d'envoi d'email.
