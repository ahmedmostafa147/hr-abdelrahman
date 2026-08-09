'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Wallet, Plus, Search, Shield, User, LogOut, Menu } from 'lucide-react';
import { ERPStore } from '@/core/database/mockStore';
import { calculateDashboardMetrics } from '@/core/database/ledgerEngine';
import { formatCurrency } from '@/core/utils/currency';
import { useAuth } from '@/core/auth/AuthContext';

interface HeaderProps {
  onToggleMenu?: () => void;
}

export default function Header({ onToggleMenu }: HeaderProps) {
  const [cashBalance, setCashBalance] = useState(0);
  const { user, logout } = useAuth();

  useEffect(() => {
    const entries = ERPStore.getJournalEntries();
    const metrics = calculateDashboardMetrics(entries);
    setCashBalance(metrics.totalLiquidAssetsCents);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={onToggleMenu}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden"
          aria-label="القائمة"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-48 xl:w-64 hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="بحث..."
            className="w-full pl-3 pr-9 py-1.5 text-xs bg-slate-100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 bg-emerald-50 text-emerald-700 px-2.5 py-1.5 rounded-lg border border-emerald-200 text-[11px] sm:text-xs font-semibold">
          <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
          <span className="hidden sm:inline">السيولة:</span>
          <span className="font-bold dir-ltr">{formatCurrency(cashBalance)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/sales?new=true"
          className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">فاتورة جديدة</span>
        </Link>

        <div className="h-6 w-px bg-slate-200 mx-0.5 sm:mx-1"></div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold leading-tight">{user?.name || 'عبدالرحمن الزعيم'}</p>
            <p className="text-[10px] text-slate-500 flex items-center gap-1">
              <Shield className="w-3 h-3 text-emerald-500 inline" /> {user?.role || 'مدير النظام'}
            </p>
          </div>

          <button
            onClick={logout}
            title="تسجيل الخروج"
            className="p-1.5 sm:p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
