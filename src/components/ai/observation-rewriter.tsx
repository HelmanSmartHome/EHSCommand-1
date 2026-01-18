'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Wand2 } from 'lucide-react';
import { rewriteSafetyObservation } from '@/ai/flows/rewrite-safety-observations';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';

export function ObservationRewriter({
  defaultText = '',
  onRewrite,
}: {
  defaultText?: string;
  onRewrite?: (rewrittenText: string) => void;
}) {
  const [observation, setObservation] = useState(defaultText);
  const [rewritten, setRewritten] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRewrite = async () => {
    if (!observation) return;
    setIsLoading(true);
    setRewritten('');
    try {
      const result = await rewriteSafetyObservation({ observation });
      setRewritten(result.rewrittenObservation);
      if (onRewrite) {
        onRewrite(result.rewrittenObservation);
      }
    } catch (error) {
      console.error('Error rewriting observation:', error);
      setRewritten('Failed to rewrite observation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Observation Rewriter</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="raw-notes">Raw Field Notes</Label>
          <Textarea
            id="raw-notes"
            placeholder="e.g., guy on ladder, not tied off, too high"
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            rows={4}
          />
        </div>

        <Button onClick={handleRewrite} disabled={isLoading || !observation}>
          {isLoading ? (
            <Loader className="animate-spin" />
          ) : (
            <Wand2 />
          )}
          Rewrite with AI
        </Button>

        {(isLoading || rewritten) && (
          <div className="space-y-2">
            <Label htmlFor="rewritten-notes">Professional Observation</Label>
            <Textarea
              id="rewritten-notes"
              value={isLoading ? 'Generating...' : rewritten}
              readOnly
              rows={6}
              className="bg-muted"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
