'use client';

import { useState } from 'react';
import { commsTemplates } from '@/lib/comms-templates';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"

export function CommunicationGenerator() {
  const [templateId, setTemplateId] = useState('');
  const [context, setContext] = useState('');
  const [communication, setCommunication] = useState<GenerateCommunicationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!templateId) return;
    setIsLoading(true);
    setCommunication(null);
    try {
      const result = await generateCommunication({ templateId, context });
      setCommunication(result);
    } catch (error) {
      console.error('Error generating communication:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Communication Generator</CardTitle>
        <CardDescription>
          Select a template, provide context, and let AI generate professional EHS communications.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="template">Template</Label>
                <Select value={templateId} onValueChange={setTemplateId}>
                    <SelectTrigger id="template" className="w-full md:w-1/2">
                        <SelectValue placeholder="Select a template" />
                    </SelectTrigger>
                    <SelectContent>
                        {commsTemplates.map((template) => (
                            <SelectItem key={template.id} value={template.id}>
                                {template.title}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="context">Context (Optional)</Label>
                <Textarea
                    id="context"
                    placeholder="e.g., Include details about the upcoming safety audit on Friday. Mention the focus on LOTO procedures."
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    rows={3}
                />
            </div>
        </div>
        <Button onClick={handleGenerate} disabled={isLoading || !templateId}>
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
  );
}
