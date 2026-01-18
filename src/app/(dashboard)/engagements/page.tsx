import { PageHeader } from '@/components/page-header';
import { ObservationRewriter } from '@/components/ai/observation-rewriter';

export default function EngagementsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Log Safety Engagement"
        description="Capture positive observations, coaching moments, near misses, and hazards."
      />
      <div className="max-w-2xl">
        <ObservationRewriter />
      </div>
    </div>
  );
}
