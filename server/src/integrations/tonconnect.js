/**
 * TON Connect integratsiyasi — custodial bo'lmagan hamyon
 * Hujjat: https://docs.ton.org/develop/dapps/ton-connect/overview
 * TODO: TON Connect server-side tekshiruvni ulang
 */

// TODO: .env ga qo'shing:
// TON_ENDPOINT=https://toncenter.com/api/v2
// TON_API_KEY=xxx

/**
 * TON Connect payloadi yaratish (deeplink uchun)
 * @param {number} amountNano — TON nano (1 TON = 1e9 nano)
 * @param {string} toAddress — bizning hamyon manzilimiz
 * @param {string} comment — order ID yoki eslatma
 */
async function createTonPayload(amountNano, toAddress, comment) {
  // TODO: ton-core yordamida to'lov payloadini yarating
  throw new Error('TON Connect integratsiyasi hali amalga oshirilmagan (TODO)');
}

/**
 * Blockchain'da to'lovni tekshirish
 * @param {string} txHash
 */
async function verifyTonTransaction(txHash) {
  // TODO: TonCenter API dan txHash orqali to'lovni tasdiqlang
  throw new Error('TODO');
}

/**
 * USDT (Jetton) to'lovni tekshirish (TEP-74)
 */
async function verifyUsdtPayment(txHash, expectedAmount) {
  // TODO: Jetton transfer event ni tekshiring
  throw new Error('TODO');
}

module.exports = { createTonPayload, verifyTonTransaction, verifyUsdtPayment };
