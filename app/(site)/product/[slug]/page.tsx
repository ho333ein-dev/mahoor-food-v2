import { ProductPage } from '@/components/pages/ProductPage';
import { getProductBySlug, getProducts, getRelatedProducts } from '@/lib/public-data';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
export const dynamic = 'force-dynamic';
export async function generateStaticParams() { return getProducts().map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const product = getProductBySlug(slug); if (!product) return {}; return buildMetadata({ locale: 'en', path: '/product/' + slug, title: product.seoTitle || product.name, description: product.seoDescription || product.short, image: product.images[0] }); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const product = getProductBySlug(slug); if (!product) notFound(); return <ProductPage locale="en" product={product} related={getRelatedProducts(product)} />; }
