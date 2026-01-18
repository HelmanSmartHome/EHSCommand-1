import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { CheckCircle2, AlertCircle, Clock, PlusCircle } from 'lucide-react';
import { sifpIncidentsData } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';

const classificationStyles = {
  Yes: 'border-accent text-accent',
  No: 'border-green-500 text-green-600',
  'Under Review': 'border-yellow-500 text-yellow-600',
};

export default function SifpPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="SIFp Management"
        description="Centralized registry for identifying, tracking, and controlling high-risk events."
      >
        <Button>
          <PlusCircle />
          New SIFp Incident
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
              {sifpIncidentsData.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-medium">{incident.id}</TableCell>
                  <TableCell>{incident.date}</TableCell>
                  <TableCell>{incident.description}</TableCell>
                  <TableCell>{incident.energySource}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={classificationStyles[incident.classification]}
                    >
                      {incident.classification}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {incident.controlsVerified ? (
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                        <CheckCircle2 className="mr-1 h-3 w-3" /> Verified
                      </Badge>
                    ) : (
                      <Badge variant="destructive">
                        <AlertCircle className="mr-1 h-3 w-3" /> Not Verified
                      </Badge>
                    )}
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
