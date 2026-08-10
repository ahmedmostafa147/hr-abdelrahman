'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Scale, Package, Boxes, ShoppingBag, Wallet,
  Receipt, BookOpen, FileBarChart, ShieldCheck, Settings, X
} from 'lucide-react';

const MENU_ITEMS = [
  { href: '/opening-balances', label: 'الأرصدة الافتتاحية', icon: Scale },
  { href: '/products', label: 'المنتجات والأصناف', icon: Package },
  { href: '/inventory', label: 'المخزن وحركات الأصناف', icon: Boxes },
  { href: '/purchases', label: 'فواتير الشراء', icon: ShoppingBag },
  { href: '/cashbox', label: 'الخزينة والبنك', icon: Wallet },
  { href: '/expenses', label: 'المصروفات', icon: Receipt },
  { href: '/ledger', label: 'الدفتر العام (GL)', icon: BookOpen },
  { href: '/reports', label: 'التقارير المالية', icon: FileBarChart },
  { href: '/audit', label: 'سجل العمليات الأمني', icon: ShieldCheck },
  { href: '/settings', label: 'الإعدادات', icon: Settings },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function BottomSheetMenu({ isOpen, onClose }: Props) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div onClick={onClose} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" />

      <div className="fixed inset-x-0 bottom-0 bg-white rounded-t-3xl p-5 shadow-2xl border-t border-slate-100 max-h-[85vh] flex flex-col z-50 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4 shrink-0" />

        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3 shrink-0">
          <h3 className="font-bold text-sm text-slate-800">قائمة النظام ERP</h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 py-1">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 text-center flex items-center justify-center gap-2 shrink-0">
          <span>نسخة 1.0.0</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
        </div>
      </div>
    </div>
  );
}
