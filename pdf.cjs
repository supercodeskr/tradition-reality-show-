const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        
        // Load the HTML file
        const filePath = 'file:///' + path.resolve('quotation.html').replace(/\\/g, '/');
        await page.goto(filePath, {waitUntil: 'load'});
        
        // Generate PDF
        await page.pdf({
            path: 'Quotation_Digital_Anchor_Force.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0px',
                bottom: '0px',
                left: '0px',
                right: '0px'
            }
        });
        
        await browser.close();
        console.log('PDF generated successfully');
    } catch (error) {
        console.error('Error generating PDF:', error);
    }
})();
