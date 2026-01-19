'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Wand2, ShieldAlert, CheckSquare } from 'lucide-react';
import {
  generateJha,
  type GenerateJhaOutput,
} from '@/ai/flows/generate-jha';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"

export function JhaGenerator() {
  const [task, setTask] = useState('');
  const [jha, setJha] =
    useState<GenerateJhaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!task) return;
    setIsLoading(true);
    setJha(null);
    try {
      const result = await generateJha({ task });
      setJha(result);
    } catch (error) {
      console.error('Error generating JHA:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Job Hazard Analysis (JHA) Generator</CardTitle>
        <CardDescription>Describe a task to generate a JHA with steps, hazards, and controls.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="task-desc">Task Description</Label>
          <Textarea
            id="task-desc"
            placeholder="e.g., Changing a flat tire on a forklift in the warehouse."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            rows={3}
          />
        </div>

        <Button onClick={handleGenerate} disabled={isLoading || !task}>
          {isLoading ? <Loader className="animate-spin" /> : <Wand2 />}
          Generate JHA
        </Button>

        {(isLoading || jha) && (
          <div className="space-y-4 pt-4">
            <Separator />
            <h3 className="font-semibold">Generated Job Hazard Analysis</h3>
            {isLoading && <p>Generating JHA...</p>}
            {jha && (
              <div className="space-y-4">
                <h4 className="font-bold text-lg">{jha.taskTitle}</h4>
                <Accordion type="single" collapsible className="w-full">
                    {jha.steps.map((step, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger>
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</span>
                                    <span className="text-left">{step.step}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="pl-12 space-y-4">
                                    <div>
                                        <h5 className="flex items-center gap-2 font-medium mb-2">
                                            <ShieldAlert className="h-5 w-5 text-destructive" />
                                            Potential Hazards
                                        </h5>
                                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                                            {step.hazards.map((hazard, i) => <li key={i}>{hazard}</li>)}
                                        </ul>
                                    </div>
                                     <div>
                                        <h5 className="flex items-center gap-2 font-medium mb-2">
                                            <CheckSquare className="h-5 w-5 text-success" />
                                            Control Measures
                                        </h5>
                                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                                            {step.controls.map((control, i) => <li key={i}>{control}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
