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
import { inspectionsData } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';

const statusStyles = {
  Scheduled: 'bg-blue-100 text-blue-800',
  'In Progress': 'bg-purple-100 text-purple-800',
  Completed: 'bg-green-100 text-green-800',
  'Follow-up Required': 'bg-yellow-100 text-yellow-800',
};

export default function InspectionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Inspections & Audits"
        description="Digitized inspection management aligned with ISO 45001."
      >
        <Button>
          <PlusCircle />
          Schedule Inspection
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
              {inspectionsData.map((inspection) => (
                <TableRow key={inspection.id}>
                  <TableCell className="font-medium">{inspection.id}</TableCell>
                  <TableCell>{inspection.title}</TableCell>
                  <TableCell>{inspection.inspector}</TableCell>
                  <TableCell>{inspection.scheduleDate}</TableCell>
                  <TableCell>
                    <Badge className={cn(statusStyles[inspection.status], "hover:bg-opacity-80")}>
                      {inspection.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
