export default class ImportService {
    // Fuzzy Mapping Dictionary for common project terms
    static get FIELD_MAPPING() {
        return {
            'projet': 'project_name', 'nom_du_projet': 'project_name', 'titre': 'project_name',
            'date': 'date', 'jour': 'date', 'quand': 'date',
            'meteo': 'status', 'etat': 'status', 'sante': 'status', 'statut': 'status',
            'faits_marquants': 'highlights', 'highlights': 'highlights', 'resume': 'highlights', 'points_cles': 'highlights', 'contexte': 'highlights',
            'decisions': 'decisions', 'arbitrages': 'decisions', 'valide': 'decisions',
            'actions': 'actions', 'suivi': 'actions', 'todo': 'actions',
            'participants': 'attendees', 'presents': 'attendees', 'equipe': 'attendees',
            'prochaines_etapes': 'next_steps', 'next': 'next_steps', 'suite': 'next_steps',
            'planning': 'timeline', 'calendrier': 'timeline', 'jalons': 'timeline'
        };
    }

    // Semantic Weights for Template Detection
    static get TEMPLATE_WEIGHTS() {
        return {
            'copil-pres': ['copil', 'meteo', 'decision', 'restitution', 'comite', 'pilotage', 'highlights', 'prepa'],
            'meeting-minutes': ['cr ', 'compte-rendu', 'reunion', 'presents', 'ordre du jour', 'pv '],
            'note-cadrage': ['cadrage', 'charte', 'perimetre', 'objectifs', 'contexte'],
            'pmp': ['pmp', 'plan', 'management', 'stakeholders', 'gouvernance', 'risques'],
            'functional-specs': ['spec', 'fonctionnel', 'user stories', 'us ', 'regles'],
            'tech-roadmap': ['roadmap', 'jalons', 'trimestre', 'vison'],
            'team-planning': ['planning', 'sprint', 'backlog', 'estimation']
        };
    }

    static async parseFile(file) {
        const extension = file.name.split('.').pop().toLowerCase();
        let content = '';

        try {
            if (extension === 'json') {
                content = await this.readFile(file);
                return { data: JSON.parse(content), templateId: this.detectTemplate(content, file.name) };
            } else if (extension === 'docx') {
                content = await this.readDocx(file);
            } else {
                content = await this.readFile(file);
            }

            // Intelligence: detect template first based on semantic scoring
            const templateId = this.detectTemplate(content, file.name);

            let data = {};
            if (extension === 'csv') {
                data = this.parseCSV(content);
            } else {
                data = this.smartTextParse(content);
            }

            return { data, templateId };
        } catch (e) {
            console.error("Import error:", e);
            throw new Error("Impossible de décoder le fichier. Vérifiez le format.");
        }
    }

    static readDocx(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const result = await window.mammoth.extractRawText({ arrayBuffer: e.target.result });
                    resolve(result.value);
                } catch (err) { reject(err); }
            };
            reader.readAsArrayBuffer(file);
        });
    }

    static detectTemplate(text, filename = "") {
        const normalized = (text + " " + filename).toLowerCase();
        let bestMatch = null;
        let maxScore = 0;

        Object.entries(this.TEMPLATE_WEIGHTS).forEach(([id, keywords]) => {
            let score = 0;
            keywords.forEach(kw => {
                if (normalized.includes(kw)) score++;
            });
            if (score > maxScore) {
                maxScore = score;
                bestMatch = id;
            }
        });

        return bestMatch;
    }

    static readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsText(file);
        });
    }

    static parseCSV(text) {
        const lines = text.split(/\r?\n/).filter(line => line.trim());
        if (lines.length < 2) return this.smartTextParse(text);

        const delimiter = lines[0].includes(';') ? ';' : ',';
        const rawHeaders = lines[0].split(delimiter).map(h => h.trim());
        const values = lines[1].split(delimiter).map(v => v.trim());

        const result = {};
        rawHeaders.forEach((header, index) => {
            if (header && values[index]) {
                const normalizedKey = this.normalizeKey(header);
                const mappedKey = this.FIELD_MAPPING[normalizedKey] || normalizedKey;
                result[mappedKey] = values[index];
            }
        });

        return result;
    }

    static smartTextParse(text) {
        const lines = text.split(/\r?\n/);
        const result = {};
        let currentKey = null;

        lines.forEach((line, index) => {
            const trimmed = line.trim();
            if (!trimmed) return;

            // Date Detection
            if (index < 5 && !result['date']) {
                const dateMatch = trimmed.match(/(\d{2}[/-]\d{2}[/-]\d{4}|\d{2}[/-]\d{2}[/-]\d{2})/);
                if (dateMatch) {
                    const d = dateMatch[0].split(/[/-]/);
                    if (d.length === 3) {
                        const year = d[2].length === 2 ? '20' + d[2] : d[2];
                        result['date'] = `${year}-${d[1]}-${d[0]}`;
                    }
                }
            }

            // Key-Value Detection (Line parsing)
            if (trimmed.includes(':') && trimmed.split(':')[0].length < 60) {
                const parts = trimmed.split(':');
                const rawKey = parts[0].trim();
                const value = parts.slice(1).join(':').trim();

                const normalizedKey = this.normalizeKey(rawKey);
                currentKey = this.FIELD_MAPPING[normalizedKey] || normalizedKey;

                if (value) {
                    result[currentKey] = (result[currentKey] ? result[currentKey] + '\n' : '') + value;
                }
            } else if (currentKey) {
                result[currentKey] = (result[currentKey] ? result[currentKey] + '\n' : '') + trimmed;
            }
        });

        return result;
    }

    static normalizeKey(key) {
        return key.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]/g, '_')
            .replace(/_+/g, '_')
            .trim()
            .replace(/^_+|_+$/g, '');
    }
}
