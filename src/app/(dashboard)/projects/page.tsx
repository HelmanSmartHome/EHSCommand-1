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
import type { Project } from '@/lib/types';
import Link from 'next/link';

const priorityVariants: Record<Project['priority'], 'destructive' | 'accent' | 'secondary'> = {
  High: 'destructive',
  Medium: 'accent',
  Low: 'secondary',
};

const statusVariants: Record<Project['status'], 'secondary' | 'default' | 'success' | 'warning'> = {
    'Not Started': 'secondary',
    'In Progress': 'default',
    'Completed': 'success',
    'On Hold': 'warning',
}

export default function ProjectsPage() {
  const projectsData: Project[] = [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Project Planner"
        description="Track your EHS projects from start to finish."
      >
        <Button asChild>
          <Link href="/projects/new">
            <PlusCircle />
            New Project
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Name</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Target Date</TableHead>
                <TableHead>ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projectsData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No projects found. Start by creating a new project.
                  </TableCell>
                </TableRow>
              ) : (
                projectsData.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="font-medium">{project.name}</TableCell>
                    <TableCell>
                      <Badge variant={priorityVariants[project.priority]}>{project.priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[project.status]}>{project.status}</Badge>
                    </TableCell>
                    <TableCell>{project.dueDate}</TableCell>
                    <TableCell className="text-muted-foreground">{project.id}</TableCell>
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
