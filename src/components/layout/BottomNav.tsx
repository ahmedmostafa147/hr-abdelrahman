'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UserCheck, Truck, ShoppingCart, MoreHorizontal } from 'lucide-react';
import BottomSheetMenu from './BottomSheetMenu';

export default function BottomNav() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const pathname = usePathname();

  const NAV_ITEMS = [
    { href: '/', label: 'الرئيسية', icon: LayoutDashboard },
    { href: '/customers', label: 'العملاء', icon: UserCheck },
    { href: '/suppliers', label: 'الموردين', icon: Truck },
    { href: '/sales', label: 'الفواتير', icon: ShoppingCart },
  ];

  return (
    <>
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 py-1.5 px-2 flex items-center justify-around lg:hidden shadow-lg">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                isActive ? 'text-blue-700' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          onClick={() => setIsSheetOpen(true)}
          className="flex flex-col items-center gap-0.5 px-2 py-1 text-slate-500 hover:text-slate-800 text-[11px] font-bold"
        >
          <MoreHorizontal className="w-5 h-5 text-slate-400" />
          <span>المزيد</span>
        </button>
      </nav>

      <BottomSheetMenu isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)} />
    </>
  );
}
