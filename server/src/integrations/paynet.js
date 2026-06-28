/**
 * Paynet integratsiyasi (online + terminal naqd pul)
 * Hujjat: https://paynet.uz/developers
 * TODO: Paynet API ni ulang
 */

// TODO: .env ga qo'shing:
// PAYNET_SERVICE_ID=xxx
// PAYNET_SECRET_KEY=xxx

/**
 * Paynet orqali online to'lov yaratish
 * @param {number} orderId
 * @param {number} amountUzs
 */
async function createPaynetInvoice(orderId, amountUzs) {
  // TODO: Implement
  throw new Error('Paynet integratsiyasi hali amalga oshirilmagan (TODO)');
}

/**
 * Terminal naqd pul to'lovni tekshirish (Telegram ID orqali)
 * Foydalanuvchi terminalga Telegram ID ni kiritadi
 * @param {string} telegramId
 */
async function checkTerminalPayment(telegramId) {
  // TODO: Paynet terminaldan to'lovni confirm qilish
  throw new Error('TODO');
}

/**
 * Paynet webhook
 */
async function handlePaynetWebhook(payload) {
  // TODO: Implement
  throw new Error('TODO');
}

module.exports = { createPaynetInvoice, checkTerminalPayment, handlePaynetWebhook };
