import TemplateService from '../core/TemplateService.js';

export default class Dashboard {
    static render() {
        const templates = TemplateService.getTemplates();
        const history = JSON.parse(localStorage.getItem('vdocs_history') || '[]');

        return `
      <main class="animate-fade-in" style="display: grid; grid-template-columns: 1fr 320px; gap: 2rem;">
        <div>
            <div class="glass-panel" style="padding: 2rem; margin-bottom: 2rem; background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%); display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h2 class="title-gradient" style="margin-bottom: 0.5rem; font-size: 2rem;">Base Documentaire VibeDocs</h2>
                    <p style="color: var(--text-muted); font-size: 1.1rem;">Générez vos documents professionnels avec élégance.</p>
                </div>
                <div id="global-import-zone" style="border: 2px dashed var(--glass-border); border-radius: 16px; padding: 1.5rem; display: flex; flex-direction: column; align-items: center; gap: 0.8rem; background: rgba(255,255,255,0.02); min-width: 250px; transition: all 0.3s ease; cursor: pointer;">
                    <i data-lucide="zap" style="width: 24px; color: var(--accent);"></i>
                    <div style="text-align: center;">
                        <div style="font-weight: 600; font-size: 0.9rem;">Import Intelligent</div>
                        <div style="font-size: 0.7rem; color: var(--text-muted);">Word, Excel, PPT, CSV, MD, TXT</div>
                    </div>
                    <input type="file" id="global-import-file" accept=".docx,.doc,.xlsx,.xls,.pptx,.ppt,.csv,.txt,.json,.md" style="display: none;">
                    <button class="glass-button secondary" style="font-size: 0.7rem; padding: 0.4rem 0.8rem; pointer-events: none;">Scanner un fichier</button>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem;">
            ${templates.map((tpl, index) => `
                <div class="glass-card animate-slide-up" style="animation-delay: ${index * 50}ms" onclick="window.navigate('form', { templateId: '${tpl.id}' })">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div style="background: rgba(255,255,255,0.1); padding: 0.8rem; border-radius: 12px;">
                    <i data-lucide="${tpl.icon}" style="color: var(--secondary); width: 24px; height: 24px;"></i>
                    </div>
                    <div style="display: flex; gap: 4px;">
                        ${(tpl.formats || [tpl.format]).map(f => `
                            <span style="font-size: 0.6rem; background: var(--glass-highlight); padding: 3px 6px; border-radius: 6px; border: 1px solid var(--glass-border);">
                            ${f.toUpperCase()}
                            </span>
                        `).join('')}
                    </div>
                </div>
                <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">${tpl.name}</h3>
                <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">${tpl.description}</p>
                </div>
            `).join('')}
            </div>
        </div>

        <aside style="display: flex; flex-direction: column; gap: 2rem;">
            <!-- Analytics Section -->
            <div class="glass-panel" style="padding: 1.5rem;">
                <h3 style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.7rem; font-size: 1.2rem;">
                    <i data-lucide="bar-chart-3" style="width: 20px; color: var(--accent);"></i>
                    VibeAnalytics
                </h3>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                    <div style="text-align: center; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid var(--glass-border);">
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">${history.length}</div>
                        <div style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Total Docs</div>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid var(--glass-border);">
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--secondary);">${new Set(history.map(h => h.projectName)).size}</div>
                        <div style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Projets</div>
                    </div>
                </div>

                <div style="margin-bottom: 1rem;">
                    <div style="font-size: 0.8rem; margin-bottom: 0.8rem; font-weight: 600;">Distribution par format</div>
                    <div style="display: flex; flex-direction: column; gap: 0.8rem;">
                        ${['PDF', 'DOCX', 'PPTX', 'XLSX'].map(fmt => {
            const count = history.filter(h => h.format.toUpperCase() === fmt).length;
            const percent = history.length > 0 ? (count / history.length) * 100 : 0;
            return `
                                <div>
                                    <div style="display: flex; justify-content: space-between; font-size: 0.7rem; margin-bottom: 0.3rem;">
                                        <span>${fmt}</span>
                                        <span>${count}</span>
                                    </div>
                                    <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
                                        <div style="height: 100%; width: ${percent}%; background: ${fmt === 'PDF' ? 'var(--accent)' : fmt === 'DOCX' ? 'var(--primary)' : 'var(--secondary)'}; border-radius: 3px; transition: width 1s ease-out;"></div>
                                    </div>
                                </div>
                            `;
        }).join('')}
                    </div>
                </div>
            </div>

            <!-- Existing History Section -->
            <div class="glass-panel" style="padding: 1.5rem; flex-grow: 1;">
                <h3 style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.7rem; font-size: 1.2rem;">
                    <i data-lucide="history" style="width: 20px; color: var(--primary);"></i>
                    Historique Récent
                </h3>
                
                ${history.length === 0 ? `
                    <div style="text-align: center; color: var(--text-muted); padding: 2rem 0;">
                        <i data-lucide="inbox" style="width: 40px; height: 40px; margin-bottom: 1rem; opacity: 0.2;"></i>
                        <p style="font-size: 0.9rem;">Aucun document généré récemment.</p>
                    </div>
                ` : `
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        ${history.map(item => `
                            <div style="padding: 1rem; background: rgba(0,0,0,0.2); border-radius: 12px; border: 1px solid var(--glass-border); font-size: 0.8rem;">
                                <div style="display:flex; justify-content: space-between; margin-bottom: 0.4rem;">
                                    <span style="color: var(--primary); font-weight: 600;">${item.format.toUpperCase()}</span>
                                    <span style="color: var(--text-muted); font-size: 0.7rem;">${item.date.split(' ')[0]}</span>
                                </div>
                                <div style="font-weight: 500; margin-bottom: 0.2rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${item.fileName}">
                                    ${item.templateName}
                                </div>
                                <div style="color: var(--text-muted); font-size: 0.75rem;">
                                    Projet: ${item.projectName}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <button class="glass-button secondary" onclick="localStorage.removeItem('vdocs_history'); window.navigate('dashboard')" style="margin-top: 1.5rem; width: 100%; font-size: 0.8rem; padding: 0.5rem;">
                        Effacer l'historique
                    </button>
                `}
            </div>
        </aside>
      </main>

      <!-- Smart Import Modal -->
      <div id="import-modal" class="glass-loading" style="display: none; position: fixed; z-index: 1000; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); top: 0; left: 0; width: 100%; height: 100%; align-items: center; justify-content: center; flex-direction: column;">
        <div class="glass-panel" style="max-width: 500px; width: 90%; padding: 2.5rem; border: 1px solid var(--primary); text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
            <div id="modal-icon" style="background: rgba(56, 189, 248, 0.1); width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto;">
                <i data-lucide="scan" style="width: 32px; height: 32px; color: var(--primary);"></i>
            </div>
            <h3 id="modal-title" style="font-size: 1.5rem; margin-bottom: 0.5rem;">Analyse Réussie !</h3>
            <p id="modal-desc" style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 2rem;">Nous avons identifié le modèle <strong>COPIL</strong> et extrait <strong>12 champs</strong> de vos notes.</p>
            
            <div style="display: grid; gap: 1rem;">
                <button id="btn-quick-generate" class="glass-button" style="width: 100%; padding: 1rem;">
                    <i data-lucide="zap"></i> Générer Directement (Auto)
                </button>
                <button id="btn-adjust-form" class="glass-button secondary" style="width: 100%; padding: 1rem;">
                    <i data-lucide="edit-3"></i> Ajuster dans le Formulaire
                </button>
                <button onclick="document.getElementById('import-modal').style.display='none'" style="background: none; border: none; color: var(--text-muted); font-size: 0.8rem; cursor: pointer; margin-top: 0.5rem;">
                    Annuler
                </button>
            </div>
        </div>
      </div>
    `;
    }

    static afterRender() {
        const importZone = document.getElementById('global-import-zone');
        const importInput = document.getElementById('global-import-file');

        if (!importZone) return;

        importZone.onclick = () => importInput.click();

        importZone.ondragover = (e) => {
            e.preventDefault();
            importZone.style.borderColor = 'var(--accent)';
            importZone.style.background = 'rgba(56, 189, 248, 0.1)';
        };

        importZone.ondragleave = () => {
            importZone.style.borderColor = 'var(--glass-border)';
            importZone.style.background = 'rgba(255,255,255,0.02)';
        };

        importZone.ondrop = async (e) => {
            e.preventDefault();
            importZone.style.borderColor = 'var(--glass-border)';
            importZone.style.background = 'rgba(255,255,255,0.02)';

            if (e.dataTransfer.files.length > 0) {
                await this.handleFileImport(e.dataTransfer.files[0]);
            }
        };

        importInput.onchange = async (e) => {
            if (e.target.files.length > 0) {
                await this.handleFileImport(e.target.files[0]);
            }
        };
    }

    static async handleFileImport(file) {
        const { default: ImportService } = await import('../services/ImportService.js');
        const { default: TemplateService } = await import('../core/TemplateService.js');
        const { default: GeneratorFactory } = await import('../generators/GeneratorFactory.js');

        const loadingOverlay = document.createElement('div');
        loadingOverlay.className = 'glass-loading';
        loadingOverlay.innerHTML = '<div class="spinner"></div><p>Analyse intelligente en cours...</p>';
        document.body.appendChild(loadingOverlay);

        try {
            const { data, templateId } = await ImportService.parseFile(file);
            loadingOverlay.remove();

            if (templateId) {
                const template = TemplateService.getTemplateById(templateId);
                const modal = document.getElementById('import-modal');
                const title = document.getElementById('modal-title');
                const desc = document.getElementById('modal-desc');
                const btnQuick = document.getElementById('btn-quick-generate');
                const btnAdjust = document.getElementById('btn-adjust-form');

                title.innerText = "Analyse Sémantique Réussie !";
                const fieldsCount = Object.keys(data).length;
                desc.innerHTML = `Modèle identifié : <strong>${template.name}</strong><br>
                                 Correspondance : <strong>Intelligente (Fuzzy Mapping)</strong><br>
                                 Données extraites : <strong>${fieldsCount} champs</strong>`;
                modal.style.display = 'flex';
                lucide.createIcons();

                // Actions
                btnAdjust.onclick = () => {
                    localStorage.setItem(`vdocs_save_${templateId}`, JSON.stringify(data));
                    modal.style.display = 'none'; // Close modal first
                    window.navigate('form', { templateId });
                };

                btnQuick.onclick = async () => {
                    btnQuick.disabled = true;
                    btnQuick.innerHTML = '<div class="spinner" style="width:16px; height:16px;"></div> Génération...';

                    try {
                        // Prepare data for generation
                        const finalData = { ...data };
                        finalData.generatedAt = new Date().toLocaleString();
                        finalData.templateName = template.name;
                        finalData.format = template.format;
                        finalData.sendEmail = true; // Default to true as in form

                        await GeneratorFactory.generate(template.format, finalData);

                        btnQuick.innerHTML = '<i data-lucide="check"></i> Terminé !';
                        setTimeout(() => {
                            modal.style.display = 'none';
                            window.navigate('dashboard'); // Refresh stats
                        }, 2000);
                    } catch (err) {
                        alert("Erreur de génération : " + err.message);
                        btnQuick.disabled = false;
                        btnQuick.innerHTML = '<i data-lucide="zap"></i> Générer Directement (Auto)';
                    }
                };

            } else {
                alert("Fichier analysé, mais aucun modèle n'a été identifié automatiquement. Choisissez un modèle pour continuer.");
            }
        } catch (error) {
            if (loadingOverlay.parentNode) loadingOverlay.remove();
            alert("Erreur lors de l'import : " + error.message);
        }
    }
}
