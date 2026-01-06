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
import { LayoutDashboard, Target, Users, BarChart3, Stethoscope } from 'lucide-react';

export default function CECommandCenter() {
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
            <Stethoscope className="w-6 h-6 text-brand-purple" />
            <h1 className="text-2xl font-bold">CE Command Center</h1>
          </div>
          <p className="text-muted-foreground">
            Manage CE campaigns, qualify healthcare professionals, and track program enrollments
          </p>
        </div>
        {canAccessDashboard && (
          <Button variant="outline" onClick={() => router.push('/ce')}>
            <LayoutDashboard className="w-4 h-4 mr-2" />
            View Dashboard
          </Button>
        )}
      </div>

      {/* CE-specific info banner */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-800">
          <strong>CE Lead Qualification:</strong> Verify professional licenses and healthcare backgrounds
          before approving leads. Jennifer Sisane's criteria: Active CRNA or RN license, relevant clinical experience.
        </p>
      </div>

      {/* Tabs for different sections */}
      <Tabs defaultValue={isSDR ? 'leads' : 'campaigns'} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          {!isSDR && (
            <TabsTrigger value="campaigns" className="gap-2">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">CE Campaigns</span>
            </TabsTrigger>
          )}
          <TabsTrigger value="leads" className="gap-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">CE Leads</span>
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
            <CampaignList campaignType="ce" />
          </TabsContent>
        )}

        <TabsContent value="leads">
          <LeadQueue campaignType="ce" />
        </TabsContent>

        {!isSDR && (
          <>
            <TabsContent value="funnel">
              <FunnelVisualization campaignType="ce" />
            </TabsContent>

            <TabsContent value="performance">
              <CampaignPerformance campaignType="ce" />
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}
