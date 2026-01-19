'use client';

import { PageHeader } from '@/components/page-header';
import { IncidentClassifier } from '@/components/ai/incident-classifier';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

export default function NewSifpPage() {
  
  const handleSubmit = () => {
    // This is a placeholder. In a real app, you would take the state 
    // from the IncidentClassifier component and submit it.
    toast({
      title: 'Incident Submitted for Review',
      description: 'The incident has been logged and is pending SIFp classification.',
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Log New Potential SIFp Event"
        description="Use this form to record any incident or near miss with potential for serious injury or fatality."
      />
      <IncidentClassifier />
      {/* The IncidentClassifier contains the form logic. We can add a submit button here or modify the component to have a callback. */}
      {/* For now, the button inside IncidentClassifier can be considered the primary action. */}
    </div>
  );
}
