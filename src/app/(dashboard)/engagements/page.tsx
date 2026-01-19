'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { ObservationRewriter } from '@/components/ai/observation-rewriter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { PlusCircle } from 'lucide-react';

export default function EngagementsPage() {
  const [engagementType, setEngagementType] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    // In a real app, you'd send this to a server.
    if (!engagementType || !description) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please select an engagement type and provide a description.',
      });
      return;
    }
    console.log({ engagementType, description });
    toast({
      title: 'Engagement Logged',
      description: 'Your safety engagement has been successfully recorded.',
    });
    // Reset form
    setEngagementType('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Log Safety Engagement"
        description="Capture positive observations, coaching moments, near misses, and hazards."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Engagement Details</CardTitle>
            <CardDescription>Fill out the form below to log the engagement.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="engagement-type">Engagement Type</Label>
              <Select value={engagementType} onValueChange={setEngagementType}>
                <SelectTrigger id="engagement-type">
                  <SelectValue placeholder="Select a type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="positive-observation">Positive Observation</SelectItem>
                  <SelectItem value="coaching">Coaching Moment</SelectItem>
                  <SelectItem value="near-miss">Near Miss</SelectItem>
                  <SelectItem value="hazard-identified">Hazard Identified</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Provide a clear and concise description of the engagement."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={8}
              />
            </div>
            <Button onClick={handleSubmit} className="gap-2">
              <PlusCircle />
              Submit Engagement
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <ObservationRewriter 
            onRewrite={(rewrittenText) => setDescription(rewrittenText)} 
          />
        </div>
      </div>
    </div>
  );
}
