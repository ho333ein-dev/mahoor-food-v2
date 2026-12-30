import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createRfq } from '@/lib/data';

const ItemSchema = z.object({
  productSlug: z.string().min(1).max(140),
  productName: z.string().min(1).max(240),
  quantity: z.string().min(1).max(140),
  packaging: z.string().max(240).optional().default(''),
  notes: z.string().max(600).optional().default(''),
});

const RfqSchema = z.object({
  company: z.string().max(240).optional().default(''),
  contactName: z.string().min(2).max(160),
  email: z.string().email().max(200),
  phone: z.string().max(80).optional().default(''),
  country: z.string().min(2).max(120),
  destinationPort: z.string().max(120).optional().default(''),
  incoterm: z.string().max(80).optional().default(''),
  message: z.string().max(4000).optional().default(''),
  consent: z.literal(true),
  items: z.array(ItemSchema).min(1).max(30),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = RfqSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Please check the required fields.', issues: parsed.error.issues.map((i) => i.path.join('.')) }, { status: 400 });
    }
    const { items, consent: _consent, ...buyer } = parsed.data;
    const { ref } = createRfq({ ...buyer, items });
    return NextResponse.json({ ok: true, ref });
  } catch {
    return NextResponse.json({ ok: false, error: 'Could not save request.' }, { status: 500 });
  }
}
