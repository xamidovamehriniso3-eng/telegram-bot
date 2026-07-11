const { Document, Packer, Paragraph, HeadingLevel, AlignmentType } = require('docx');
const fs = require('fs');

function addParagraphs(children, text) {
  text
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
    .forEach((p) => {
      children.push(new Paragraph({ text: p, spacing: { after: 200 } }));
    });
}

async function createMustaqilIshDoc(content, outputPath) {
  const children = [];

  children.push(
    new Paragraph({
      text: content.title,
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    })
  );

  children.push(
    new Paragraph({
      text: 'Kirish',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 200, after: 200 },
    })
  );
  addParagraphs(children, content.introduction || '');

  (content.sections || []).forEach((section) => {
    children.push(
      new Paragraph({
        text: section.heading,
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 300, after: 200 },
      })
    );
    addParagraphs(children, section.content || '');
  });

  children.push(
    new Paragraph({
      text: 'Xulosa',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 300, after: 200 },
    })
  );
  addParagraphs(children, content.conclusion || '');

  if (content.references && content.references.length) {
    children.push(
      new Paragraph({
        text: 'Foydalanilgan adabiyotlar',
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 300, after: 200 },
      })
    );
    content.references.forEach((ref, i) => {
      children.push(new Paragraph({ text: `${i + 1}. ${ref}`, spacing: { after: 100 } }));
    });
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  return outputPath;
}

module.exports = { createMustaqilIshDoc };
