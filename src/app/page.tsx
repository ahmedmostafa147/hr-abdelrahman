'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MetricCard from '@/features/dashboard/MetricCard';
import RecentTransactions from '@/features/dashboard/RecentTransactions';
import TopCustomers from '@/features/dashboard/TopCustomers';
import StockAlerts from '@/features/dashboard/StockAlerts';
import PageGuide from '@/components/ui/PageGuide';
import { ERPStore } from '@/core/database/mockStore';
import { calculateDashboardMetrics } from '@/core/database/ledgerEngine';
import { Party, Product, Invoice, JournalEntry } from '@/core/types/database.types';
import { Wallet, Landmark, UserCheck, Truck, ShoppingCart, ShoppingBag, Receipt, DollarSign, AlertCircle, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    cashboxBalanceCents: 0, bankBalanceCents: 0, totalReceivablesCents: 0,
    totalPayablesCents: 0, totalSalesCents: 0, totalExpensesCents: 0, netProfitCents: 0,
  });
  const [parties, setParties] = useState<Party[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    const journalEntries = ERPStore.getJournalEntries();
    setEntries(journalEntries);
    setMetrics(calculateDashboardMetrics(journalEntries));
    setParties(ERPStore.getParties());
    setProducts(ERPStore.getProducts());
    setInvoices(ERPStore.getInvoices());
  }, []);

  const hasOpeningEntry = entries.some(e => e.entry_number === 'JV-OPEN-001');

  return (
    <DashboardLayout>
      <div className="space-y-6 font-sans">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">مرحباً بك، عبدالرحمن الزعيم</h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">نظرة عامة على نشاط الأكياس والشنط البلاستيك والموقف المالي اللحظي</p>
        </div>

        {/* RED ALERT CARD MATCHING REFERENCE SCREENSHOT #2 */}
        {!hasOpeningEntry && (
          <div className="bg-white text-slate-900 rounded-2xl p-5 shadow-xs border border-rose-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-extrabold text-base text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>أرصدة العملاء والموردين الافتتاحية لسه ما اتدخلتش</span>
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                اللي كان عليهم أو علينا قبل النظام مش متسجل، والأرصدة اللي بتشوفها بتتحسب من الفواتير اللي اتكتبت هنا وبس.
              </p>
            </div>
            <Link
              href="/opening-balances"
              className="bg-[#0b1e3d] hover:bg-[#0f2851] text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shrink-0 shadow-md transition-all"
            >
              <span>إدخال الأرصدة الافتتاحية</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </Link>
          </div>
        )}

        <PageGuide
          title="لوحة التحكم الرئيسية"
          description="تعرض هذه الشاشة الخلاصة المالية والتجارية اللحظية المحسوبة تلقائياً من الدفتر العام."
          points={[
            'كل رقم في هذه الشاشة يُحسب ديناميكياً من واقع قيود اليومية المحاسبية المزدوجة.',
            'سيولة الخزينة والبنك تعكس النقود الفعلية المتوفرة لديك حالياً.',
            'ديون العملاء وديون الموردين تُحدث فوراً بمجرد إنشاء أي فاتورة أو تحصيل أو سداد.',
          ]}
        />

        {/* Financial KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="رصيد الخزينة الرئيسية" amountCents={metrics.cashboxBalanceCents} icon={Wallet} variant="emerald" />
          <MetricCard title="رصيد الحساب البنكي" amountCents={metrics.bankBalanceCents} icon={Landmark} variant="blue" />
          <MetricCard title="ديون العملاء (لنا)" amountCents={metrics.totalReceivablesCents} icon={UserCheck} variant="amber" />
          <MetricCard title="ديون الموردين (علينا)" amountCents={metrics.totalPayablesCents} icon={Truck} variant="rose" />
        </div>

        {/* Secondary Operations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="إجمالي المبيعات" amountCents={metrics.totalSalesCents} icon={ShoppingCart} variant="blue" />
          <MetricCard title="إجمالي المصروفات والتكلفة" amountCents={metrics.totalExpensesCents} icon={Receipt} variant="rose" />
          <MetricCard title="صافي الربح الحقيقي" amountCents={metrics.netProfitCents} icon={DollarSign} variant="emerald" subtitle="محسوب تلقائياً من الدفتر العام" />
          <MetricCard title="إجمالي المشتريات" amountCents={0} icon={ShoppingBag} variant="slate" />
        </div>

        {/* Content Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RecentTransactions entries={entries} />
          </div>
          <div className="space-y-6">
            <TopCustomers parties={parties} invoices={invoices} />
            <StockAlerts products={products} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
