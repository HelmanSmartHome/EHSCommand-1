'use client';

import { trainingRecordsData } from '@/lib/mock-data';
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

const getStatusIcon = (status: TrainingRecord['status'] | 'Not Enrolled') => {
    let colorClass = 'bg-gray-300';
    let title = 'Not Enrolled';
    switch (status) {
        case 'Compliant':
            colorClass = 'bg-green-500';
            title = 'Compliant';
            break;
        case 'Expiring Soon':
            colorClass = 'bg-yellow-500';
            title = 'Expiring Soon';
            break;
        case 'Overdue':
            colorClass = 'bg-red-500';
            title = 'Overdue';
            break;
    }
    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger>
                    <div className={cn("h-4 w-4 rounded-full", colorClass)} />
                </TooltipTrigger>
                <TooltipContent>
                    <p>{title}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

export function TrainingMatrix() {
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
                            return (
                            <TableCell key={courseName} className="text-center">
                                <div className="flex justify-center">
                                    {getStatusIcon(status)}
                                </div>
                            </TableCell>
                            );
                        })}
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>
  );
}
