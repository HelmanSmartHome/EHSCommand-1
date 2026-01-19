'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Wand2, ClipboardCopy, Check } from 'lucide-react';
import {
  generateProjectPlan,
  type GenerateProjectPlanOutput,
} from '@/ai/flows/generate-project-plan';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '../ui/input';
import { useToast } from '@/hooks/use-toast';

type ProjectPlannerAIProps = {
    onPlanGenerated: (plan: {name: string, description: string}) => void;
}

export function ProjectPlannerAI({ onPlanGenerated }: ProjectPlannerAIProps) {
  const [goal, setGoal] = useState('');
  const [plan, setPlan] = useState<GenerateProjectPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!goal) return;
    setIsLoading(true);
    setPlan(null);
    try {
      const result = await generateProjectPlan({ goal });
      setPlan(result);
      onPlanGenerated({ name: result.projectName, description: result.projectDescription });
    } catch (error) {
      console.error('Error generating project plan:', error);
      toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to generate project plan.'
      })
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${fieldName} Copied`,
      description: `The ${fieldName.toLowerCase()} has been copied to your clipboard.`,
    })
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Project Planner</CardTitle>
        <CardDescription>Describe your project goal and let AI create a plan for you.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="project-goal">Project Goal</Label>
          <Textarea
            id="project-goal"
            placeholder="e.g., Reduce warehouse incidents by 20% in the next quarter by implementing a new forklift safety program."
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            rows={3}
          />
        </div>

        <Button onClick={handleGenerate} disabled={isLoading || !goal}>
          {isLoading ? <Loader className="animate-spin" /> : <Wand2 />}
          Generate Plan
        </Button>

        {(isLoading || plan) && (
          <div className="space-y-4 pt-4">
            <Separator />
            <h3 className="font-semibold">Generated Project Plan</h3>
            {isLoading && <p>Generating plan...</p>}
            {plan && (
              <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Suggested Project Name</Label>
                    <div className="flex items-center gap-2">
                        <Input value={plan.projectName} readOnly />
                        <Button variant="outline" size="icon" onClick={() => handleCopy(plan.projectName, 'Project Name')}>
                            <ClipboardCopy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Suggested Project Description</Label>
                     <div className="flex items-center gap-2">
                        <Textarea value={plan.projectDescription} readOnly rows={4} />
                         <Button variant="outline" size="icon" onClick={() => handleCopy(plan.projectDescription, 'Project Description')}>
                            <ClipboardCopy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                <div>
                    <Label>Suggested Tasks</Label>
                     <Accordion type="single" collapsible className="w-full">
                        {plan.tasks.map((task, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger>
                                    <div className="flex items-center gap-4">
                                        <span className="text-left">{task.title}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-sm text-muted-foreground">{task.description}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
