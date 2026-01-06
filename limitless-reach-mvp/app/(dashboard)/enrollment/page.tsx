'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { MetricCards } from '@/components/dashboard/MetricCards';
import { TrendingChart } from '@/components/dashboard/TrendingChart';
import { PerformanceTable } from '@/components/dashboard/PerformanceTable';
import { ReportDownload } from '@/components/dashboard/ReportDownload';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Settings } from 'lucide-react';

export default function EnrollmentDashboard() {
  const { hasPermission } = useAuth();
  const router = useRouter();

  const canAccessCommandCenter = hasPermission('canAccessCommandCenter');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Enrollment Dashboard</h1>
          <p className="text-muted-foreground">
            Track undergraduate and graduate enrollment campaign performance
          </p>
        </div>
        {canAccessCommandCenter && (
          <Button
            variant="outline"
            onClick={() => router.push('/enrollment/command-center')}
          >
            <Settings className="w-4 h-4 mr-2" />
            Command Center
          </Button>
        )}
      </div>

      {/* Metric Cards */}
      <MetricCards campaignType="enrollment" />

      {/* Trending Chart */}
      <TrendingChart campaignType="enrollment" />

      {/* Performance Table */}
      <PerformanceTable campaignType="enrollment" />

      {/* Report Download */}
      <ReportDownload campaignType="enrollment" />
    </div>
  );
}
