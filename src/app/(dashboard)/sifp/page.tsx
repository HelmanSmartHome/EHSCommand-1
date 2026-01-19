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
import { CheckCircle2, AlertCircle, PlusCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import type { SifpIncident } from '@/lib/types';
import Link from 'next/link';

const classificationVariants: Record<SifpIncident['classification'], 'accent' | 'success' | 'warning'> = {
  Yes: 'accent',
  No: 'success',
  'Under Review': 'warning',
};

export default function SifpPage() {
  const sifpIncidentsData: SifpIncident[] = [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="SIFp Management"
        description="Centralized registry for identifying, tracking, and controlling high-risk events."
      >
        <Button asChild>
          <Link href="/sifp/new">
            <PlusCircle />
            New SIFp Incident
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Energy Source</TableHead>
                <TableHead>SIFp Class</TableHead>
                <TableHead>Controls</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sifpIncidentsData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No SIFp incidents found.
                  </TableCell>
                </TableRow>
              ) : (
                sifpIncidentsData.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-medium">{incident.id}</TableCell>
                    <TableCell>{incident.date}</TableCell>
                    <TableCell>{incident.description}</TableCell>
                    <TableCell>{incident.energySource}</TableCell>
                    <TableCell>
                      <Badge
                        variant={classificationVariants[incident.classification]}
                      >
                        {incident.classification}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {incident.controlsVerified ? (
                        <Badge variant="success">
                          <CheckCircle2 className="mr-1 h-3 w-3" /> Verified
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          <AlertCircle className="mr-1 h-3 w-3" /> Not Verified
                        </Badge>
                      )}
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
