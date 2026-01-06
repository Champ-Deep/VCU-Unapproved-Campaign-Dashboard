'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { CampaignList } from '@/components/command-center/CampaignList';
import { FunnelVisualization } from '@/components/command-center/FunnelVisualization';
import { LeadQueue } from '@/components/command-center/LeadQueue';
import { CampaignPerformance } from '@/components/command-center/CampaignPerformance';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, Target, Users, BarChart3 } from 'lucide-react';

export default function EnrollmentCommandCenter() {
  const { hasPermission, user } = useAuth();
  const router = useRouter();

  const canAccessDashboard = hasPermission('canAccessDashboard');
  const canCreateCampaigns = hasPermission('canCreateCampaigns');
  const isSDR = user?.role === 'sdr';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Enrollment Command Center</h1>
          <p className="text-muted-foreground">
            Manage campaigns, qualify leads, and track funnel performance
          </p>
        </div>
        {canAccessDashboard && (
          <Button variant="outline" onClick={() => router.push('/enrollment')}>
            <LayoutDashboard className="w-4 h-4 mr-2" />
            View Dashboard
          </Button>
        )}
      </div>

      {/* Tabs for different sections */}
      <Tabs defaultValue={isSDR ? 'leads' : 'campaigns'} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          {!isSDR && (
            <TabsTrigger value="campaigns" className="gap-2">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Campaigns</span>
            </TabsTrigger>
          )}
          <TabsTrigger value="leads" className="gap-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Leads</span>
          </TabsTrigger>
          {!isSDR && (
            <>
              <TabsTrigger value="funnel" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Funnel</span>
              </TabsTrigger>
              <TabsTrigger value="performance" className="gap-2">
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Performance</span>
              </TabsTrigger>
            </>
          )}
        </TabsList>

        {!isSDR && (
          <TabsContent value="campaigns">
            <CampaignList campaignType="enrollment" />
          </TabsContent>
        )}

        <TabsContent value="leads">
          <LeadQueue campaignType="enrollment" />
        </TabsContent>

        {!isSDR && (
          <>
            <TabsContent value="funnel">
              <FunnelVisualization campaignType="enrollment" />
            </TabsContent>

            <TabsContent value="performance">
              <CampaignPerformance campaignType="enrollment" />
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}
