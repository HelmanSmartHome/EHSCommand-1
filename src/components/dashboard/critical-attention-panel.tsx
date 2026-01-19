import type { CriticalAction } from '@/lib/types';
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
import { AlertTriangle } from 'lucide-react';
import { TimeAgo } from '@/components/time-ago';

export function CriticalAttentionPanel({ data }: { data: CriticalAction[] }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-accent" />
          <CardTitle>Critical Attention</CardTitle>
        </div>
        <CardDescription>
          High-risk items requiring immediate focus.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="flex h-24 items-center justify-center text-muted-foreground">
            No critical items requiring attention.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Owner</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.description}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.type === 'Overdue Action'
                          ? 'destructive'
                          : 'accent'
                      }
                    >
                      {item.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <TimeAgo date={item.dueDate} />
                  </TableCell>
                  <TableCell>{item.owner}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
