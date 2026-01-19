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
import type { CapaAction } from '@/lib/types';
import Link from 'next/link';

const priorityVariants: Record<CapaAction['priority'], 'destructive' | 'accent' | 'secondary' | 'outline'> = {
  Critical: 'destructive',
  High: 'accent',
  Medium: 'secondary',
  Low: 'outline',
};

const statusVariants: Record<CapaAction['status'], 'secondary' | 'default' | 'success' | 'destructive'> = {
    'Open': 'secondary',
    'In Progress': 'default',
    'Completed': 'success',
    'Overdue': 'destructive',
}

export default function CapaPage() {
  const capaActionsData: CapaAction[] = [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Corrective & Preventive Actions (CAPA)"
        description="A structured CAPA system designed for real accountability."
      >
        <Button asChild>
          <Link href="/capa/new">
            <PlusCircle />
            New Action
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Source</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {capaActionsData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No corrective or preventive actions found.
                  </TableCell>
                </TableRow>
              ) : (
                capaActionsData.map((action) => (
                  <TableRow key={action.id}>
                    <TableCell className="font-medium">{action.id}</TableCell>
                    <TableCell>{action.description}</TableCell>
                    <TableCell>{action.owner}</TableCell>
                    <TableCell>
                      <Badge variant={priorityVariants[action.priority]}>{action.priority}</Badge>
                    </TableCell>
                    <TableCell>{action.dueDate}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[action.status]}>{action.status}</Badge>
                    </TableCell>
                    <TableCell>{action.source}</TableCell>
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
