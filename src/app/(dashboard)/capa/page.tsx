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
import { capaActionsData } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';

const priorityStyles = {
  Critical: 'bg-red-500 text-white',
  High: 'bg-orange-500 text-white',
  Medium: 'bg-yellow-500 text-black',
  Low: 'bg-blue-500 text-white',
};

const statusStyles = {
    'Open': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-purple-100 text-purple-800',
    'Completed': 'bg-green-100 text-green-800',
    'Overdue': 'bg-red-100 text-red-800',
}

export default function CapaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Corrective & Preventive Actions (CAPA)"
        description="A structured CAPA system designed for real accountability."
      >
        <Button>
          <PlusCircle />
          New Action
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
              {capaActionsData.map((action) => (
                <TableRow key={action.id}>
                  <TableCell className="font-medium">{action.id}</TableCell>
                  <TableCell>{action.description}</TableCell>
                  <TableCell>{action.owner}</TableCell>
                  <TableCell>
                    <Badge className={cn(priorityStyles[action.priority], "hover:bg-opacity-80")}>{action.priority}</Badge>
                  </TableCell>
                  <TableCell>{action.dueDate}</TableCell>
                  <TableCell>
                    <Badge className={cn(statusStyles[action.status], "hover:bg-opacity-80")}>{action.status}</Badge>
                  </TableCell>
                  <TableCell>{action.source}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
