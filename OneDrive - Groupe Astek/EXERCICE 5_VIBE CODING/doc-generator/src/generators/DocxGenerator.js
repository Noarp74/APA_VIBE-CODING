export default class DocxGenerator {
    static async generate(data) {
        const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType } = window.docx;
        const doc = new Document({
            sections: [{
                properties: {},
                children: [
                    new Paragraph({
                        text: data.templateName || 'Document',
                        heading: HeadingLevel.TITLE,
                        spacing: { after: 200 }
                    }),
                    new Paragraph({
                        text: `Généré le: ${new Date().toLocaleString()}`,
                        spacing: { after: 400 }
                    }),

                    // Dynamic fields
                    ...Object.entries(data).map(([key, value]) => {
                        if (key === 'templateName' || key === 'generatedAt' || key === 'sendEmail') return null;

                        return [
                            new Paragraph({
                                text: key.charAt(0).toUpperCase() + key.slice(1) + ":",
                                heading: HeadingLevel.HEADING_3,
                                spacing: { before: 200 }
                            }),
                            new Paragraph({
                                text: value ? value.toString() : "N/A",
                                spacing: { after: 100 }
                            })
                        ];
                    }).flat().filter(Boolean)
                ]
            }]
        });

        return await Packer.toBlob(doc);
    }
}
