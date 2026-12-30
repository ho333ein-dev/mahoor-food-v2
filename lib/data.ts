import 'server-only';
import { getDb } from './db';
import type { Insight, Message, PageContent, Product, Rfq, RfqItem } from './types';

const parseJson = <T,>(value: unknown, fallback: T): T => {
  if (Array.isArray(value)) return value as T;
  if (typeof value !== 'string') return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

type Row = Record<string, unknown>;

function rowToProduct(row: Row): Product {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    nameAr: String(row.name_ar ?? ''),
    divisionSlug: String(row.division_slug),
    family: String(row.family ?? ''),
    familyAr: String(row.family_ar ?? ''),
    source: String(row.source ?? 'shop'),
    featured: Boolean(row.featured),
    images: parseJson<string[]>(row.images, []),
    short: String(row.short ?? ''),
    body: parseJson<string[]>(row.body, []),
    characteristics: parseJson<string[]>(row.characteristics, []),
    forms: parseJson<string[]>(row.forms, []),
    processing: String(row.processing ?? ''),
    applications: parseJson<string[]>(row.applications, []),
    packaging: String(row.packaging ?? ''),
    origin: String(row.origin ?? ''),
    storage: String(row.storage ?? ''),
    shelfLife: String(row.shelf_life ?? ''),
    quality: String(row.quality ?? ''),
    seoTitle: String(row.seo_title ?? ''),
    seoDescription: String(row.seo_description ?? ''),
    shortAr: String(row.short_ar ?? ''),
    bodyAr: parseJson<string[]>(row.body_ar, []),
    formsAr: parseJson<string[]>(row.forms_ar, []),
    applicationsAr: parseJson<string[]>(row.applications_ar, []),
    packagingAr: String(row.packaging_ar ?? ''),
    originAr: String(row.origin_ar ?? ''),
    storageAr: String(row.storage_ar ?? ''),
    sortOrder: Number(row.sort_order ?? 0),
    published: Boolean(row.published),
  };
}

function rowToInsight(row: Row): Insight {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    category: String(row.category ?? ''),
    title: String(row.title),
    titleAr: String(row.title_ar ?? ''),
    excerpt: String(row.excerpt ?? ''),
    excerptAr: String(row.excerpt_ar ?? ''),
    cover: String(row.cover ?? ''),
    readTime: String(row.read_time ?? ''),
    date: String(row.date ?? ''),
    body: parseJson<string[]>(row.body, []),
    bodyAr: parseJson<string[]>(row.body_ar, []),
    published: Boolean(row.published),
  };
}

function rowToPage(row: Row): PageContent {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    titleAr: String(row.title_ar ?? ''),
    excerpt: String(row.excerpt ?? ''),
    excerptAr: String(row.excerpt_ar ?? ''),
    heroImage: String(row.hero_image ?? ''),
    body: parseJson<string[]>(row.body, []),
    bodyAr: parseJson<string[]>(row.body_ar, []),
    published: Boolean(row.published),
  };
}

export function getProducts(includeDrafts = false): Product[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM products ${includeDrafts ? '' : 'WHERE published = 1'} ORDER BY sort_order ASC, id ASC`)
    .all() as Row[];
  return rows.map(rowToProduct);
}

export function getProductBySlug(slug: string, includeDrafts = false): Product | null {
  const db = getDb();
  const row = db
    .prepare(`SELECT * FROM products WHERE slug = ? ${includeDrafts ? '' : 'AND published = 1'}`)
    .get(slug) as Row | undefined;
  return row ? rowToProduct(row) : null;
}

export function getProductById(id: number): Product | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Row | undefined;
  return row ? rowToProduct(row) : null;
}

export function getFeaturedProducts(limit = 8): Product[] {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM products WHERE published = 1 AND featured = 1 ORDER BY sort_order ASC LIMIT ?')
    .all(limit) as Row[];
  return rows.map(rowToProduct);
}

export function getProductsByDivision(divisionSlug: string): Product[] {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM products WHERE published = 1 AND division_slug = ? ORDER BY sort_order ASC, id ASC')
    .all(divisionSlug) as Row[];
  return rows.map(rowToProduct);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const db = getDb();
  const sameFamily = db
    .prepare(
      'SELECT * FROM products WHERE published = 1 AND division_slug = ? AND family = ? AND slug != ? ORDER BY sort_order ASC LIMIT ?',
    )
    .all(product.divisionSlug, product.family, product.slug, limit) as Row[];
  const out = sameFamily.map(rowToProduct);
  if (out.length < limit) {
    const sameDivision = db
      .prepare(
        'SELECT * FROM products WHERE published = 1 AND division_slug = ? AND slug != ? ORDER BY sort_order ASC LIMIT ?',
      )
      .all(product.divisionSlug, product.slug, limit * 2) as Row[];
    for (const row of sameDivision) {
      if (out.length >= limit) break;
      const p = rowToProduct(row);
      if (!out.some((x) => x.slug === p.slug)) out.push(p);
    }
  }
  return out.slice(0, limit);
}

export function getInsights(includeDrafts = false): Insight[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM insights ${includeDrafts ? '' : 'WHERE published = 1'} ORDER BY date DESC, id DESC`)
    .all() as Row[];
  return rows.map(rowToInsight);
}

export function getInsightBySlug(slug: string): Insight | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM insights WHERE slug = ? AND published = 1').get(slug) as Row | undefined;
  return row ? rowToInsight(row) : null;
}

export function getPage(slug: string): PageContent | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM pages WHERE slug = ? AND published = 1').get(slug) as Row | undefined;
  return row ? rowToPage(row) : null;
}

export function getRfqs(): Rfq[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM rfqs ORDER BY created_at DESC, id DESC').all() as Row[];
  const itemStmt = db.prepare('SELECT * FROM rfq_items WHERE rfq_id = ? ORDER BY id ASC');
  return rows.map((r) => ({
    id: Number(r.id),
    ref: String(r.ref),
    company: String(r.company ?? ''),
    contactName: String(r.contact_name),
    email: String(r.email),
    phone: String(r.phone ?? ''),
    country: String(r.country ?? ''),
    destinationPort: String(r.destination_port ?? ''),
    incoterm: String(r.incoterm ?? ''),
    message: String(r.message ?? ''),
    status: String(r.status ?? 'new'),
    createdAt: String(r.created_at ?? ''),
    items: (itemStmt.all(Number(r.id)) as Row[]).map((it) => ({
      productSlug: String(it.product_slug),
      productName: String(it.product_name),
      quantity: String(it.quantity ?? ''),
      packaging: String(it.packaging ?? ''),
      notes: String(it.notes ?? ''),
    })),
  }));
}

export function createRfq(input: Omit<Rfq, 'id' | 'ref' | 'status' | 'createdAt' | 'items'> & { items: RfqItem[] }): { ref: string } {
  const db = getDb();
  const ref = `MH-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}${Date.now().toString().slice(-4)}`;
  const insert = db.prepare(`
    INSERT INTO rfqs (ref, company, contact_name, email, phone, country, destination_port, incoterm, message)
    VALUES (@ref, @company, @contactName, @email, @phone, @country, @destinationPort, @incoterm, @message)
  `);
  const insertItem = db.prepare(`
    INSERT INTO rfq_items (rfq_id, product_slug, product_name, quantity, packaging, notes)
    VALUES (@rfqId, @productSlug, @productName, @quantity, @packaging, @notes)
  `);
  const tx = db.transaction(() => {
    const info = insert.run({ ...input, ref });
    const rfqId = Number(info.lastInsertRowid);
    for (const item of input.items) insertItem.run({ ...item, rfqId });
    return rfqId;
  });
  tx();
  return { ref };
}

export function getMessages(): Message[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM messages ORDER BY created_at DESC, id DESC').all() as Row[];
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    company: String(r.company ?? ''),
    country: String(r.country ?? ''),
    subject: String(r.subject ?? ''),
    message: String(r.message),
    status: String(r.status ?? 'new'),
    createdAt: String(r.created_at ?? ''),
  }));
}

export function createMessage(input: Omit<Message, 'id' | 'status' | 'createdAt'>): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO messages (name, email, company, country, subject, message) VALUES (@name, @email, @company, @country, @subject, @message)`,
  ).run(input);
}

export function getAdminStats() {
  const db = getDb();
  const one = (sql: string) => Number((db.prepare(sql).get() as { n: number }).n);
  return {
    products: one('SELECT COUNT(*) AS n FROM products'),
    insights: one('SELECT COUNT(*) AS n FROM insights'),
    pages: one('SELECT COUNT(*) AS n FROM pages'),
    rfqs: one('SELECT COUNT(*) AS n FROM rfqs'),
    newRfqs: one("SELECT COUNT(*) AS n FROM rfqs WHERE status = 'new'"),
    messages: one('SELECT COUNT(*) AS n FROM messages'),
  };
}


export function getPages(): PageContent[] {
  const db = getDb();
  return (db.prepare('SELECT * FROM pages ORDER BY id ASC').all() as Row[]).map(rowToPage);
}

export function getPageById(id: number): PageContent | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM pages WHERE id = ?').get(id) as Row | undefined;
  return row ? rowToPage(row) : null;
}

export function getInsightById(id: number): Insight | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM insights WHERE id = ?').get(id) as Row | undefined;
  return row ? rowToInsight(row) : null;
}
