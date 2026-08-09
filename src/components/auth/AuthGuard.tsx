'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/core/auth/AuthContext';
import PageSkeleton from '@/components/ui/PageSkeleton';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated && pathname !== '/login') {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, pathname, router]);

  if (isLoading) {
    return <PageSkeleton />;
  }

  if (!isAuthenticated && pathname !== '/login') {
    return <PageSkeleton />;
  }

  return <>{children}</>;
}
