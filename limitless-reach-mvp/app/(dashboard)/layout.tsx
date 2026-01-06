'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Header } from '@/components/layout/Header';
import { QuickStats } from '@/components/layout/QuickStats';
import { CampaignType, MetricsData } from '@/lib/types';
import { analyticsApi } from '@/lib/api';
import { getDefaultRoute, ROLE_PERMISSIONS } from '@/lib/auth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [metricsLoading, setMetricsLoading] = useState(true);

  // Determine active tab from URL
  const getActiveTab = (): CampaignType => {
    if (pathname?.startsWith('/ce')) return 'ce';
    if (pathname?.startsWith('/alumni')) return 'alumni';
    return 'enrollment';
  };

  const activeTab = getActiveTab();
  const isCommandCenter = pathname?.includes('/command-center');

  // Load metrics when tab changes
  useEffect(() => {
    async function loadMetrics() {
      try {
        setMetricsLoading(true);
        const data = await analyticsApi.getMetrics(activeTab);
        setMetrics(data);
      } catch (error) {
        console.error('Failed to load metrics:', error);
      } finally {
        setMetricsLoading(false);
      }
    }

    if (isAuthenticated) {
      loadMetrics();
    }
  }, [activeTab, isAuthenticated]);

  // Auth check and role-based routing
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    if (!isLoading && isAuthenticated && user) {
      // Check role-based access
      const permissions = ROLE_PERMISSIONS[user.role];

      if (isCommandCenter && !permissions.canAccessCommandCenter) {
        // SDR can access command center, but dashboard_viewer cannot
        router.push(`/${activeTab}`);
        return;
      }

      if (!isCommandCenter && !permissions.canAccessDashboard && permissions.canAccessCommandCenter) {
        // SDR should be redirected to command center
        router.push(`/${activeTab}/command-center`);
        return;
      }
    }
  }, [isLoading, isAuthenticated, user, pathname, router, activeTab, isCommandCenter]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} />
      <QuickStats
        campaignType={activeTab}
        metrics={metrics}
        isLoading={metricsLoading}
      />
      <main className="p-4 md:p-6">
        {children}
      </main>
    </div>
  );
}
