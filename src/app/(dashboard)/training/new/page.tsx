import { PageHeader } from '@/components/page-header';
import { TrainingRecordScanner } from '@/components/ai/training-record-scanner';

export default function NewTrainingRecordPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Add Training Record"
        description="Use the AI scanner to extract details from a certificate or enter them manually."
      />
      <div className="max-w-2xl">
        <TrainingRecordScanner />
      </div>
    </div>
  );
}
