import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { commsTemplates } from '@/lib/comms-templates';
import { PageHeader } from '@/components/page-header';
import Link from 'next/link';

export default function CommunicationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Communications & Reporting"
        description="Centralized safety communications engine for consistent messaging."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {commsTemplates.map((template) => (
          <Link href={`/communications/${template.id}`} key={template.id} className="block">
            <Card
              className="hover:shadow-md transition-shadow h-full"
            >
              <CardHeader>
                <CardTitle>{template.title}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
