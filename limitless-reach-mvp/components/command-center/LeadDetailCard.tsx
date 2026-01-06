'use client';

import React, { useState } from 'react';
import { Lead, CampaignType, TAB_CONFIGS } from '@/lib/types';
import { leadApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import {
  CheckCircle,
  XCircle,
  Mail,
  Phone,
  Calendar,
  CloudUpload,
  ExternalLink,
  Loader2,
} from 'lucide-react';

interface LeadDetailCardProps {
  lead: Lead;
  campaignType: CampaignType;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export function LeadDetailCard({
  lead,
  campaignType,
  isOpen,
  onClose,
  onUpdate,
}: LeadDetailCardProps) {
  const { hasPermission } = useAuth();
  const [notes, setNotes] = useState(lead.sdrNotes || '');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCrmModal, setShowCrmModal] = useState(false);

  const tabConfig = TAB_CONFIGS[campaignType];
  const canQualify = hasPermission('canQualifyLeads');
  const isUnqualified = lead.qualificationStatus === 'unqualified';

  async function handleApprove() {
    setIsProcessing(true);
    try {
      await leadApi.approve(lead.id, notes || undefined);
      toast.success(`${lead.firstName} ${lead.lastName} approved and synced to CRM`);
      onUpdate();
    } catch (error) {
      toast.error('Failed to approve lead');
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleReject() {
    setIsProcessing(true);
    try {
      await leadApi.reject(lead.id, notes || undefined);
      toast.success(`${lead.firstName} ${lead.lastName} marked as rejected`);
      onUpdate();
    } catch (error) {
      toast.error('Failed to reject lead');
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <div className="flex items-start justify-between">
              <div>
                <DialogTitle className="text-xl">
                  {lead.firstName} {lead.lastName}
                </DialogTitle>
                <DialogDescription>
                  Lead from {lead.campaignName}
                </DialogDescription>
              </div>
              <Badge
                variant="outline"
                className={
                  lead.qualificationStatus === 'qualified'
                    ? 'bg-green-100 text-green-800 border-green-200'
                    : lead.qualificationStatus === 'rejected'
                    ? 'bg-red-100 text-red-800 border-red-200'
                    : 'bg-yellow-100 text-yellow-800 border-yellow-200'
                }
              >
                {lead.qualificationStatus.charAt(0).toUpperCase() +
                  lead.qualificationStatus.slice(1)}
              </Badge>
            </div>
          </DialogHeader>

          <div className="space-y-6">
            {/* Contact Information */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Contact Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${lead.email}`}
                      className="text-sm font-medium hover:underline"
                    >
                      {lead.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a
                      href={`tel:${lead.phone}`}
                      className="text-sm font-medium hover:underline"
                    >
                      {lead.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Campaign Information */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Campaign Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Campaign</p>
                  <p className="text-sm font-medium">{lead.campaignName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Source</p>
                  <p className="text-sm font-medium">{lead.campaignSource}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date Added</p>
                    <p className="text-sm font-medium">
                      {new Date(lead.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab-specific field */}
            {tabConfig.leadExtraField && lead[tabConfig.leadExtraField] && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    {tabConfig.leadExtraFieldLabel}
                  </h3>
                  <p className="text-sm">{lead[tabConfig.leadExtraField]}</p>
                </div>
              </>
            )}

            {/* CRM Sync Status */}
            {lead.qualificationStatus === 'qualified' && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    CRM Status
                  </h3>
                  <div className="flex items-center gap-2">
                    {lead.crmSyncStatus === 'synced' ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600 font-medium">Synced to CRM</span>
                        {lead.crmSyncTimestamp && (
                          <span className="text-xs text-muted-foreground">
                            ({new Date(lead.crmSyncTimestamp).toLocaleString()})
                          </span>
                        )}
                      </>
                    ) : lead.crmSyncStatus === 'error' ? (
                      <>
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span className="text-sm text-red-600 font-medium">Sync Error</span>
                      </>
                    ) : (
                      <>
                        <CloudUpload className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm text-yellow-600 font-medium">Pending Sync</span>
                      </>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCrmModal(true)}
                    className="mt-2"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Sync to CRM
                  </Button>
                </div>
              </>
            )}

            {/* SDR Notes */}
            {lead.sdrNotes && lead.qualificationStatus !== 'unqualified' && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    SDR Notes
                  </h3>
                  <p className="text-sm bg-muted p-3 rounded-md">{lead.sdrNotes}</p>
                </div>
              </>
            )}

            {/* Notes Input (for unqualified leads) */}
            {isUnqualified && canQualify && (
              <>
                <Separator />
                <div className="space-y-2">
                  <Label>SDR Notes (optional)</Label>
                  <Textarea
                    placeholder="Add notes about this lead..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    maxLength={500}
                  />
                  <p className="text-xs text-muted-foreground">{notes.length}/500 characters</p>
                </div>
              </>
            )}
          </div>

          <DialogFooter className="pt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {isUnqualified && canQualify && (
              <>
                <Button
                  variant="destructive"
                  onClick={handleReject}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <XCircle className="w-4 h-4 mr-2" />
                  )}
                  Reject
                </Button>
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleApprove}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <CheckCircle className="w-4 h-4 mr-2" />
                  )}
                  Approve
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* CRM Coming Soon Modal */}
      <Dialog open={showCrmModal} onOpenChange={setShowCrmModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>CRM Integration</DialogTitle>
            <DialogDescription>
              Direct CRM integration is coming soon!
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 text-center">
            <CloudUpload className="w-16 h-16 mx-auto text-brand-purple mb-4" />
            <p className="text-muted-foreground">
              The direct sync to VCU's CRM system will be available in Phase 2. For now, leads are
              automatically marked as "synced" when approved for demonstration purposes.
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowCrmModal(false)}>Got it</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
