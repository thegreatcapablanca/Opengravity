require('dotenv').config();
const { Telegraf } = require('telegraf');

// Verify token exists
const botToken = process.env.TELEGRAM_BOT_TOKEN;
if (!botToken) {
  console.error("Error: TELEGRAM_BOT_TOKEN is missing in the environment variables.");
  process.exit(1);
}

// Initialize the Telegram bot
const bot = new Telegraf(botToken);

// Basic command handling
bot.start((ctx) => {
  ctx.reply('¡Hola! Soy OpenGravity, tu asistente personal. ¿En qué te puedo ayudar hoy? 🚀');
});

bot.help((ctx) => {
  ctx.reply('Puedes enviarme mensajes de texto o notas de voz y te asistiré.');
});

// Echo testing
bot.on('text', (ctx) => {
  // En el futuro, aquí conectaremos con Groq / OpenRouter
  ctx.reply('Recibido: ' + ctx.message.text);
});

// Start the bot
bot.launch().then(() => {
  console.log('🤖 OpenGravity bot is running...');
}).catch((err) => {
  console.error('Failed to launch bot:', err);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
