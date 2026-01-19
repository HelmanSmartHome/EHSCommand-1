import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';
import type { Inspection } from '@/lib/types';
import Link from 'next/link';

const statusVariants: Record<Inspection['status'], 'secondary' | 'default' | 'success' | 'warning'> = {
  Scheduled: 'secondary',
  'In Progress': 'default',
  Completed: 'success',
  'Follow-up Required': 'warning',
};

export default function InspectionsPage() {
  const inspectionsData: Inspection[] = [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inspections & Audits"
        description="Digitized inspection management aligned with ISO 45001."
      >
        <Button asChild>
          <Link href="/inspections/new">
            <PlusCircle />
            Schedule Inspection
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Inspector</TableHead>
                <TableHead>Schedule Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inspectionsData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No inspections found.
                  </TableCell>
                </TableRow>
              ) : (
                inspectionsData.map((inspection) => (
                  <TableRow key={inspection.id}>
                    <TableCell className="font-medium">{inspection.id}</TableCell>
                    <TableCell>{inspection.title}</TableCell>
                    <TableCell>{inspection.inspector}</TableCell>
                    <TableCell>{inspection.scheduleDate}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[inspection.status]}>
                        {inspection.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
