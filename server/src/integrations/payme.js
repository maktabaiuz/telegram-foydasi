/**
 * Payme integratsiyasi
 * Hujjat: https://developer.help.paycom.uz/
 * TODO: Payme Merchant API ni ulang
 */

// TODO: Payme Merchant ID va Secret Key ni .env ga qo'shing
// PAYME_MERCHANT_ID=xxx
// PAYME_SECRET_KEY=xxx

/**
 * To'lov invoice yaratish
 * @param {number} orderId
 * @param {number} amountUzs
 * @returns {Promise<{payment_url: string, transaction_id: string}>}
 */
async function createPaymeInvoice(orderId, amountUzs) {
  // TODO: Payme API ga so'rov yuboring
  // const response = await fetch('https://checkout.paycom.uz/api', { ... });
  throw new Error('Payme integratsiyasi hali amalga oshirilmagan (TODO)');
}

/**
 * To'lov holatini tekshirish
 * @param {string} transactionId
 */
async function checkPaymeStatus(transactionId) {
  // TODO: Implement
  throw new Error('TODO');
}

/**
 * Payme webhook handler
 * @param {object} payload
 */
async function handlePaymeWebhook(payload) {
  // TODO: Implement webhook signature verify + order update
  throw new Error('TODO');
}

module.exports = { createPaymeInvoice, checkPaymeStatus, handlePaymeWebhook };
