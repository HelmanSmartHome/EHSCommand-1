'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Wand2, BookOpen } from 'lucide-react';
import {
  generateToolboxTalk,
  type GenerateToolboxTalkOutput,
} from '@/ai/flows/generate-toolbox-talks';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';

export function ToolboxTalkGenerator() {
  const [topic, setTopic] = useState('');
  const [context, setContext] = useState('');
  const [talk, setTalk] = useState<GenerateToolboxTalkOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    setTalk(null);
    try {
      const result = await generateToolboxTalk({ topic, context });
      setTalk(result);
    } catch (error) {
      console.error('Error generating talk:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Toolbox Talk Generator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="talk-topic">Topic</Label>
            <Input
              id="talk-topic"
              placeholder="e.g., Hand Safety"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="talk-context">Context (Optional)</Label>
            <Input
              id="talk-context"
              placeholder="e.g., recent increase in cut injuries"
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />
          </div>
        </div>

        <Button onClick={handleGenerate} disabled={isLoading || !topic}>
          {isLoading ? (
            <Loader className="animate-spin" />
          ) : (
            <Wand2 />
          )}
          Generate Talk
        </Button>

        {(isLoading || talk) && (
          <div className="space-y-4 pt-4">
            <Separator />
            <h3 className="flex items-center gap-2 font-semibold">
                <BookOpen className="h-5 w-5 text-primary" />
                Generated Toolbox Talk
            </h3>
            {isLoading && <p>Generating...</p>}
            {talk && (
              <div className="space-y-4 rounded-md border p-4 bg-muted/50">
                <h4 className="font-bold text-lg">{talk.title}</h4>
                <p className="whitespace-pre-wrap text-sm">{talk.content}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
