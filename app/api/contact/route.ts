import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createMessage } from '@/lib/data';

const ContactSchema = z.object({
  name: z.string().min(2).max(160),
  email: z.string().email().max(200),
  company: z.string().max(240).optional().default(''),
  country: z.string().max(120).optional().default(''),
  subject: z.string().max(240).optional().default(''),
  message: z.string().min(5).max(5000),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = ContactSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Please check the required fields.' }, { status: 400 });
    }
    const { consent: _consent, ...data } = parsed.data;
    createMessage(data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Could not save message.' }, { status: 500 });
  }
}
