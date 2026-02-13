# Implementation Plan - VibeDocs (V2)

Extending VibeDocs with Dark/Light mode, Data Import capabilities, and Dashboard Analytics.

## User Review Required

> [!IMPORTANT]
> **Theme persistence**: The theme will be saved in `localStorage`. Default will be Dark mode (original vibe).
> 
> **CSV/JSON Import**: The import will match file headers/keys to form field names automatically.
> 
> **Analytics**: We will use vanilla CSS and JS to build a custom "Premium" analytics dashboard section without external tracking libraries.

## Proposed Changes

### [Core & Design]

#### [MODIFY] [main.css](file:///c:/Users/arnaud.palatchi/OneDrive/- Groupe Astek/EXERCICE 5_VIBE CODING/doc-generator/src/styles/main.css)
- Add `:root[data-theme="light"]` variables.
- Update global styles for better contrast in light mode.

#### [MODIFY] [App.js](file:///c:/Users/arnaud.palatchi/OneDrive/- Groupe Astek/EXERCICE 5_VIBE CODING/doc-generator/src/core/App.js)
- Implement theme initialization and switching logic.

---

### [UI Components]

#### [MODIFY] [Header.js](file:///c:/Users/arnaud.palatchi/OneDrive/- Groupe Astek/EXERCICE 5_VIBE CODING/doc-generator/src/components/Header.js)
- Add the Dark/Light mode toggle button with icons.

#### [MODIFY] [GeneratorForm.js](file:///c:/Users/arnaud.palatchi/OneDrive/- Groupe Astek/EXERCICE 5_VIBE CODING/doc-generator/src/components/GeneratorForm.js)
- Add "Importer des données" button.
- Implement file reading logic for CSV and JSON.
- **[NEW] Implement Drag & Drop**:
    - Wrap fields in draggable containers.
    - Add drag events (dragstart, dragover, drop).
    - Persist the order in `localStorage` (`vdocs_order_[templateId]`).
    - Sort fields based on saved order before rendering.
- **[NEW] Custom Fields Extension**:
    - Add "Ajouter un champ" button.
    - Implementation of a small modal or inline form to define a new field (Label, Type).
    - Persist custom fields in `localStorage` (`vdocs_custom_fields_[templateId]`).
    - Merge core fields with custom fields during rendering and generation.
- **[NEW] COPIL Visual Status**:
    - Update `GeneratorForm.updatePreview` to show colorful status badges and associated comments.
    - Update `PptxGenerator` to apply colors (Green/Yellow/Red) to the status text in the generated slide.
- **[NEW] Smart Import V2 (Semantic & Fuzzy)**:
    - **Semantic Scoring**: Instead of simple keywords, use a weighted scoring to detect the template (e.g., "Météo" + "Décision" = 90% COPIL).
    - **Fuzzy Mapping Dictionary**: Map external field names (e.g., "Intervenants", "Présents", "Team") to internal fields (e.g., `attendees`, `project_name`).
    - **Confirmed Workflow**: Visual validation of the detected template and mapped fields before generation.
    - **Enhanced Formats**: Better text extraction for `.md`, `.txt` and legacy headers.

#### [MODIFY] [Dashboard.js](file:///c:/Users/arnaud.palatchi/OneDrive/- Groupe Astek/EXERCICE 5_VIBE CODING/doc-generator/src/components/Dashboard.js)
- Implement "VibeAnalytics" section:
    - Counter for total documents.
    - Distribution by format (Circular or bar visual).
    - Top template usage.

---

### [Services]

#### [NEW] [ImportService.js](file:///c:/Users/arnaud.palatchi/OneDrive/- Groupe Astek/EXERCICE 5_VIBE CODING/doc-generator/src/services/ImportService.js)
- Logic to parse CSV (comma/semicolon) and JSON.
- Mapping logic for form fields.

## Verification Plan

### Automated Tests
- Run `start_server.ps1` and verify the console is clean.

### Manual Verification
1.  **Theme Toggle**: Click the switch and verify all UI elements (Glassmorphism, Text, Borders) adapt correctly.
2.  **Import Test**: 
    - Upload a `.json` file and verify fields populate.
    - Upload a `.csv` file and verify mapping.
3.  **Analytics**: Generate a few documents and verify counters/bars update on the dashboard.

