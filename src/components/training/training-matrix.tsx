'use client';

import type { TrainingRecord } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type EmployeeTraining = {
  employee: string;
  department: string;
  role: string;
  courses: { [courseName: string]: { status: TrainingRecord['status']; dueDate: string } | undefined };
};

const getStatusIcon = (status: TrainingRecord['status'] | 'Not Enrolled', dueDate?: string) => {
    let colorClass = 'bg-muted';
    let title = 'Not Enrolled';
    let content = <p>{title}</p>;

    switch (status) {
        case 'Compliant':
            colorClass = 'bg-success';
            title = 'Compliant';
            content = <p>{title}</p>;
            break;
        case 'Expiring Soon':
            colorClass = 'bg-warning';
            title = 'Expiring Soon';
            content = (
                <div>
                    <p className="font-semibold">{title}</p>
                    {dueDate && <p className="text-xs text-muted-foreground">Due: {dueDate}</p>}
                </div>
            );
            break;
        case 'Overdue':
            colorClass = 'bg-destructive';
            title = 'Overdue';
            content = (
                <div>
                    <p className="font-semibold">{title}</p>
                    {dueDate && <p className="text-xs text-muted-foreground">Due: {dueDate}</p>}
                </div>
            );
            break;
        default:
             content = <p>{title}</p>;
    }
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger>
                    <div className={cn("h-4 w-4 rounded-full", colorClass)} title={title} />
                </TooltipTrigger>
                <TooltipContent>
                    {content}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

export function TrainingMatrix() {
  const trainingRecordsData: TrainingRecord[] = [];
  const uniqueCourses = [...new Set(trainingRecordsData.map((record) => record.course))];
  const uniqueEmployees = [...new Map(trainingRecordsData.map(item => [item.employee, item])).values()];

  const matrixData: EmployeeTraining[] = uniqueEmployees.map(emp => {
    const employeeRecords = trainingRecordsData.filter(r => r.employee === emp.employee);
    const courses: EmployeeTraining['courses'] = {};
    for (const courseName of uniqueCourses) {
      const record = employeeRecords.find(r => r.course === courseName);
      courses[courseName] = record ? { status: record.status, dueDate: record.dueDate } : undefined;
    }
    return {
      employee: emp.employee,
      department: emp.department,
      role: emp.role,
      courses,
    };
  });

  return (
    <Card>
        <CardHeader>
            <CardTitle>Training Matrix</CardTitle>
        </CardHeader>
        <CardContent>
            {trainingRecordsData.length === 0 ? (
                <div className="flex items-center justify-center h-48 text-muted-foreground">
                    No training data to display in matrix view.
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead className="min-w-[150px]">Employee</TableHead>
                            <TableHead className="min-w-[150px]">Role</TableHead>
                            {uniqueCourses.map((course) => (
                            <TableHead key={course} className="text-center min-w-[200px] whitespace-nowrap">{course}</TableHead>
                            ))}
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {matrixData.map((emp) => (
                            <TableRow key={emp.employee}>
                            <TableCell className="font-medium">{emp.employee}</TableCell>
                            <TableCell>{emp.role}</TableCell>
                            {uniqueCourses.map((courseName) => {
                                const courseData = emp.courses[courseName];
                                const status = courseData?.status || 'Not Enrolled';
                                const dueDate = courseData?.dueDate;
                                return (
                                <TableCell key={courseName} className="text-center">
                                    <div className="flex justify-center">
                                        {getStatusIcon(status, dueDate)}
                                    </div>
                                </TableCell>
                                );
                            })}
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </CardContent>
    </Card>
  );
}
