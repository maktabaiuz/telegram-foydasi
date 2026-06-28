/**
 * Fragment.com integratsiyasi — Stars va Premium yetkazish
 * Hujjat: https://fragment.com/api (hozircha rasmiy API yo'q)
 * TODO: Fragment API ochilganda ulang
 */

// TODO: .env ga qo'shing:
// FRAGMENT_API_KEY=xxx
// FRAGMENT_API_URL=https://fragment.com/api

/**
 * Foydalanuvchiga Telegram Stars yuborish
 * @param {string} recipient — @username yoki Telegram ID
 * @param {number} quantity — Stars soni
 * @param {number} orderId
 */
async function sendStars(recipient, quantity, orderId) {
  // TODO: Fragment API orqali Stars yuboring
  throw new Error('Fragment Stars integratsiyasi hali amalga oshirilmagan (TODO)');
}

/**
 * Foydalanuvchiga Telegram Premium sovg'a qilish
 * @param {string} recipient
 * @param {number} months — 3, 6, 12
 * @param {number} orderId
 */
async function giftPremium(recipient, months, orderId) {
  // TODO: Fragment API orqali Premium sovg'a qiling
  throw new Error('Fragment Premium integratsiyasi hali amalga oshirilmagan (TODO)');
}

/**
 * Transfer holati
 */
async function checkTransferStatus(transferId) {
  // TODO: Implement
  throw new Error('TODO');
}

module.exports = { sendStars, giftPremium, checkTransferStatus };
