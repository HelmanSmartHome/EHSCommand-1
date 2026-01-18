'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Wand2, Shield, UserCheck, HardHat } from 'lucide-react';
import {
  suggestCorrectiveActions,
  type SuggestCorrectiveActionsOutput,
} from '@/ai/flows/suggest-corrective-actions';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

export function ActionSuggester() {
  const [description, setDescription] = useState('');
  const [suggestions, setSuggestions] =
    useState<SuggestCorrectiveActionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuggest = async () => {
    if (!description) return;
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await suggestCorrectiveActions({
        hazardDescription: description,
      });
      setSuggestions(result);
    } catch (error) {
      console.error('Error suggesting actions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Corrective Action Suggester</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hazard-desc">Hazard Description</Label>
          <Textarea
            id="hazard-desc"
            placeholder="e.g., Employees are exposed to loud noise from the stamping machine."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </div>

        <Button onClick={handleSuggest} disabled={isLoading || !description}>
          {isLoading ? <Loader className="animate-spin" /> : <Wand2 />}
          Suggest Controls
        </Button>

        {(isLoading || suggestions) && (
          <div className="space-y-4 pt-4">
            <Separator />
            <h3 className="font-semibold">Suggested Controls (Hierarchy of Controls)</h3>
            {isLoading && <p>Generating suggestions...</p>}
            {suggestions && (
              <div className="space-y-4">
                <ControlCategory
                  icon={Shield}
                  title="Engineering Controls"
                  items={suggestions.engineeringControls}
                />
                <ControlCategory
                  icon={UserCheck}
                  title="Administrative Controls"
                  items={suggestions.administrativeControls}
                />
                <ControlCategory
                  icon={HardHat}
                  title="PPE Controls"
                  items={suggestions.ppeControls}
                />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ControlCategory({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ElementType;
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h4 className="flex items-center gap-2 font-medium mb-2">
        <Icon className="h-5 w-5 text-primary" />
        {title}
      </h4>
      <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
