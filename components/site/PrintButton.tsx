'use client';

import { Printer } from 'lucide-react';

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className="btn btn-outline" onClick={() => window.print()}>
      <Printer size={14} /> {label}
    </button>
  );
}
