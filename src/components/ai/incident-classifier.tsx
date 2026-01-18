'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader, Wand2 } from 'lucide-react';
import {
  classifyIncident,
  type ClassifyIncidentInput,
  type ClassifyIncidentOutput,
} from '@/ai/flows/classify-incidents';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const initialState: ClassifyIncidentInput = {
  description: '',
  incidentType: '',
  location: '',
  date: new Date().toISOString().split('T')[0],
  involvedParties: '',
};

export function IncidentClassifier() {
  const [formState, setFormState] = useState(initialState);
  const [result, setResult] = useState<ClassifyIncidentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleClassify = async () => {
    if (!formState.description) return;
    setIsLoading(true);
    setResult(null);
    try {
      const classificationResult = await classifyIncident(formState);
      setResult(classificationResult);
    } catch (error) {
      console.error('Error classifying incident:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Incident Classifier</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Incident Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Detailed description of what happened..."
              value={formState.description}
              onChange={handleChange}
              rows={5}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="incidentType">Incident Type</Label>
              <Input
                id="incidentType"
                name="incidentType"
                placeholder="e.g., Injury, Near Miss"
                value={formState.incidentType}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="e.g., Warehouse B"
                value={formState.location}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formState.date}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="involvedParties">Involved Parties</Label>
              <Input
                id="involvedParties"
                name="involvedParties"
                placeholder="e.g., John Doe, Forklift"
                value={formState.involvedParties}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <Button onClick={handleClassify} disabled={isLoading || !formState.description}>
          {isLoading ? <Loader className="animate-spin" /> : <Wand2 />}
          Classify Incident
        </Button>
        
        {isLoading && <p>Analyzing incident...</p>}

        {result && (
          <div className="space-y-4 pt-4">
            <Separator />
            <h3 className="font-semibold">AI Classification</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <ResultCard title="OSHA Class" value={result.oshaClassification} />
                <ResultCard title="Recordable?" value={result.recordabilityLikelihood} />
                <ResultCard title="SIFp Potential" value={result.sifpPotential} />
            </div>
            <div>
                <Alert>
                    <AlertTitle>Reasoning</AlertTitle>
                    <AlertDescription>{result.reasoning}</AlertDescription>
                </Alert>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ResultCard({ title, value }: { title: string, value: string }) {
    return (
        <div className="p-4 rounded-lg bg-muted border">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-lg font-bold">{value}</p>
        </div>
    )
}
