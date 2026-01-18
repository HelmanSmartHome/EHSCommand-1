import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { commsTemplatesData } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';

export default function CommunicationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Communications & Reporting"
        description="Centralized safety communications engine for consistent messaging."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {commsTemplatesData.map((template) => (
          <Card
            key={template.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
          >
            <CardHeader>
              <CardTitle>{template.title}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
