'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { PlusCircle } from 'lucide-react';

export default function NewInspectionPage() {
  const [title, setTitle] = useState('');
  const [inspector, setInspector] = useState('');
  const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = () => {
    if (!title || !inspector || !scheduleDate) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields to schedule the inspection.',
      });
      return;
    }
    // In a real app, this would save to a database
    console.log({ title, inspector, scheduleDate });
    toast({
      title: 'Inspection Scheduled',
      description: 'The new inspection has been added to the schedule.',
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Schedule New Inspection"
        description="Set up a new inspection or audit."
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Inspection Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g., Q3 Warehouse Safety Audit"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inspector">Inspector / Team</Label>
            <Input
              id="inspector"
              placeholder="e.g., Jane Smith, EHS Team"
              value={inspector}
              onChange={(e) => setInspector(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="schedule-date">Schedule Date</Label>
            <Input
              id="schedule-date"
              type="date"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
            />
          </div>
          <Button onClick={handleSubmit} className="gap-2">
            <PlusCircle />
            Schedule Inspection
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
