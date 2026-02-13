/* global PptxGenJS */

export default class PptxGenerator {
    static async generate(data) {
        const pres = new PptxGenJS();

        // Title Slide
        let slide = pres.addSlide();
        slide.background = { color: 'F1F1F1' };
        slide.addText(data.templateName || 'Présentation', { x: 1, y: 1, w: '80%', h: 1, fontSize: 36, color: '363636', align: 'center' });
        slide.addText(`Généré le ${new Date().toLocaleDateString()}`, { x: 1, y: 2.5, w: '80%', fontSize: 18, color: '7F7F7F', align: 'center' });

        // Content Slide
        let slide2 = pres.addSlide();
        slide2.addText('Détails du Projet', { x: 0.5, y: 0.5, fontSize: 24, color: '363636' });

        const items = Object.entries(data)
            .filter(([key]) => !['templateName', 'generatedAt', 'sendEmail', 'format'].includes(key))
            .map(([key, value]) => {
                let text = `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`;
                let options = { fontSize: 14, color: '363636', bullet: true, breakLine: true };

                // Special handling for COPIL status
                if (data.templateName === 'Présentation COPIL' && key === 'status') {
                    if (value === 'Vert') {
                        text = `STATUS: Vert - RAS / Sous contrôle`;
                        options.color = '22c55e';
                    } else if (value === 'Jaune') {
                        text = `STATUS: Jaune - A Surveiller : risque ou alerte notifiée. Action à prendre.`;
                        options.color = 'eab308';
                    } else if (value === 'Rouge') {
                        text = `STATUS: Rouge - WARNING : Projet HORS CONTROLE. Décision à prendre rapidement.`;
                        options.color = 'ef4444';
                    }
                }

                return { text, options };
            });

        slide2.addText(items, { x: 0.5, y: 1.5, w: '90%', h: 5 });

        return await pres.write("blob");
    }
}
