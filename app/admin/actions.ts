'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import fs from 'node:fs';
import path from 'node:path';
import { getDb } from '@/lib/db';
import { createSession, destroySession, getSession, verifyCredentials } from '@/lib/auth';

const str = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim();
const lines = (fd: FormData, key: string) =>
  str(fd, key).split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
const paras = (fd: FormData, key: string) =>
  str(fd, key).split(/\r?\n\s*\r?\n/).map((x) => x.trim()).filter(Boolean);

async function guard() {
  const session = await getSession();
  if (!session) redirect('/admin/login');
  return session;
}

async function writeUploads(files: File[], prefix: string): Promise<string[]> {
  const out: string[] = [];
  if (!files || files.length === 0) return out;
  const dir = path.join(process.cwd(), 'public', 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  for (const file of files) {
    if (!file || !file.size || file.size > 8 * 1024 * 1024) continue;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) continue;
    const ext = file.type === 'image/png' ? '.png' : file.type === 'image/webp' ? '.webp' : file.type === 'image/avif' ? '.avif' : '.jpg';
    const safe = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}${ext}`;
    fs.writeFileSync(path.join(dir, safe), Buffer.from(await file.arrayBuffer()));
    out.push(`/uploads/${safe}`);
  }
  return out;
}

export async function loginAction(formData: FormData) {
  const email = str(formData, 'email');
  const password = str(formData, 'password');
  const user = await verifyCredentials(email, password);
  if (!user) redirect('/admin/login?error=1');
  await createSession(user);
  redirect('/admin');
}

export async function logoutAction() {
  await destroySession();
  redirect('/admin/login');
}

export async function saveProductAction(formData: FormData) {
  await guard();
  const db = getDb();
  const id = Number(str(formData, 'id') || 0);
  const slug = str(formData, 'slug').toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-');
  if (!slug || !str(formData, 'name')) redirect('/admin/products?error=1');
  const existing = id ? (db.prepare('SELECT * FROM products WHERE id = ?').get(id) as Record<string, unknown> | undefined) : undefined;
  const existingImages = existing ? (JSON.parse(String(existing.images || '[]')) as string[]) : [];
  const textImages = lines(formData, 'imagesText');
  const uploads = await writeUploads(formData.getAll('imageFiles') as File[], slug);
  const images = Array.from(new Set([...(textImages.length ? textImages : existingImages), ...uploads]));
  const data = {
    slug,
    name: str(formData, 'name'),
    nameAr: str(formData, 'nameAr'),
    divisionSlug: str(formData, 'divisionSlug'),
    family: str(formData, 'family'),
    familyAr: str(formData, 'familyAr'),
    featured: formData.get('featured') ? 1 : 0,
    images: JSON.stringify(images),
    short: str(formData, 'short'),
    body: JSON.stringify(paras(formData, 'body')),
    characteristics: JSON.stringify(lines(formData, 'characteristics')),
    forms: JSON.stringify(lines(formData, 'forms')),
    processing: str(formData, 'processing'),
    applications: JSON.stringify(lines(formData, 'applications')),
    packaging: str(formData, 'packaging'),
    origin: str(formData, 'origin'),
    storage: str(formData, 'storage'),
    shelfLife: str(formData, 'shelfLife'),
    quality: str(formData, 'quality'),
    seoTitle: str(formData, 'seoTitle'),
    seoDescription: str(formData, 'seoDescription'),
    shortAr: str(formData, 'shortAr'),
    bodyAr: JSON.stringify(paras(formData, 'bodyAr')),
    formsAr: JSON.stringify(lines(formData, 'formsAr')),
    applicationsAr: JSON.stringify(lines(formData, 'applicationsAr')),
    packagingAr: str(formData, 'packagingAr'),
    originAr: str(formData, 'originAr'),
    storageAr: str(formData, 'storageAr'),
    published: formData.get('published') ? 1 : 0,
  };
  if (id) {
    db.prepare(`UPDATE products SET slug=@slug, name=@name, name_ar=@nameAr, division_slug=@divisionSlug, family=@family, family_ar=@familyAr,
      featured=@featured, images=@images, short=@short, body=@body, characteristics=@characteristics, forms=@forms, processing=@processing,
      applications=@applications, packaging=@packaging, origin=@origin, storage=@storage, shelf_life=@shelfLife, quality=@quality,
      seo_title=@seoTitle, seo_description=@seoDescription, short_ar=@shortAr, body_ar=@bodyAr, forms_ar=@formsAr, applications_ar=@applicationsAr,
      packaging_ar=@packagingAr, origin_ar=@originAr, storage_ar=@storageAr, published=@published, updated_at=CURRENT_TIMESTAMP WHERE id=@id`).run({ ...data, id });
    revalidatePath(`/product/${slug}`);
    revalidatePath('/catalog');
    revalidatePath('/admin/products');
    redirect(`/admin/products/${id}?saved=1`);
  }
  const info = db.prepare(`INSERT INTO products (slug, name, name_ar, division_slug, family, family_ar, featured, images, short, body, characteristics, forms, processing, applications, packaging, origin, storage, shelf_life, quality, seo_title, seo_description, short_ar, body_ar, forms_ar, applications_ar, packaging_ar, origin_ar, storage_ar, published, sort_order)
    VALUES (@slug, @name, @nameAr, @divisionSlug, @family, @familyAr, @featured, @images, @short, @body, @characteristics, @forms, @processing, @applications, @packaging, @origin, @storage, @shelfLife, @quality, @seoTitle, @seoDescription, @shortAr, @bodyAr, @formsAr, @applicationsAr, @packagingAr, @originAr, @storageAr, @published, 999)`).run(data);
  revalidatePath('/catalog');
  redirect(`/admin/products/${Number(info.lastInsertRowid)}?saved=1`);
}

export async function updateRfqStatusAction(formData: FormData) {
  await guard();
  const db = getDb();
  const id = Number(str(formData, 'id'));
  const status = str(formData, 'status');
  if (id && ['new', 'in_progress', 'quoted', 'closed'].includes(status)) db.prepare('UPDATE rfqs SET status = ? WHERE id = ?').run(status, id);
  revalidatePath('/admin/rfqs');
  redirect('/admin/rfqs?saved=1');
}

export async function updateMessageStatusAction(formData: FormData) {
  await guard();
  const db = getDb();
  const id = Number(str(formData, 'id'));
  const status = str(formData, 'status');
  if (id && ['new', 'read', 'replied'].includes(status)) db.prepare('UPDATE messages SET status = ? WHERE id = ?').run(status, id);
  revalidatePath('/admin/rfqs');
  redirect('/admin/rfqs?saved=1#messages');
}

export async function savePageAction(formData: FormData) {
  await guard();
  const db = getDb();
  const id = Number(str(formData, 'id'));
  if (!id) redirect('/admin/pages?error=1');
  const uploads = await writeUploads(formData.getAll('heroFile') as File[], `page-${id}`);
  db.prepare(`UPDATE pages SET title=@title, title_ar=@titleAr, excerpt=@excerpt, excerpt_ar=@excerptAr, hero_image=@hero, body=@body, body_ar=@bodyAr, updated_at=CURRENT_TIMESTAMP WHERE id=@id`).run({
    id,
    title: str(formData, 'title'),
    titleAr: str(formData, 'titleAr'),
    excerpt: str(formData, 'excerpt'),
    excerptAr: str(formData, 'excerptAr'),
    hero: uploads[0] || str(formData, 'heroImage'),
    body: JSON.stringify(paras(formData, 'body')),
    bodyAr: JSON.stringify(paras(formData, 'bodyAr')),
  });
  revalidatePath('/'); revalidatePath('/about'); revalidatePath('/services'); revalidatePath('/private-label'); revalidatePath('/quality'); revalidatePath('/catalogues');
  redirect(`/admin/pages/${id}?saved=1`);
}

export async function saveInsightAction(formData: FormData) {
  await guard();
  const db = getDb();
  const id = Number(str(formData, 'id'));
  if (!id) redirect('/admin/insights?error=1');
  const uploads = await writeUploads(formData.getAll('coverFile') as File[], `insight-${id}`);
  db.prepare(`UPDATE insights SET category=@category, title=@title, title_ar=@titleAr, excerpt=@excerpt, excerpt_ar=@excerptAr, cover=@cover, read_time=@readTime, date=@date, body=@body, body_ar=@bodyAr, published=@published WHERE id=@id`).run({
    id,
    category: str(formData, 'category'),
    title: str(formData, 'title'),
    titleAr: str(formData, 'titleAr'),
    excerpt: str(formData, 'excerpt'),
    excerptAr: str(formData, 'excerptAr'),
    cover: uploads[0] || str(formData, 'cover'),
    readTime: str(formData, 'readTime'),
    date: str(formData, 'date'),
    body: JSON.stringify(paras(formData, 'body')),
    bodyAr: JSON.stringify(paras(formData, 'bodyAr')),
    published: formData.get('published') ? 1 : 0,
  });
  revalidatePath('/insights');
  redirect(`/admin/insights/${id}?saved=1`);
}
