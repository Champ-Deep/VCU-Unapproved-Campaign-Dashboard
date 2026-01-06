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
import { LayoutDashboard, Target, Users, BarChart3, GraduationCap } from 'lucide-react';

export default function AlumniCommandCenter() {
  const { hasPermission, user } = useAuth();
  const router = useRouter();

  const canAccessDashboard = hasPermission('canAccessDashboard');
  const isSDR = user?.role === 'sdr';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-brand-gold" />
            <h1 className="text-2xl font-bold">Alumni Command Center</h1>
          </div>
          <p className="text-muted-foreground">
            Manage alumni campaigns, verify alumni status, and track engagement
          </p>
        </div>
        {canAccessDashboard && (
          <Button variant="outline" onClick={() => router.push('/alumni')}>
            <LayoutDashboard className="w-4 h-4 mr-2" />
            View Dashboard
          </Button>
        )}
      </div>

      {/* Alumni-specific info banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <p className="text-sm text-amber-800">
          <strong>Alumni Verification:</strong> Verify class year and degree information against VCU records.
          Mark leads as "rejected" if they cannot be verified as VCU alumni.
        </p>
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
            <span className="hidden sm:inline">Alumni Leads</span>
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
            <CampaignList campaignType="alumni" />
          </TabsContent>
        )}

        <TabsContent value="leads">
          <LeadQueue campaignType="alumni" />
        </TabsContent>

        {!isSDR && (
          <>
            <TabsContent value="funnel">
              <FunnelVisualization campaignType="alumni" />
            </TabsContent>

            <TabsContent value="performance">
              <CampaignPerformance campaignType="alumni" />
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}
