const Anthropic = require('@anthropic-ai/sdk');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function extractJson(text) {
  const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(cleaned);
}

async function generateMustaqilIshContent(topic) {
  const prompt = [
    'Sen talaba uchun "mustaqil ish" (kurs ishi / independent work) mavzusida',
    'professional hujjat matnini tayyorlaysan.',
    '',
    `Mavzu: "${topic}"`,
    '',
    'Quyidagi JSON formatida javob ber. Boshqa hech qanday matn, izoh yoki',
    'markdown belgilar qo\'shma - faqat sof JSON qaytar:',
    '',
    '{',
    '  "title": "Hujjat sarlavhasi",',
    '  "introduction": "Kirish qismi (2-3 paragraf, \\n bilan ajratilgan)",',
    '  "sections": [',
    '    {"heading": "Bo\'lim nomi", "content": "Bo\'lim matni (3-5 paragraf, \\n bilan ajratilgan)"}',
    '  ],',
    '  "conclusion": "Xulosa qismi (1-2 paragraf)",',
    '  "references": ["Manba 1", "Manba 2", "Manba 3"]',
    '}',
    '',
    'Kamida 4-5 ta bo\'lim (sections) bo\'lsin. Matn o\'zbek tilida, ilmiy-uslubda,',
    'aniq va tushunarli bo\'lsin.',
  ].join('\n');

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 4096,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = response.content.find((b) => b.type === 'text').text;
  return extractJson(text);
}

async function generateSlideContent(topic) {
  const prompt = [
    'Sen talaba uchun taqdimot (prezentatsiya) slaydlari matnini tayyorlaysan.',
    '',
    `Mavzu: "${topic}"`,
    '',
    'Quyidagi JSON formatida javob ber. Boshqa hech qanday matn, izoh yoki',
    'markdown belgilar qo\'shma - faqat sof JSON qaytar:',
    '',
    '{',
    '  "title": "Taqdimot sarlavhasi",',
    '  "subtitle": "Qisqa tavsif",',
    '  "slides": [',
    '    {"heading": "Slayd sarlavhasi", "bullets": ["Fikr 1", "Fikr 2", "Fikr 3"]}',
    '  ]',
    '}',
    '',
    'Kamida 8-10 ta slayd bo\'lsin (kirish, asosiy qism, xulosa slaydlari bilan',
    'birga). Har bir slaydda 3-5 ta bullet point bo\'lsin. Matn o\'zbek tilida bo\'lsin.',
  ].join('\n');

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 4096,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = response.content.find((b) => b.type === 'text').text;
  return extractJson(text);
}

module.exports = { generateMustaqilIshContent, generateSlideContent };
