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
import { PlusCircle, List, LayoutGrid } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrainingMatrix } from '@/components/training/training-matrix';
import type { TrainingRecord } from '@/lib/types';
import Link from 'next/link';

const statusVariants: Record<TrainingRecord['status'], 'success' | 'warning' | 'destructive'> = {
    Compliant: 'success',
    'Expiring Soon': 'warning',
    Overdue: 'destructive',
}

export default function TrainingPage() {
  const trainingRecordsData: TrainingRecord[] = [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Training Management & Matrix"
        description="A comprehensive training compliance module."
      >
        <Button asChild>
          <Link href="/training/new">
            <PlusCircle />
            Add Record
          </Link>
        </Button>
      </PageHeader>

      <Tabs defaultValue="matrix" className="w-full">
        <TabsList>
            <TabsTrigger value="matrix">
                <LayoutGrid className="mr-2 h-4 w-4" />
                Matrix View
            </TabsTrigger>
            <TabsTrigger value="list">
                <List className="mr-2 h-4 w-4" />
                List View
            </TabsTrigger>
        </TabsList>
        <TabsContent value="matrix">
            <TrainingMatrix />
        </TabsContent>
        <TabsContent value="list">
            <Card>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {trainingRecordsData.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="h-24 text-center">
                            No training records found.
                          </TableCell>
                        </TableRow>
                      ) : (
                        trainingRecordsData.map((record) => (
                          <TableRow key={record.id}>
                            <TableCell className="font-medium">{record.employee}</TableCell>
                            <TableCell>{record.department}</TableCell>
                            <TableCell>{record.role}</TableCell>
                            <TableCell>{record.course}</TableCell>
                            <TableCell>{record.dueDate}</TableCell>
                            <TableCell>
                              <Badge variant={statusVariants[record.status]}>
                                {record.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
