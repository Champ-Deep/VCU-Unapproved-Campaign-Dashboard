'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { MetricCards } from '@/components/dashboard/MetricCards';
import { TrendingChart } from '@/components/dashboard/TrendingChart';
import { PerformanceTable } from '@/components/dashboard/PerformanceTable';
import { ReportDownload } from '@/components/dashboard/ReportDownload';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Settings, Stethoscope } from 'lucide-react';

export default function CEDashboard() {
  const { hasPermission } = useAuth();
  const router = useRouter();

  const canAccessCommandCenter = hasPermission('canAccessCommandCenter');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-brand-purple" />
            <h1 className="text-2xl font-bold">Professional Education / CE Dashboard</h1>
          </div>
          <p className="text-muted-foreground">
            Track Nurse Anesthesia and healthcare professional continuing education campaigns
          </p>
        </div>
        {canAccessCommandCenter && (
          <Button
            variant="outline"
            onClick={() => router.push('/ce/command-center')}
          >
            <Settings className="w-4 h-4 mr-2" />
            Command Center
          </Button>
        )}
      </div>

      {/* Info Banner for Jennifer */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-800">
          <strong>Welcome, Jennifer!</strong> This dashboard shows CE participant acquisition metrics.
          Use the filters below to see campaign-specific data or download monthly reports for your team.
        </p>
      </div>

      {/* Metric Cards */}
      <MetricCards campaignType="ce" />

      {/* Trending Chart */}
      <TrendingChart campaignType="ce" />

      {/* Performance Table */}
      <PerformanceTable campaignType="ce" />

      {/* Report Download */}
      <ReportDownload campaignType="ce" />
    </div>
  );
}
