import 'server-only';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';

const DB_PATH = path.resolve(process.cwd(), process.env.DATABASE_PATH || './data/mahoor.db');

declare global {
  // eslint-disable-next-line no-var
  var __mahoorDb: Database.Database | undefined;
}

function createSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      name_ar TEXT NOT NULL DEFAULT '',
      division_slug TEXT NOT NULL,
      family TEXT NOT NULL DEFAULT '',
      family_ar TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'shop',
      featured INTEGER NOT NULL DEFAULT 0,
      images TEXT NOT NULL DEFAULT '[]',
      short TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '[]',
      characteristics TEXT NOT NULL DEFAULT '[]',
      forms TEXT NOT NULL DEFAULT '[]',
      processing TEXT NOT NULL DEFAULT '',
      applications TEXT NOT NULL DEFAULT '[]',
      packaging TEXT NOT NULL DEFAULT '',
      origin TEXT NOT NULL DEFAULT '',
      storage TEXT NOT NULL DEFAULT '',
      shelf_life TEXT NOT NULL DEFAULT '',
      quality TEXT NOT NULL DEFAULT '',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      short_ar TEXT NOT NULL DEFAULT '',
      body_ar TEXT NOT NULL DEFAULT '[]',
      forms_ar TEXT NOT NULL DEFAULT '[]',
      applications_ar TEXT NOT NULL DEFAULT '[]',
      packaging_ar TEXT NOT NULL DEFAULT '',
      origin_ar TEXT NOT NULL DEFAULT '',
      storage_ar TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS insights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL DEFAULT '',
      title TEXT NOT NULL,
      title_ar TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      excerpt_ar TEXT NOT NULL DEFAULT '',
      cover TEXT NOT NULL DEFAULT '',
      read_time TEXT NOT NULL DEFAULT '4 min read',
      date TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '[]',
      body_ar TEXT NOT NULL DEFAULT '[]',
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      title_ar TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      excerpt_ar TEXT NOT NULL DEFAULT '',
      hero_image TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '[]',
      body_ar TEXT NOT NULL DEFAULT '[]',
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS rfqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ref TEXT NOT NULL UNIQUE,
      company TEXT NOT NULL DEFAULT '',
      contact_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      destination_port TEXT NOT NULL DEFAULT '',
      incoterm TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS rfq_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rfq_id INTEGER NOT NULL REFERENCES rfqs(id) ON DELETE CASCADE,
      product_slug TEXT NOT NULL,
      product_name TEXT NOT NULL,
      quantity TEXT NOT NULL DEFAULT '',
      packaging TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT 'Administrator',
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_products_division ON products(division_slug);
    CREATE INDEX IF NOT EXISTS idx_products_published ON products(published);
    CREATE INDEX IF NOT EXISTS idx_rfq_items_rfq ON rfq_items(rfq_id);
  `);
}

function seedIfEmpty(db: Database.Database) {
  const productCount = (db.prepare('SELECT COUNT(*) AS n FROM products').get() as { n: number }).n;
  if (productCount === 0) {
    const seedPath = path.join(process.cwd(), 'data', 'seed.json');
    const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8')) as {
      products: Record<string, unknown>[];
      insights: Record<string, unknown>[];
    };
    const insertProduct = db.prepare(`
      INSERT INTO products (
        slug, name, name_ar, division_slug, family, family_ar, source, featured, images,
        short, body, characteristics, forms, processing, applications, packaging, origin, storage,
        shelf_life, quality, seo_title, seo_description, short_ar, body_ar, forms_ar, applications_ar, packaging_ar, origin_ar,
        storage_ar, sort_order, published
      ) VALUES (
        @slug, @name, @nameAr, @divisionSlug, @family, @familyAr, @source, @featured, @images,
        @short, @body, @characteristics, @forms, @processing, @applications, @packaging, @origin, @storage,
        @shelfLife, @quality, @seoTitle, @seoDescription, @shortAr, @bodyAr, @formsAr, @applicationsAr, @packagingAr, @originAr,
        @storageAr, @sortOrder, 1
      )
    `);
    const tx = db.transaction((rows: Record<string, unknown>[]) => {
      rows.forEach((p, i) => {
        insertProduct.run({
          ...p,
          featured: p.featured ? 1 : 0,
          images: JSON.stringify(p.images ?? []),
          body: JSON.stringify(p.body ?? []),
          characteristics: JSON.stringify(p.characteristics ?? []),
          forms: JSON.stringify(p.forms ?? []),
          applications: JSON.stringify(p.applications ?? []),
          bodyAr: JSON.stringify(p.bodyAr ?? []),
          formsAr: JSON.stringify(p.formsAr ?? []),
          applicationsAr: JSON.stringify(p.applicationsAr ?? []),
          seoTitle: p.seoTitle ?? '',
          seoDescription: p.seoDescription ?? '',
          sortOrder: i + 1,
        });
      });
    });
    tx(seed.products);

    const insertInsight = db.prepare(`
      INSERT INTO insights (slug, category, title, title_ar, excerpt, excerpt_ar, cover, read_time, date, body, body_ar, published)
      VALUES (@slug, @category, @title, @titleAr, @excerpt, @excerptAr, @cover, @readTime, @date, @body, @bodyAr, 1)
    `);
    seed.insights.forEach((n) => {
      insertInsight.run({
        ...n,
        body: JSON.stringify(n.body ?? []),
        bodyAr: JSON.stringify(n.bodyAr ?? []),
      });
    });
  }

  const insightCount = (db.prepare('SELECT COUNT(*) AS n FROM insights').get() as { n: number }).n;
  if (insightCount === 0) {
    const seed = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'seed.json'), 'utf8')) as {
      insights: Record<string, unknown>[];
    };
    const insertInsight = db.prepare(`
      INSERT INTO insights (slug, category, title, title_ar, excerpt, excerpt_ar, cover, read_time, date, body, body_ar, published)
      VALUES (@slug, @category, @title, @titleAr, @excerpt, @excerptAr, @cover, @readTime, @date, @body, @bodyAr, 1)
    `);
    seed.insights.forEach((n) => {
      insertInsight.run({ ...n, body: JSON.stringify(n.body ?? []), bodyAr: JSON.stringify(n.bodyAr ?? []) });
    });
  }

  const pageCount = (db.prepare('SELECT COUNT(*) AS n FROM pages').get() as { n: number }).n;
  if (pageCount === 0) {
    const pages = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'pages.json'), 'utf8')) as Record<string, unknown>[];
    const insertPage = db.prepare(`
      INSERT INTO pages (slug, title, title_ar, excerpt, excerpt_ar, hero_image, body, body_ar, published)
      VALUES (@slug, @title, @titleAr, @excerpt, @excerptAr, @heroImage, @body, @bodyAr, 1)
    `);
    pages.forEach((p) =>
      insertPage.run({
        ...p,
        body: JSON.stringify(p.body ?? []),
        bodyAr: JSON.stringify(p.bodyAr ?? []),
      }),
    );
  }

  const userCount = (db.prepare('SELECT COUNT(*) AS n FROM users').get() as { n: number }).n;
  if (userCount === 0) {
    const email = process.env.ADMIN_EMAIL || 'admin@mahoorfood.com';
    const password = process.env.ADMIN_PASSWORD || 'ChangeMe-Mahoor-2026!';
    db.prepare('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)').run(
      email.toLowerCase(),
      bcrypt.hashSync(password, 10),
      'Mahoor Admin',
    );
  }
}

export function getDb(): Database.Database {
  if (globalThis.__mahoorDb) return globalThis.__mahoorDb;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  createSchema(db);
  seedIfEmpty(db);
  globalThis.__mahoorDb = db;
  return db;
}

export function resetDbForTests() {
  globalThis.__mahoorDb?.close();
  globalThis.__mahoorDb = undefined;
}

