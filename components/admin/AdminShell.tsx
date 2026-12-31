'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tags,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { Logo } from '@/components/Layout/Logo';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
];

interface AdminShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function AdminShell({ children, title, subtitle }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="border-b border-sand-200 px-6 py-6">
        <Logo />
      </div>
      <nav className="flex-1 space-y-2 px-4 py-6">
        {NAV.map((item) => {
          const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3.5 font-sans text-xs font-medium uppercase tracking-wider transition-all',
                active
                  ? 'bg-gold-500 text-ivory-50 shadow-gold'
                  : 'text-charcoal-500 hover:bg-sand-100 hover:text-charcoal-800'
              )}
            >
              <item.icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sand-200 p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-4 py-3 font-sans text-xs font-medium uppercase tracking-wider text-charcoal-500 transition-colors hover:bg-sand-100 hover:text-gold-700"
        >
          <ExternalLink size={15} />
          View Storefront
        </Link>
        <button
          type="button"
          onClick={logout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 font-sans text-xs font-medium uppercase tracking-wider text-charcoal-500 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={15} />
          Sign Out
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 px-2 font-sans text-[10px] text-charcoal-400">
          <ShieldCheck size={11} className="text-gold-600" />
          Secured admin area
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ivory-100">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-sand-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {/* mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-charcoal-900/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-sand-200 bg-white">
            <button type="button" onClick={() => setMobileOpen(false)} className="absolute right-4 top-5 text-charcoal-500" aria-label="Close menu">
              <X size={18} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-sand-200 bg-ivory-50/90 px-6 py-4 backdrop-blur md:px-10">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileOpen(true)} className="text-charcoal-600 lg:hidden" aria-label="Open menu">
              <Menu size={20} />
            </button>
            <div>
              <h1 className="font-serif text-2xl text-charcoal-800">{title}</h1>
              {subtitle && <p className="font-sans text-xs text-charcoal-500">{subtitle}</p>}
            </div>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-widest text-gold-700">
            Admin
          </span>
        </header>
        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
