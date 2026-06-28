const path = require('path');

let db;

function getDb() {
  if (!db) throw new Error('Database not initialized');
  return db;
}

function initDatabase() {
  try {
    const Database = require('better-sqlite3');
    const dbPath = path.join(__dirname, '../../../starshop.sqlite');
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    createTables(db);
    console.log('[DB] Using better-sqlite3 at', dbPath);
  } catch (err) {
    console.warn('[DB] better-sqlite3 failed, falling back to JSON store:', err.message);
    db = createJsonStore();
    createTables(db);
  }
  return db;
}

function createTables(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      telegram_id TEXT UNIQUE NOT NULL,
      first_name TEXT,
      last_name TEXT,
      username TEXT,
      language_code TEXT DEFAULT 'uz',
      referral_code TEXT UNIQUE,
      referred_by TEXT,
      bonus_stars INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('stars', 'premium')),
      recipient TEXT NOT NULL,
      quantity INTEGER,
      duration_months INTEGER,
      amount_uzs INTEGER NOT NULL,
      status TEXT DEFAULT 'CREATED' CHECK(status IN ('CREATED','PAID','DELIVERED','FAILED','CANCELLED')),
      payment_method TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      provider TEXT NOT NULL,
      provider_txn_id TEXT,
      amount INTEGER NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (order_id) REFERENCES orders(id)
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('topup','payment','bonus','refund')),
      amount INTEGER NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS referrals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      referrer_id INTEGER NOT NULL,
      referred_id INTEGER NOT NULL,
      bonus_awarded INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (referrer_id) REFERENCES users(id),
      FOREIGN KEY (referred_id) REFERENCES users(id)
    );
  `);
}

// Minimal JSON store fallback (same API surface as better-sqlite3)
function createJsonStore() {
  const fs = require('fs');
  const dbPath = path.join(__dirname, '../../../starshop-data.json');

  let data = { users: [], orders: [], payments: [], transactions: [], referrals: [], _seq: {} };
  if (fs.existsSync(dbPath)) {
    try { data = JSON.parse(fs.readFileSync(dbPath, 'utf8')); } catch (_) {}
  }

  const save = () => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

  const nextId = (table) => {
    data._seq[table] = (data._seq[table] || 0) + 1;
    save();
    return data._seq[table];
  };

  return {
    pragma: () => {},
    exec: () => {},
    prepare: (sql) => {
      return {
        run: (...args) => {
          const table = detectTable(sql);
          if (!table) return { lastInsertRowid: 0, changes: 0 };
          if (sql.trim().toUpperCase().startsWith('INSERT')) {
            const id = nextId(table);
            const row = buildRow(sql, args, id);
            data[table].push(row);
            save();
            return { lastInsertRowid: id, changes: 1 };
          }
          if (sql.trim().toUpperCase().startsWith('UPDATE')) {
            const changed = applyUpdate(data[table], sql, args);
            save();
            return { changes: changed };
          }
          return { changes: 0 };
        },
        get: (...args) => {
          const table = detectTable(sql);
          if (!table) return undefined;
          return data[table].find(r => matchRow(r, sql, args));
        },
        all: (...args) => {
          const table = detectTable(sql);
          if (!table) return [];
          return data[table].filter(r => matchRow(r, sql, args));
        }
      };
    }
  };

  function detectTable(sql) {
    const m = sql.match(/(?:FROM|INTO|UPDATE)\s+(\w+)/i);
    return m ? m[1] : null;
  }

  function buildRow(sql, args, id) {
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    // Simple row builder - returns generic row with id
    return { id, _args: args, created_at: now, updated_at: now };
  }

  function matchRow(row, sql, args) {
    if (!args || args.length === 0) return true;
    // Basic: match first arg against id or telegram_id
    if (args[0] && row.id == args[0]) return true;
    if (args[0] && row.telegram_id == args[0]) return true;
    return false;
  }

  function applyUpdate(rows, sql, args) {
    const idArg = args[args.length - 1];
    let changed = 0;
    rows.forEach(r => {
      if (r.id == idArg) { r.updated_at = new Date().toISOString(); changed++; }
    });
    return changed;
  }
}

module.exports = { initDatabase, getDb };
