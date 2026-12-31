'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<'checking' | 'authorized' | 'denied'>('checking');

  useEffect(() => {
    fetch('/api/admin/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.authorized) {
          setState('authorized');
        } else {
          setState('denied');
          router.replace('/admin/login');
        }
      })
      .catch(() => {
        setState('denied');
        router.replace('/admin/login');
      });
  }, [router]);

  if (state !== 'authorized') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5">
        <Loader2 size={32} className="animate-spin text-gold-600" />
        <p className="font-sans text-xs uppercase tracking-widest text-charcoal-500">Verifying admin access…</p>
      </div>
    );
  }

  return <>{children}</>;
}
