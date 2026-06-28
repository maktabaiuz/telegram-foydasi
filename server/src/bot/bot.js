const { Telegraf, Markup } = require('telegraf');

let bot;

function startBot() {
  const token = process.env.BOT_TOKEN;
  if (!token) throw new Error('BOT_TOKEN .env faylida topilmadi');

  bot = new Telegraf(token);

  bot.start(async (ctx) => {
    const user = ctx.from;
    const firstName = user.first_name || 'Foydalanuvchi';
    const webAppUrl = process.env.WEBAPP_URL || 'http://localhost:5173';

    const welcomeText =
      `⭐ Assalomu alaykum, ${firstName}!\n\n` +
      `*StarShop* — Telegram Stars va Premium sotib olish xizmati.\n\n` +
      `🎁 Stars — do'stlaringizga yuborish va kanallarga yordam berish uchun\n` +
      `💎 Premium — Telegram imkoniyatlarini kengaytirish uchun\n\n` +
      `💳 O'zbekistonning barcha to'lov tizimlari qabul qilinadi:\n` +
      `Paynet · Click · Payme · Uzum · Alif\n\n` +
      `👇 Ilovani oching va xarid qilishni boshlang!`;

    await ctx.replyWithMarkdown(welcomeText,
      Markup.inlineKeyboard([
        [Markup.button.webApp('🚀 Ilovani ochish', webAppUrl)],
        [
          Markup.button.url('📢 Kanal', 'https://t.me/starshop_uz'),
          Markup.button.url('💬 Yordam', 'https://t.me/starshop_support')
        ]
      ])
    );
  });

  bot.command('help', async (ctx) => {
    await ctx.reply(
      '📌 *Yordam*\n\n' +
      '• /start — Boshlash\n' +
      '• Ilovani oching → Stars yoki Premium tanlang → To\'lov qiling\n\n' +
      '📞 Muammo bo\'lsa: @starshop_support',
      { parse_mode: 'Markdown' }
    );
  });

  bot.catch((err, ctx) => {
    console.error(`[BOT ERROR] Update ${ctx.updateType}:`, err.message);
  });

  // Launch with polling
  bot.launch().then(() => {
    console.log('[BOT] Polling started. Bot username:', bot.botInfo?.username);
  }).catch(err => {
    console.error('[BOT] Launch failed:', err.message);
  });

  // Graceful stop
  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));
}

module.exports = { startBot };
