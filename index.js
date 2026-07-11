require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');
const fs = require('fs');
const path = require('path');
const { generateMustaqilIshContent, generateSlideContent } = require('./services/aiService');
const { createMustaqilIshDoc } = require('./generators/docGenerator');
const { createSlidePresentation } = require('./generators/pptGenerator');

if (!process.env.TELEGRAM_BOT_TOKEN) {
  console.error('XATOLIK: .env faylida TELEGRAM_BOT_TOKEN topilmadi.');
  process.exit(1);
}
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('XATOLIK: .env faylida ANTHROPIC_API_KEY topilmadi.');
  process.exit(1);
}

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const userState = {}; // chatId -> { mode: 'doc' | 'ppt' }

const tmpDir = path.join(__dirname, 'tmp');
if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir);

bot.start((ctx) => {
  userState[ctx.chat.id] = {};
  ctx.reply(
    'Assalomu alaykum! 👋\n\n' +
      'Men mustaqil ish va taqdimot (slayd) tayyorlab beruvchi botman.\n\n' +
      'Quyidagilardan birini tanlang:',
    Markup.keyboard([['📄 Mustaqil ish', '📊 Slayd (taqdimot)']]).resize()
  );
});

bot.hears('📄 Mustaqil ish', (ctx) => {
  userState[ctx.chat.id] = { mode: 'doc' };
  ctx.reply('Mustaqil ish mavzusini yozing (masalan: "Sun\'iy intellektning ta\'limdagi o\'rni"):');
});

bot.hears('📊 Slayd (taqdimot)', (ctx) => {
  userState[ctx.chat.id] = { mode: 'ppt' };
  ctx.reply('Taqdimot mavzusini yozing (masalan: "Iqlim o\'zgarishi va uning oqibatlari"):');
});

bot.on('text', async (ctx) => {
  const chatId = ctx.chat.id;
  const state = userState[chatId];
  const topic = ctx.message.text.trim();

  if (!state || !state.mode) {
    return ctx.reply(
      'Iltimos, avval turini tanlang.',
      Markup.keyboard([['📄 Mustaqil ish', '📊 Slayd (taqdimot)']]).resize()
    );
  }

  const waitMsg = await ctx.reply('⏳ Tayyorlanmoqda, biroz kuting (30-60 soniya)...');

  try {
    if (state.mode === 'doc') {
      const content = await generateMustaqilIshContent(topic);
      const filePath = path.join(tmpDir, `${chatId}_${Date.now()}.docx`);
      await createMustaqilIshDoc(content, filePath);
      await ctx.replyWithDocument({ source: filePath, filename: `${safeName(topic)}.docx` });
      fs.unlinkSync(filePath);
    } else {
      const content = await generateSlideContent(topic);
      const filePath = path.join(tmpDir, `${chatId}_${Date.now()}.pptx`);
      await createSlidePresentation(content, filePath);
      await ctx.replyWithDocument({ source: filePath, filename: `${safeName(topic)}.pptx` });
      fs.unlinkSync(filePath);
    }

    await ctx.reply(
      "✅ Tayyor! Yana shu turdagi mavzu yuborishingiz mumkin, yoki /start orqali turini o'zgartiring."
    );
  } catch (err) {
    console.error(err);
    await ctx.reply("❌ Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring yoki boshqa mavzu bilan sinab ko'ring.");
  } finally {
    try {
      await ctx.deleteMessage(waitMsg.message_id);
    } catch (e) {
      // xabarni o'chirib bo'lmasa, e'tiborsiz qoldiramiz
    }
  }
});

function safeName(topic) {
  return topic
    .slice(0, 50)
    .replace(/[\\/:*?"<>|]/g, '')
    .trim() || 'hujjat';
}

bot.launch();
console.log('Bot ishga tushdi...');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
