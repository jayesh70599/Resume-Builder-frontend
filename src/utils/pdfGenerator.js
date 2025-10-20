import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function generatePdf(resumeData) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  
  // Embed fonts
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBoldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  
  const margin = 50;
  let y = height - margin;

  // Helper function to draw text and handle wrapping
  const drawWrappedText = (text, options) => {
    if(!text) return;
    const { font, size, x, maxWidth, color = rgb(0.1, 0.1, 0.1) } = options;
    const words = text.split(' ');
    let line = '';
    
    for (const word of words) {
      const testLine = line + word + ' ';
      const testWidth = font.widthOfTextAtSize(testLine, size);
      
      if (testWidth > maxWidth) {
        page.drawText(line, { x, y, font, size, color });
        y -= size * 1.5;
        line = word + ' ';
      } else {
        line = testLine;
      }
    }
    page.drawText(line, { x, y, font, size, color });
    y -= size * 1.5;
  };
  
  // --- Header ---
  const { personalInfo } = resumeData;
  page.drawText(personalInfo.name || 'Your Name', {
    x: margin,
    y: y,
    font: helveticaBoldFont,
    size: 28,
    color: rgb(0, 0.15, 0.3)
  });
  y -= 35;
  page.drawText(`${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.address}`, {
    x: margin,
    y: y,
    font: helveticaFont,
    size: 10,
    color: rgb(0.2, 0.2, 0.2)
  });
  y -= 20;
  
  // --- Line Separator ---
  page.drawLine({
    start: { x: margin, y: y },
    end: { x: width - margin, y: y },
    thickness: 1,
    color: rgb(0.8, 0.8, 0.8),
  });
  y -= 25;

  const drawSection = (title, content) => {
    if (!content || content.length === 0) return;
    
    page.drawText(title, {
      x: margin,
      y: y,
      font: helveticaBoldFont,
      size: 14,
      color: rgb(0, 0.1, 0.2)
    });
    y -= 10;
    page.drawLine({
        start: { x: margin, y: y },
        end: { x: width - margin, y: y },
        thickness: 0.5,
        color: rgb(0.8, 0.8, 0.8),
    });
    y -= 20;

    content();
    y -= 15;
  };
  
  // --- Summary Section ---
  if(resumeData.summary) {
    drawSection('Summary', () => {
      drawWrappedText(resumeData.summary, {
        font: timesRomanFont,
        size: 11,
        x: margin,
        maxWidth: width - 2 * margin
      });
    });
  }

  // --- Experience Section ---
  if(resumeData.experience?.[0]?.title) {
    drawSection('Experience', () => {
      resumeData.experience.forEach(exp => {
        page.drawText(exp.title, { x: margin, y: y, font: helveticaBoldFont, size: 11 });
        page.drawText(`${exp.startDate} - ${exp.endDate}`, {
          x: width - margin - helveticaFont.widthOfTextAtSize(`${exp.startDate} - ${exp.endDate}`, 10),
          y: y,
          font: helveticaFont,
          size: 10
        });
        y -= 15;
        page.drawText(exp.company, { x: margin, y: y, font: helveticaFont, size: 10, color: rgb(0.3, 0.3, 0.3) });
        y -= 15;
        drawWrappedText(`• ${exp.description.replace(/\n/g, '\n• ')}`, {
          font: timesRomanFont,
          size: 11,
          x: margin + 10,
          maxWidth: width - 2 * margin - 10
        });
        y -= 10;
      });
    });
  }

  // --- Projects Section ---
  if(resumeData.projects?.[0]?.name) {
    drawSection('Projects', () => {
      resumeData.projects.forEach(proj => {
        page.drawText(proj.name, { x: margin, y: y, font: helveticaBoldFont, size: 11 });
        y -= 15;
        page.drawText(proj.link, { x: margin, y: y, font: helveticaFont, size: 10, color: rgb(0.2, 0.4, 0.6) });
        y -= 15;
        drawWrappedText(`• ${proj.description.replace(/\n/g, '\n• ')}`, {
          font: timesRomanFont,
          size: 11,
          x: margin + 10,
          maxWidth: width - 2 * margin - 10
        });
        y -= 10;
      });
    });
  }

  // --- Education Section ---
  if(resumeData.education?.[0]?.school) {
    drawSection('Education', () => {
        resumeData.education.forEach(edu => {
          page.drawText(edu.school, { x: margin, y: y, font: helveticaBoldFont, size: 11 });
          page.drawText(`${edu.startDate} - ${edu.endDate}`, {
            x: width - margin - helveticaFont.widthOfTextAtSize(`${edu.startDate} - ${edu.endDate}`, 10),
            y: y,
            font: helveticaFont,
            size: 10
          });
          y-=15;
          page.drawText(edu.degree, { x: margin, y: y, font: helveticaFont, size: 10, color: rgb(0.3, 0.3, 0.3) });
          y -= 15;
      });
    });
  }

  // --- Skills Section ---
  if(resumeData.skills?.[0]) {
    drawSection('Skills', () => {
      drawWrappedText(resumeData.skills.filter(s => s).join(' | '), {
        font: timesRomanFont,
        size: 11,
        x: margin,
        maxWidth: width - 2 * margin
      });
    });
  }
  
  // --- Certifications Section ---
  if(resumeData.certifications?.[0]?.name) {
    drawSection('Certifications', () => {
      resumeData.certifications.forEach(cert => {
        drawWrappedText(`• ${cert.name} - ${cert.issuer} (${cert.date})`, {
            font: timesRomanFont,
            size: 11,
            x: margin,
            maxWidth: width - 2 * margin
        });
      });
    });
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}