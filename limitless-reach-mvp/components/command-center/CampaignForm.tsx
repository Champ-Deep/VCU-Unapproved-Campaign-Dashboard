'use client';

import React, { useState, useEffect } from 'react';
import { Campaign, CampaignType, CampaignStatus, TAB_CONFIGS, CreateCampaignInput } from '@/lib/types';
import { campaignApi } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface CampaignFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  campaignType: CampaignType;
  campaign: Campaign | null;
}

export function CampaignForm({
  isOpen,
  onClose,
  onSuccess,
  campaignType,
  campaign,
}: CampaignFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    targetAudience: '',
    budget: '',
    startDate: '',
    endDate: '',
    status: 'scheduled' as CampaignStatus,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const tabConfig = TAB_CONFIGS[campaignType];
  const isEditing = !!campaign;

  useEffect(() => {
    if (campaign) {
      setFormData({
        name: campaign.name,
        targetAudience: campaign.targetAudience,
        budget: campaign.budget.toString(),
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        status: campaign.status,
      });
    } else {
      setFormData({
        name: '',
        targetAudience: tabConfig.targetAudienceOptions[0] || '',
        budget: '',
        startDate: '',
        endDate: '',
        status: 'scheduled',
      });
    }
    setErrors({});
  }, [campaign, campaignType, isOpen]);

  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Campaign name is required';
    }
    if (!formData.targetAudience) {
      newErrors.targetAudience = 'Target audience is required';
    }
    if (!formData.budget || parseFloat(formData.budget) <= 0) {
      newErrors.budget = 'Budget must be greater than 0';
    }
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const data: CreateCampaignInput = {
        name: formData.name.trim(),
        type: campaignType,
        targetAudience: formData.targetAudience,
        budget: parseFloat(formData.budget),
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
      };

      if (isEditing && campaign) {
        await campaignApi.update(campaign.id, data);
        toast.success('Campaign updated successfully');
      } else {
        await campaignApi.create(data);
        toast.success('Campaign created successfully');
      }

      onSuccess();
    } catch (error) {
      toast.error(isEditing ? 'Failed to update campaign' : 'Failed to create campaign');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Campaign' : `Create ${tabConfig.shortLabel} Campaign`}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the campaign details below.'
              : `Fill in the details to create a new ${tabConfig.shortLabel.toLowerCase()} campaign.`}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Campaign Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Fall 2026 Recruitment Drive"
              disabled={isSubmitting}
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAudience">Target Audience *</Label>
            <Select
              value={formData.targetAudience}
              onValueChange={(v) => setFormData({ ...formData, targetAudience: v })}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select target audience" />
              </SelectTrigger>
              <SelectContent>
                {tabConfig.targetAudienceOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.targetAudience && (
              <p className="text-xs text-red-500">{errors.targetAudience}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">Budget ($) *</Label>
            <Input
              id="budget"
              type="number"
              min="0"
              step="100"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              placeholder="e.g., 25000"
              disabled={isSubmitting}
            />
            {errors.budget && <p className="text-xs text-red-500">{errors.budget}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date *</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                disabled={isSubmitting}
              />
              {errors.startDate && <p className="text-xs text-red-500">{errors.startDate}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date *</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                disabled={isSubmitting}
              />
              {errors.endDate && <p className="text-xs text-red-500">{errors.endDate}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(v) => setFormData({ ...formData, status: v as CampaignStatus })}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-brand-gold hover:bg-brand-gold/90 text-black"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {isEditing ? 'Updating...' : 'Creating...'}
                </>
              ) : isEditing ? (
                'Update Campaign'
              ) : (
                'Create Campaign'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
