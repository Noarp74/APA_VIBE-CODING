export default class PdfGenerator {
    static async generate(data) {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Title
        doc.setFontSize(22);
        doc.setTextColor(15, 23, 42); // --bg-dark approximate
        doc.text(data.templateName, 20, 30);

        // Project Name
        doc.setFontSize(14);
        doc.setTextColor(56, 189, 248); // --primary
        doc.text(`Projet: ${data.project_name || 'N/A'}`, 20, 45);

        // Date
        doc.setFontSize(10);
        doc.setTextColor(148, 163, 184); // --text-muted
        doc.text(`Généré le: ${new Date().toLocaleDateString()}`, 20, 55);

        doc.setLineWidth(0.5);
        doc.setDrawColor(226, 232, 240);
        doc.line(20, 60, 190, 60);

        // Content
        let yPos = 75;
        doc.setFontSize(12);
        doc.setTextColor(15, 23, 42);

        const excludedFields = ['templateId', 'templateName', 'format', 'project_name', 'sendEmail'];

        Object.entries(data).forEach(([key, value]) => {
            if (!excludedFields.includes(key) && value) {
                const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');

                // Label
                doc.setFont("helvetica", "bold");
                doc.text(`${label}:`, 20, yPos);

                // Value (handling multiline)
                doc.setFont("helvetica", "normal");
                const splitText = doc.splitTextToSize(String(value), 160);
                doc.text(splitText, 25, yPos + 7);

                yPos += (splitText.length * 7) + 15;

                // Check page overflow
                if (yPos > 270) {
                    doc.addPage();
                    yPos = 30;
                }
            }
        });

        return doc.output('blob');
    }
}
