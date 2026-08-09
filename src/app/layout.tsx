import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/components/providers/QueryProvider';
import PwaRegister from '@/components/providers/PwaRegister';
import { AuthProvider } from '@/core/auth/AuthContext';
import AuthGuard from '@/components/auth/AuthGuard';

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-ibm-arabic',
});

export const metadata: Metadata = {
  title: 'نظام الزعيم لإدارة الأعمال | ERP System',
  description: 'نظام متكامل لإدارة المبيعات، المشتريات، المخزون، الحسابات، والخزينة للتاجر عبدالرحمن الزعيم',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'الزعيم ERP',
  },
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={ibmArabic.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="apple-touch-startup-image" href="/splash-screen.png" />
      </head>
      <body className="antialiased min-h-screen bg-slate-50 text-slate-900 font-sans">
        <QueryProvider>
          <AuthProvider>
            <AuthGuard>
              {children}
            </AuthGuard>
            <PwaRegister />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
