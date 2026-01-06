'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { MetricCards } from '@/components/dashboard/MetricCards';
import { TrendingChart } from '@/components/dashboard/TrendingChart';
import { PerformanceTable } from '@/components/dashboard/PerformanceTable';
import { ReportDownload } from '@/components/dashboard/ReportDownload';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Settings, GraduationCap } from 'lucide-react';

export default function AlumniDashboard() {
  const { hasPermission } = useAuth();
  const router = useRouter();

  const canAccessCommandCenter = hasPermission('canAccessCommandCenter');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-brand-gold" />
            <h1 className="text-2xl font-bold">Alumni Outreach Dashboard</h1>
          </div>
          <p className="text-muted-foreground">
            Track alumni engagement, networking campaigns, and continuing education uptake
          </p>
        </div>
        {canAccessCommandCenter && (
          <Button
            variant="outline"
            onClick={() => router.push('/alumni/command-center')}
          >
            <Settings className="w-4 h-4 mr-2" />
            Command Center
          </Button>
        )}
      </div>

      {/* Metric Cards */}
      <MetricCards campaignType="alumni" />

      {/* Trending Chart */}
      <TrendingChart campaignType="alumni" />

      {/* Performance Table */}
      <PerformanceTable campaignType="alumni" />

      {/* Report Download */}
      <ReportDownload campaignType="alumni" />
    </div>
  );
}
