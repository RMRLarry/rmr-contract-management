const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
    console.log('🚀 Starting PDF generation...');
    
    try {
        // Launch browser
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        const page = await browser.newPage();
        
        // Set viewport for consistent rendering
        await page.setViewport({
            width: 1200,
            height: 1600,
            deviceScaleFactor: 2
        });
        
        // Read the HTML file
        const htmlPath = path.join(__dirname, 'Executive-Summary-Print.html');
        const htmlContent = fs.readFileSync(htmlPath, 'utf8');
        
        // Set the HTML content
        await page.setContent(htmlContent, {
            waitUntil: 'networkidle0'
        });
        
        // Generate PDF with print-optimized settings
        const pdfPath = path.join(__dirname, 'RMR-Contract-Management-Executive-Summary.pdf');
        
        await page.pdf({
            path: pdfPath,
            format: 'Letter', // 8.5" x 11"
            margin: {
                top: '0.5in',
                right: '0.5in',
                bottom: '0.5in',
                left: '0.5in'
            },
            printBackground: true,
            preferCSSPageSize: true,
            displayHeaderFooter: false
        });
        
        await browser.close();
        
        console.log('✅ PDF generated successfully!');
        console.log(`📄 File saved as: ${pdfPath}`);
        console.log('🎯 Ready for printing on 8.5" x 11" paper');
        
        // Check if file exists and show size
        const stats = fs.statSync(pdfPath);
        const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
        console.log(`📊 File size: ${fileSizeInMB} MB`);
        
    } catch (error) {
        console.error('❌ Error generating PDF:', error);
        process.exit(1);
    }
}

// Run the PDF generation
generatePDF();
