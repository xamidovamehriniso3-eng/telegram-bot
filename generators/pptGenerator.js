const PptxGenJS = require('pptxgenjs');

async function createSlidePresentation(content, outputPath) {
  const pptx = new PptxGenJS();

  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: '1F4E79' };
  titleSlide.addText(content.title || 'Taqdimot', {
    x: 0.5,
    y: 2.0,
    w: 9,
    h: 1.5,
    fontSize: 32,
    bold: true,
    color: 'FFFFFF',
    align: 'center',
  });
  if (content.subtitle) {
    titleSlide.addText(content.subtitle, {
      x: 0.5,
      y: 3.5,
      w: 9,
      h: 1,
      fontSize: 18,
      color: 'D9E2F3',
      align: 'center',
    });
  }

  (content.slides || []).forEach((slide) => {
    const s = pptx.addSlide();
    s.addText(slide.heading || '', {
      x: 0.5,
      y: 0.4,
      w: 9,
      h: 0.8,
      fontSize: 24,
      bold: true,
      color: '1F4E79',
    });
    const bulletText = (slide.bullets || []).map((b) => ({
      text: b,
      options: { bullet: true, breakLine: true },
    }));
    s.addText(bulletText, {
      x: 0.5,
      y: 1.4,
      w: 9,
      h: 5,
      fontSize: 18,
      color: '333333',
    });
  });

  await pptx.writeFile({ fileName: outputPath });
  return outputPath;
}

module.exports = { createSlidePresentation };
