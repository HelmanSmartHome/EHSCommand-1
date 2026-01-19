import { Button } from '@/components/ui/button';
import {
  PlusCircle,
  Eye,
  FileText,
} from 'lucide-react';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { SifpTrendChart } from '@/components/dashboard/sifp-trend-chart';
import { CapaAgingChart } from '@/components/dashboard/capa-aging-chart';
import { CriticalAttentionPanel } from '@/components/dashboard/critical-attention-panel';
import Link from 'next/link';
import type { Kpi, CriticalAction } from '@/lib/types';

const kpiData: Kpi[] = [
  {
    title: 'Overdue Actions',
    value: '0',
    description: 'Actions past their due date',
  },
  {
    title: 'Actions Due (7 Days)',
    value: '0',
    description: 'Actions due in the next week',
  },
  {
    title: 'Open SIFp Items',
    value: '0',
    description: 'High-risk items under review',
  },
  {
    title: 'Closed Actions (MTD)',
    value: '0',
    description: 'Actions closed this month',
  },
];

const sifpVsNonSifpData: { date: string, 'SIFp': number, 'Non-SIFp': number }[] = [];
const capaAgingData: { name: string, value: number }[] = [];
const criticalActionsData: CriticalAction[] = [];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Command Center
        </h1>
        <div className="flex shrink-0 gap-2">
          <Button asChild>
            <Link href="/engagements">
              <PlusCircle />
              Log Engagement
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/inspections/new">
              <Eye />
              Start Inspection
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/communications">
              <FileText />
              Create Communication
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SifpTrendChart data={sifpVsNonSifpData} />
        <CapaAgingChart data={capaAgingData} />
      </div>

      <div>
        <CriticalAttentionPanel data={criticalActionsData} />
      </div>
    </div>
  );
}
