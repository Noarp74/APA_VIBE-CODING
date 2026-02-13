export const templates = [
    {
        id: 'note-cadrage',
        name: 'Note de Cadrage',
        category: 'Project Management',
        format: 'docx', // Default
        formats: ['docx', 'pdf'], // Supported formats
        icon: 'file-text',
        description: 'Document initial définissant le projet.',
        fields: [
            { name: 'project_name', label: 'Nom du Projet', type: 'text', required: true },
            { name: 'manager', label: 'Chef de Projet', type: 'text' },
            { name: 'context', label: 'Contexte', type: 'textarea' },
            { name: 'objectives', label: 'Objectifs', type: 'textarea' },
            { name: 'scope', label: 'Périmètre', type: 'textarea' },
            { name: 'risks', label: 'Risques Principaux', type: 'textarea' },
            { name: 'deadline', label: 'Date Cible', type: 'date' }
        ]
    },
    {
        id: 'pmp',
        name: 'Plan de Management',
        category: 'Project Management',
        format: 'docx',
        formats: ['docx'],
        icon: 'briefcase',
        description: 'Gouvernance, Qualité et Communication.',
        fields: [
            { name: 'project_name', label: 'Nom du Projet', type: 'text', required: true },
            { name: 'governance', label: 'Structure de Gouvernance', type: 'textarea' },
            { name: 'communication', label: 'Plan de Communication', type: 'textarea' },
            { name: 'quality', label: 'Démarche Qualité', type: 'textarea' }
        ]
    },
    {
        id: 'meeting-minutes',
        name: 'Compte-Rendu de Réunion',
        category: 'Communication',
        format: 'docx',
        formats: ['docx', 'pdf'],
        icon: 'users',
        description: 'Récapitulatif des décisions et actions.',
        fields: [
            { name: 'project_name', label: 'Nom du Projet', type: 'text', required: true },
            { name: 'date', label: 'Date de Réunion', type: 'date' },
            { name: 'attendees', label: 'Participants', type: 'textarea' },
            { name: 'decisions', label: 'Décisions Prises', type: 'textarea' },
            { name: 'actions', label: 'Actions à Suivre', type: 'textarea' }
        ]
    },
    {
        id: 'functional-specs',
        name: 'Spécifications Fonctionnelles',
        category: 'Engineering',
        format: 'docx',
        formats: ['docx', 'pdf'],
        icon: 'layers',
        description: 'Description détaillée des fonctionnalités.',
        fields: [
            { name: 'project_name', label: 'Nom du Projet', type: 'text', required: true },
            { name: 'feature_name', label: 'Nom de la Fonctionnalité', type: 'text' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'user_stories', label: 'User Stories', type: 'textarea' },
            { name: 'constraints', label: 'Contraintes Techniques', type: 'textarea' }
        ]
    },
    {
        id: 'copil-pres',
        name: 'Présentation COPIL',
        category: 'Communication',
        format: 'pptx',
        formats: ['pptx'],
        icon: 'monitor',
        description: 'Slides pour le Comité de Pilotage.',
        fields: [
            { name: 'project_name', label: 'Nom du Projet', type: 'text', required: true },
            { name: 'date', label: 'Date du COPIL', type: 'date' },
            { name: 'status', label: 'Météo du Projet', type: 'select', options: ['Vert', 'Jaune', 'Rouge'] },
            { name: 'highlights', label: 'Faits Marquants', type: 'textarea' },
            { name: 'next_steps', label: 'Prochaines Étapes', type: 'textarea' }
        ]
    },
    {
        id: 'tech-roadmap',
        name: 'Roadmap Technique',
        category: 'Engineering',
        format: 'pptx',
        formats: ['pptx', 'pdf'],
        icon: 'map',
        description: 'Planning visuel et jalons techniques.',
        fields: [
            { name: 'project_name', label: 'Nom du Projet', type: 'text' },
            { name: 'milestones', label: 'Jalons (séparés par virgule)', type: 'textarea' }
        ]
    },
    {
        id: 'team-planning',
        name: 'Team Planning',
        category: 'Management',
        format: 'xlsx',
        formats: ['xlsx'],
        icon: 'calendar',
        description: 'Tableau de suivi des tâches par ressource.',
        fields: [
            { name: 'team_name', label: 'Nom de l\'équipe', type: 'text' },
            { name: 'sprint', label: 'Sprint / Période', type: 'text' },
            { name: 'tasks', label: 'Liste des Tâches (JSON ou CSV)', type: 'textarea', placeholder: 'Tâche 1, Ressource A, Statut...' }
        ]
    }
];

export default {
    getTemplates: () => templates,
    getTemplateById: (id) => templates.find(t => t.id === id)
};
