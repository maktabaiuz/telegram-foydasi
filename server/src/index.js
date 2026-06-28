require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });

const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./db/database');
const { startBot } = require('./bot/bot');
const apiRoutes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: '*' }));
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// API routes
app.use('/api', apiRoutes);

// 404 handler
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Error handler
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

async function main() {
  try {
    initDatabase();
    console.log('[DB] SQLite database initialized');

    startBot();
    console.log('[BOT] Telegram bot started');

    app.listen(PORT, () => {
      console.log(`[SERVER] Running on http://localhost:${PORT}`);
      console.log(`[WEBAPP] Mini App URL: ${process.env.WEBAPP_URL}`);
    });
  } catch (err) {
    console.error('[FATAL]', err);
    process.exit(1);
  }
}

main();
