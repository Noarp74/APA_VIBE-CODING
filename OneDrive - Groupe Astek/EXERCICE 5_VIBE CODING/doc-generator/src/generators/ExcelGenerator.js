/* global ExcelJS */

export default class ExcelGenerator {
    static async generate(data) {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Données');

        sheet.columns = [
            { header: 'Champ', key: 'key', width: 30 },
            { header: 'Valeur', key: 'value', width: 50 }
        ];

        // Add title
        sheet.addRow(['Document', data.templateName || 'Rapport']);
        sheet.addRow(['Date', new Date().toLocaleString()]);
        sheet.addRow([]); // spacer

        // Add Data
        Object.entries(data).forEach(([key, value]) => {
            if (!['templateName', 'generatedAt', 'sendEmail'].includes(key)) {
                sheet.addRow([key, value]);
            }
        });

        // Style header
        sheet.getRow(1).font = { bold: true };

        const buffer = await workbook.xlsx.writeBuffer();
        return new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    }
}
