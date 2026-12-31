'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Lock, KeyRound, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Layout/Logo';
import { GoldDivider } from '@/components/ui/GoldDivider';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Login failed');
      }
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory-sheen px-6">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center">
          <Logo />
          <p className="mt-6 font-sans text-[11px] uppercase tracking-ultra text-gold-600">
            Secure Admin Access
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-sand-200/70 bg-white shadow-soft-lg">
          <div className="border-b border-sand-200/70 px-8 py-6">
            <h1 className="font-serif text-3xl text-charcoal-800">Owner Sign In</h1>
            <p className="mt-2 font-sans text-sm text-charcoal-500">
              Manage products, orders and categories for SHEIKH BRAND.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-5 p-8">
            <div>
              <label className="font-sans text-[11px] uppercase tracking-wider text-charcoal-500">Password</label>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-sand-300 bg-white px-5 py-3.5 focus-within:border-gold-500 focus-within:ring-2 focus-within:ring-gold-500/25">
                <KeyRound size={16} className="text-gold-600" />
                <input
                  type="password"
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full bg-transparent font-sans text-sm text-charcoal-800 focus:outline-none"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2.5 font-sans text-xs text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 py-3.5 font-sans text-xs font-medium uppercase tracking-wide2 text-ivory-50 shadow-gold transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />}
              {loading ? 'Signing In…' : 'Sign In'}
            </button>

            <div className="flex items-center justify-center gap-3">
              <Lock size={12} className="text-gold-600" />
              <span className="font-sans text-[10px] text-charcoal-400">
                Password is configured via the ADMIN_PASSWORD environment variable.
              </span>
            </div>
          </form>

          <GoldDivider className="mb-8" width={80} />
          <div className="px-8 pb-8 text-center">
            <p className="flex items-center justify-center gap-1.5 font-sans text-[10px] text-charcoal-400">
              <ShieldCheck size={11} className="text-gold-600" />
              All admin actions are authenticated and protected
            </p>
            <Link href="/" className="mt-4 block font-sans text-xs text-gold-700 hover:text-gold-800">
              ← Return to storefront
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
