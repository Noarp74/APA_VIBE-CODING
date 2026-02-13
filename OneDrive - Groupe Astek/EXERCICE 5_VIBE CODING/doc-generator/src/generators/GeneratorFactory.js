import DocxGenerator from './DocxGenerator.js';
import PptxGenerator from './PptxGenerator.js';
import ExcelGenerator from './ExcelGenerator.js';
import PdfGenerator from './PdfGenerator.js';

export default class GeneratorFactory {
    static async generate(format, data) {
        console.log(`Generating ${format.toUpperCase()} with data:`, data);

        let fileBlob = null;
        let fileName = `${data.templateName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.${format}`;

        switch (format) {
            case 'pdf':
                fileBlob = await PdfGenerator.generate(data);
                break;
            case 'docx':
                fileBlob = await DocxGenerator.generate(data);
                break;
            case 'pptx':
                fileBlob = await PptxGenerator.generate(data);
                break;
            case 'xlsx':
                fileBlob = await ExcelGenerator.generate(data);
                break;
            default:
                throw new Error(`Format ${format} non supporté.`);
        }

        if (fileBlob) {
            // Trigger download
            const url = window.URL.createObjectURL(fileBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);

            // Track History
            this.addToHistory({
                fileName,
                templateName: data.templateName,
                format: data.format,
                projectName: data.project_name || 'Sans Nom',
                date: new Date().toLocaleString()
            });

            // Handle Email
            if (data.sendEmail) {
                this.sendEmail(data, fileName);
            }
        }
    }

    static addToHistory(entry) {
        const history = JSON.parse(localStorage.getItem('vdocs_history') || '[]');
        history.unshift(entry);
        localStorage.setItem('vdocs_history', JSON.stringify(history.slice(0, 10))); // Keep last 10
    }

    static sendEmail(data, fileName) {
        // Updated email logic as per AGENTS.md requirements
        const recipient = "apalatchi@outlook.fr";
        const fromEmail = "arnaudpalatchi@gmail.com";

        const subject = encodeURIComponent(`Document VibeDocs: ${data.templateName}`);
        const body = encodeURIComponent(
            `Bonjour,\n\n` +
            `Le document "${data.templateName}" pour le projet "${data.project_name || 'Sans Nom'}" a été généré avec succès.\n\n` +
            `Détails du fichier :\n- Nom : ${fileName}\n- Format : ${data.format.toUpperCase()}\n\n` +
            `Note : Le fichier a été téléchargé sur votre poste. Cette notification provient de la base documentaire (Contexte : ${fromEmail}).`
        );

        // Open mail client
        const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;
        window.open(mailtoLink, '_blank');
    }
}
