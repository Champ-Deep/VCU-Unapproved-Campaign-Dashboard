'use client';

import React, { useState } from 'react';
import { CampaignType, TAB_CONFIGS } from '@/lib/types';
import { reportsApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Download, FileText, Loader2 } from 'lucide-react';

interface ReportDownloadProps {
  campaignType: CampaignType;
}

export function ReportDownload({ campaignType }: ReportDownloadProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const tabConfig = TAB_CONFIGS[campaignType];

  async function handleDownload() {
    setIsDownloading(true);
    try {
      await reportsApi.downloadCSV(campaignType);
      toast.success('Monthly report downloaded successfully');
    } catch (error) {
      toast.error('Failed to download report');
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Monthly Report
        </CardTitle>
        <CardDescription>
          Download a comprehensive report with all {tabConfig.shortLabel.toLowerCase()} campaign metrics
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Report includes:</p>
            <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
              <li>Summary metrics (qualified leads, cost per lead)</li>
              <li>Campaign breakdown by status</li>
              <li>Qualified lead list with details</li>
            </ul>
          </div>
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            className="bg-brand-gold hover:bg-brand-gold/90 text-black"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Download CSV Report
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
