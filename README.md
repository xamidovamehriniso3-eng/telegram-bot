# Mustaqil Ish / Slayd Tayyorlovchi Telegram Bot

Bu bot foydalanuvchi yuborgan mavzu asosida AI yordamida:
- **Mustaqil ish** (Word, .docx) — kirish, bo'limlar, xulosa, adabiyotlar bilan
- **Slayd taqdimoti** (PowerPoint, .pptx) — sarlavha slaydi + 8-10 ta mazmunli slayd

tayyorlab beradi.

## 1. Talablar

- [Node.js](https://nodejs.org) 18 yoki undan yuqori versiya
- Telegram bot tokeni (BotFather'dan)
- Anthropic API kaliti (https://console.anthropic.com)

## 2. O'rnatish

```bash
cd telegram-bot
npm install
```

## 3. Sozlash

`.env.example` faylidan nusxa oling va nomini `.env` ga o'zgartiring:

```bash
cp .env.example .env
```

`.env` faylini oching va quyidagilarni to'ldiring:

```
TELEGRAM_BOT_TOKEN=BotFather_dan_olgan_tokeningiz
ANTHROPIC_API_KEY=Anthropic_console_dan_olgan_api_key
```

### Telegram tokenini olish (agar hali yo'q bo'lsa)
1. Telegram'da **@BotFather** ga yozing
2. `/newbot` buyrug'ini yuboring
3. Bot uchun nom va username bering
4. BotFather sizga token beradi — shuni `.env` ga qo'ying

### Anthropic API kalitini olish
1. https://console.anthropic.com saytiga kiring
2. **API Keys** bo'limidan yangi kalit yarating
3. Kalitni `.env` ga qo'ying

## 4. Botni ishga tushirish

```bash
npm start
```

Konsolda `Bot ishga tushdi...` deb chiqsa — bot ishlayapti. Endi Telegram'da botingizga o'ting va `/start` bosing.

## 5. Botdan foydalanish

1. `/start` — asosiy menyu chiqadi
2. **📄 Mustaqil ish** yoki **📊 Slayd (taqdimot)** ni tanlang
3. Mavzuni yozib yuboring (masalan: "Sun'iy intellekt va uning kelajagi")
4. 30-60 soniyada AI matnni tayyorlaydi va sizga tayyor faylni yuboradi

## 6. Loyiha tuzilishi

```
telegram-bot/
├── index.js                  # Asosiy bot fayli
├── services/
│   └── aiService.js          # Claude API orqali kontent generatsiya
├── generators/
│   ├── docGenerator.js       # Word (.docx) yaratish
│   └── pptGenerator.js       # PowerPoint (.pptx) yaratish
├── .env.example
├── package.json
└── README.md
```

## 7. Serverda doimiy ishlatish (ixtiyoriy)

Botni kompyuteringiz o'chganda ham ishlashi uchun VPS (masalan DigitalOcean, Timeweb) yoki
`pm2` kabi process manager ishlatishingiz mumkin:

```bash
npm install -g pm2
pm2 start index.js --name mustaqil-ish-bot
pm2 save
```

## 8. Xarajatlar haqida eslatma

Har bir hujjat/slayd generatsiyasi Anthropic API orqali chaqiriladi va bu ozgina
xarajat talab qiladi (odatda bir necha sentdan kam). Anthropic konsolida
limit/billing sozlamalarini tekshirib qo'yish tavsiya etiladi.
