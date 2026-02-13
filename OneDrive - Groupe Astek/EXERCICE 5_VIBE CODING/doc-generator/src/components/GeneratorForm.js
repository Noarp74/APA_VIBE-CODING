import TemplateService from '../core/TemplateService.js';
import GeneratorFactory from '../generators/GeneratorFactory.js';
import ImportService from '../services/ImportService.js';

export default class GeneratorForm {
  static template = null;
  static savedDataKey = '';

  static render(params) {
    this.template = TemplateService.getTemplateById(params.templateId);
    this.savedDataKey = `vdocs_save_${params.templateId}`;

    if (!this.template) {
      return `<div class="glass-panel" style="padding: 2rem; color: red;">Modèle introuvable. <a href="#" onclick="window.navigate('dashboard')">Retour</a></div>`;
    }

    const formats = this.template.formats || [this.template.format];

    // Load custom fields
    const customFieldsKey = `vdocs_custom_fields_${params.templateId}`;
    const customFields = JSON.parse(localStorage.getItem(customFieldsKey) || '[]');

    // Merge core fields with custom fields
    let allFields = [...this.template.fields, ...customFields];

    // Load custom order
    const orderKey = `vdocs_order_${params.templateId}`;
    const savedOrder = JSON.parse(localStorage.getItem(orderKey) || '[]');

    if (savedOrder.length > 0) {
      allFields.sort((a, b) => {
        const indexA = savedOrder.indexOf(a.name);
        const indexB = savedOrder.indexOf(b.name);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });
    }

    return `
      <div class="animate-fade-in" style="max-width: 900px; margin: 0 auto; display: grid; grid-template-columns: 1fr 350px; gap: 2rem;">
        <div>
            <button class="glass-button secondary" onclick="window.navigate('dashboard')" style="margin-bottom: 1rem;">
            <i data-lucide="arrow-left"></i> Retour
            </button>
            
            <div class="glass-panel" style="padding: 2rem;">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--glass-border);">
                <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 12px;">
                <i data-lucide="${this.template.icon}" style="width: 32px; height: 32px; color: var(--secondary);"></i>
                </div>
                <div>
                <h2 style="margin: 0;">${this.template.name}</h2>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Configurez et générez votre document.</p>
                </div>
            </div>
            
            <div style="background: rgba(0,0,0,0.1); padding: 1rem; border-radius: 8px; margin-bottom: 2rem; display: flex; align-items: center; justify-content: space-between; border: 1px dashed var(--glass-border);">
                <div style="font-size: 0.85rem; color: var(--text-muted);">
                    <i data-lucide="upload" style="width: 14px; vertical-align: middle;"></i> Importer des données (CSV/JSON)
                </div>
                <input type="file" id="import-file" accept=".csv,.json" style="display: none;">
                <button type="button" class="glass-button secondary" style="font-size: 0.75rem; padding: 0.4rem 0.8rem;" onclick="document.getElementById('import-file').click()">Choisir un fichier</button>
            </div>

            <form id="generator-form">
                <div style="margin-bottom: 1.5rem; padding: 0 1rem;">
                <label class="glass-label">Format d'exportation</label>
                <select name="format" class="glass-input" id="format-selector">
                    ${formats.map(f => `<option value="${f}" ${f === this.template.format ? 'selected' : ''}>${f.toUpperCase()}</option>`).join('')}
                </select>
                </div>

                <div id="fields-container">
                    ${allFields.map(field => `
                    <div class="draggable-field" draggable="true" data-name="${field.name}">
                        <div class="drag-handle">
                            <i data-lucide="grip-vertical" style="width: 14px;"></i>
                        </div>
                        <label class="glass-label">${field.label} ${field.required ? '<span style="color: var(--accent);">*</span>' : ''}</label>
                        ${this.renderInput(field)}
                    </div>
                    `).join('')}
                </div>

                <div id="add-field-section" style="margin: 1.5rem 1rem; padding: 1rem; border: 1px dashed var(--glass-border); border-radius: 8px; background: rgba(255,255,255,0.02);">
                    <div id="add-field-trigger" style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; cursor: pointer; color: var(--text-muted); transition: color 0.2s;" onclick="document.getElementById('add-field-form').style.display = 'block'; this.style.display = 'none';">
                        <i data-lucide="plus-circle" style="width: 18px;"></i>
                        <span style="font-size: 0.9rem;">Ajouter un champ personnalisé</span>
                    </div>

                    <div id="add-field-form" style="display: none;">
                        <h4 style="margin: 0 0 1rem 0; font-size: 0.9rem; color: var(--primary);">Nouveau champ</h4>
                        <div style="display: grid; grid-template-columns: 1fr 1fr auto; gap: 0.5rem; align-items: end;">
                            <div>
                                <label style="font-size: 0.75rem; color: var(--text-muted); display: block; margin-bottom: 0.3rem;">Libellé</label>
                                <input type="text" id="new-field-label" class="glass-input" style="padding: 0.4rem; font-size: 0.85rem;" placeholder="Ex: Risque projet">
                            </div>
                            <div>
                                <label style="font-size: 0.75rem; color: var(--text-muted); display: block; margin-bottom: 0.3rem;">Type</label>
                                <select id="new-field-type" class="glass-input" style="padding: 0.4rem; font-size: 0.85rem;">
                                    <option value="text">Texte court</option>
                                    <option value="textarea">Zone de texte</option>
                                    <option value="date">Date</option>
                                </select>
                            </div>
                            <div style="display: flex; gap: 0.3rem;">
                                <button type="button" class="glass-button secondary" id="cancel-add-field" style="padding: 0.4rem; width: 32px;"><i data-lucide="x"></i></button>
                                <button type="button" class="glass-button" id="confirm-add-field" style="padding: 0.4rem; width: 32px;"><i data-lucide="check"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 2rem; border-top: 1px solid var(--glass-border); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; padding-left: 1rem; padding-right: 1rem;">
                <div class="email-option" style="display: flex; align-items: center; gap: 0.5rem;">
                    <input type="checkbox" id="send-email" checked>
                    <label for="send-email" style="font-size: 0.9rem;">Envoyer une copie à apalatchi@outlook.fr</label>
                </div>

                <button type="submit" class="glass-button" id="generate-btn">
                    <i data-lucide="zap"></i> Générer
                </button>
                </div>
            </form>
            </div>
        </div>

        <div class="glass-panel" style="padding: 1.5rem; height: fit-content; position: sticky; top: 2rem;">
            <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; font-size: 1.1rem;">
                <i data-lucide="eye" style="width: 18px;"></i> Aperçu en direct
            </h3>
            <div id="live-preview" style="font-size: 0.85rem; color: var(--text-muted); background: rgba(0,0,0,0.2); border-radius: 8px; padding: 1rem; min-height: 300px; white-space: pre-wrap;">
                Remplissez le formulaire pour voir un aperçu des données...
            </div>
            <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 1rem; font-style: italic;">
                <i data-lucide="save" style="width: 12px; display: inline;"></i> Sauvegarde automatique activée
            </p>
        </div>
      </div>
    `;
  }

  static renderInput(field) {
    if (field.type === 'textarea') {
      return `<textarea name="${field.name}" class="glass-input" rows="4" ${field.required ? 'required' : ''} placeholder="${field.placeholder || ''}"></textarea>`;
    } else if (field.type === 'select') {
      return `
        <select name="${field.name}" class="glass-input" ${field.required ? 'required' : ''}>
          ${field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
        </select>
      `;
    } else {
      return `<input type="${field.type}" name="${field.name}" class="glass-input" ${field.required ? 'required' : ''} placeholder="${field.placeholder || ''}">`;
    }
  }

  static afterRender() {
    const form = document.getElementById('generator-form');
    const preview = document.getElementById('live-preview');

    // Load saved data
    const saved = localStorage.getItem(this.savedDataKey);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        Object.keys(data).forEach(key => {
          const el = form.elements[key];
          if (el) el.value = data[key];
        });
        this.updatePreview(data, preview);
      } catch (e) { console.error("Error loading saved data", e); }
    }

    // Event for Auto-save & Preview
    form.addEventListener('input', () => {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      localStorage.setItem(this.savedDataKey, JSON.stringify(data));
      this.updatePreview(data, preview);
    });

    // Event for Import
    const importInput = document.getElementById('import-file');
    importInput.addEventListener('change', async (e) => {
      if (e.target.files.length > 0) {
        try {
          const data = await ImportService.parseFile(e.target.files[0]);
          Object.keys(data).forEach(key => {
            const el = form.elements[key];
            if (el) el.value = data[key];
          });
          // Trigger preview update
          const formData = new FormData(form);
          const finalData = Object.fromEntries(formData.entries());
          this.updatePreview(finalData, preview);
          // Save to local
          localStorage.setItem(this.savedDataKey, JSON.stringify(finalData));
        } catch (error) {
          alert("Erreur lors de l'import : " + error.message);
        }
      }
    });

    // Drag & Drop Implementation
    const container = document.getElementById('fields-container');
    let draggedItem = null;

    container.addEventListener('dragstart', (e) => {
      draggedItem = e.target.closest('.draggable-field');
      if (draggedItem) {
        setTimeout(() => draggedItem.classList.add('dragging'), 0);
      }
    });

    container.addEventListener('dragend', (e) => {
      if (draggedItem) {
        draggedItem.classList.remove('dragging');
        draggedItem = null;

        // Save new order
        const items = Array.from(container.querySelectorAll('.draggable-field'));
        const newOrder = items.map(item => item.dataset.name);
        localStorage.setItem(`vdocs_order_${this.template.id}`, JSON.stringify(newOrder));
      }
    });

    container.addEventListener('dragover', (e) => {
      e.preventDefault();
      const afterElement = getDragAfterElement(container, e.clientY);
      const draggable = document.querySelector('.dragging');
      if (afterElement == null) {
        container.appendChild(draggable);
      } else {
        container.insertBefore(draggable, afterElement);
      }
    });

    function getDragAfterElement(container, y) {
      const draggableElements = [...container.querySelectorAll('.draggable-field:not(.dragging)')];

      return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child };
        } else {
          return closest;
        }
      }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Custom Fields Logic
    const confirmBtn = document.getElementById('confirm-add-field');
    const cancelBtn = document.getElementById('cancel-add-field');
    const addFieldForm = document.getElementById('add-field-form');
    const addFieldTrigger = document.getElementById('add-field-trigger');

    cancelBtn.addEventListener('click', () => {
      addFieldForm.style.display = 'none';
      addFieldTrigger.style.display = 'flex';
    });

    confirmBtn.addEventListener('click', () => {
      const label = document.getElementById('new-field-label').value.trim();
      const type = document.getElementById('new-field-type').value;

      if (!label) return alert("Veuillez saisir un libellé.");

      const name = label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '_').trim();

      const customFieldsKey = `vdocs_custom_fields_${this.template.id}`;
      const customFields = JSON.parse(localStorage.getItem(customFieldsKey) || '[]');

      if (customFields.some(f => f.name === name) || this.template.fields.some(f => f.name === name)) {
        return alert("Un champ avec ce nom existe déjà.");
      }

      customFields.push({ name, label, type, required: false });
      localStorage.setItem(customFieldsKey, JSON.stringify(customFields));

      // Re-render to show new field
      window.navigate('form', { templateId: this.template.id });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('generate-btn');
      const originalText = btn.innerHTML;
      btn.innerHTML = `<i class="spinner" style="width: 20px; height: 20px; display: inline-block; vertical-align: middle; margin: 0;"></i>...`;
      btn.disabled = true;

      try {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        const format = document.getElementById('format-selector').value;

        // Add metadata
        data.generatedAt = new Date().toLocaleString();
        data.templateName = this.template.name;
        data.sendEmail = document.getElementById('send-email').checked;
        data.format = format;

        await GeneratorFactory.generate(format, data);

        btn.innerHTML = `<i data-lucide="check"></i> Ok !`;
        btn.style.background = 'var(--secondary)';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          btn.style.background = '';
          lucide.createIcons();
        }, 3000);

      } catch (error) {
        console.error(error);
        alert('Erreur: ' + error.message);
        btn.innerHTML = originalText;
        btn.disabled = false;
      }
    });
  }

  static updatePreview(data, container) {
    let previewHtml = `<strong style="color: var(--primary);">${this.template.name}</strong>\n\n`;
    const excluded = ['format', 'sendEmail'];

    Object.entries(data).forEach(([key, value]) => {
      if (!excluded.includes(key) && value) {
        let displayValue = value;
        let style = '';

        // Special handling for COPIL status
        if (this.template.id === 'copil-pres' && key === 'status') {
          if (value === 'Vert') {
            displayValue = `🟢 Vert - RAS / Sous contrôle`;
            style = 'color: #22c55e; font-weight: bold; background: rgba(34, 197, 94, 0.1); padding: 2px 6px; border-radius: 4px;';
          } else if (value === 'Jaune') {
            displayValue = `🟡 Jaune - A Surveiller : risque ou alerte notifiée. Action à prendre.`;
            style = 'color: #eab308; font-weight: bold; background: rgba(234, 179, 8, 0.1); padding: 2px 6px; border-radius: 4px;';
          } else if (value === 'Rouge') {
            displayValue = `⚠️ WARNING : Projet HORS CONTROLE. Décision à prendre rapidement.`;
            style = 'color: #ef4444; font-weight: bold; background: rgba(239, 68, 68, 0.1); padding: 2px 6px; border-radius: 4px;';
          }
        }

        const label = key.replace(/_/g, ' ').toUpperCase();
        previewHtml += `<span style="color: var(--text-main); font-weight: 500;">${label}:</span>\n<span style="${style}">${displayValue}</span>\n\n`;
      }
    });

    container.innerHTML = previewHtml || "Remplissez le formulaire...";
  }
}
