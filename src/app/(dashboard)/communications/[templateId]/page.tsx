'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { commsTemplatesData } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Loader, Wand2 } from 'lucide-react';
import {
  generateCommunication,
  type GenerateCommunicationOutput,
} from '@/ai/flows/generate-communication';
import { Separator } from '@/components/ui/separator';

export default function CommunicationTemplatePage() {
  const params = useParams();
  const templateId = params.templateId as string;
  const template = commsTemplatesData.find((t) => t.id === templateId);

  const [context, setContext] = useState('');
  const [communication, setCommunication] = useState<GenerateCommunicationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!template) return;
    setIsLoading(true);
    setCommunication(null);
    try {
      const result = await generateCommunication({ templateId: template.id, context });
      setCommunication(result);
    } catch (error) {
      console.error('Error generating communication:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!template) {
    return (
      <div>
        <PageHeader title="Template not found" />
        <p>The communication template you are looking for could not be found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title={template.title} description={template.description} />

      <Card>
        <CardHeader>
          <CardTitle>Generate Communication</CardTitle>
          <CardDescription>
            Provide additional context and let AI generate the communication for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="context">Context (Optional)</Label>
            <Textarea
              id="context"
              placeholder="e.g., Include details about the upcoming safety audit on Friday."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={4}
            />
          </div>
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" /> : <Wand2 />}
            Generate
          </Button>

          {(isLoading || communication) && (
            <div className="space-y-4 pt-4">
              <Separator />
              <h3 className="font-semibold">Generated Communication</h3>
              {isLoading && <p>Generating...</p>}
              {communication && (
                <div className="space-y-4 rounded-md border p-4 bg-muted/50">
                  <h4 className="font-bold text-lg">{communication.title}</h4>
                  <p className="whitespace-pre-wrap text-sm">{communication.content}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
