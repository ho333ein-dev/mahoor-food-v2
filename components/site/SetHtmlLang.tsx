'use client';

import { useEffect } from 'react';

export function SetHtmlLang({ locale }: { locale: 'ar' }) {
  useEffect(() => {
    const html = document.documentElement;
    const prevLang = html.lang;
    const prevDir = html.dir;
    html.lang = locale;
    html.dir = 'rtl';
    return () => {
      html.lang = prevLang;
      html.dir = prevDir;
    };
  }, [locale]);
  return null;
}
