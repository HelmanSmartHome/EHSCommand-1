import type {
  Kpi,
  SifpIncident,
  CapaAction,
  Inspection,
  TrainingRecord,
  CommunicationTemplate,
  CriticalAction,
} from '@/lib/types';
import { subDays, format } from 'date-fns';

export const kpiData: Kpi[] = [
  {
    title: 'Overdue Actions',
    value: '12',
    change: '+3',
    changeType: 'increase',
    description: 'Actions past their due date',
  },
  {
    title: 'Actions Due (7 Days)',
    value: '8',
    change: '-2',
    changeType: 'decrease',
    description: 'Actions due in the next week',
  },
  {
    title: 'Open SIFp Items',
    value: '4',
    description: 'High-risk items under review',
  },
  {
    title: 'Closed Actions (MTD)',
    value: '27',
    description: 'Actions closed this month',
  },
];

export const sifpVsNonSifpData = [
  { date: 'Jan 23', SIFp: 2, 'Non-SIFp': 15 },
  { date: 'Feb 23', SIFp: 1, 'Non-SIFp': 18 },
  { date: 'Mar 23', SIFp: 3, 'Non-SIFp': 12 },
  { date: 'Apr 23', SIFp: 2, 'Non-SIFp': 20 },
  { date: 'May 23', SIFp: 4, 'Non-SIFp': 14 },
  { date: 'Jun 23', SIFp: 1, 'Non-SIFp': 19 },
];

export const capaAgingData = [
  { name: '0-30 Days', value: 45 },
  { name: '31-60 Days', value: 25 },
  { name: '61-90 Days', value: 15 },
  { name: '90+ Days', value: 8 },
];

export const criticalActionsData: CriticalAction[] = [
  {
    id: 'CA-001',
    description: 'Fix guard on Conveyor #3',
    type: 'Overdue Action',
    dueDate: format(subDays(new Date(), 15), 'yyyy-MM-dd'),
    owner: 'John Doe',
  },
  {
    id: 'SIFP-002-C1',
    description: 'Verify LOTO for crane maintenance',
    type: 'SIFp Control Gap',
    dueDate: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    owner: 'Jane Smith',
  },
  {
    id: 'CA-003',
    description: 'Update chemical spill procedure',
    type: 'Overdue Action',
    dueDate: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    owner: 'Mike Brown',
  },
];

export const sifpIncidentsData: SifpIncident[] = [
  {
    id: 'SIFP-001',
    date: '2023-05-15',
    description: 'Near miss with forklift in warehouse',
    energySource: 'Mobile Equipment',
    taskType: 'Material Handling',
    severity: 4,
    likelihood: 2,
    classification: 'Yes',
    controlsVerified: true,
  },
  {
    id: 'SIFP-002',
    date: '2023-06-02',
    description: 'Employee hand briefly caught in machine press',
    energySource: 'Mechanical',
    taskType: 'Operation',
    severity: 5,
    likelihood: 1,
    classification: 'Under Review',
    controlsVerified: false,
  },
  {
    id: 'SIFP-003',
    date: '2023-06-20',
    description: 'Scaffolding collapse with no injuries',
    energySource: 'Gravity',
    taskType: 'Construction',
    severity: 5,
    likelihood: 2,
    classification: 'Yes',
    controlsVerified: false,
  },
];

export const capaActionsData: CapaAction[] = [
  {
    id: 'CAPA-001',
    description: 'Install new guarding on Machine X',
    owner: 'Maintenance Dept',
    priority: 'Critical',
    dueDate: '2023-07-15',
    status: 'In Progress',
    source: 'SIFP-002',
  },
  {
    id: 'CAPA-002',
    description: 'Retrain all forklift operators on new traffic rules',
    owner: 'Sarah Connor',
    priority: 'High',
    dueDate: '2023-08-01',
    status: 'Open',
    source: 'SIFP-001',
  },
  {
    id: 'CAPA-003',
    description: 'Review and update ergonomics assessment for assembly line',
    owner: 'John Doe',
    priority: 'Medium',
    dueDate: '2023-07-20',
    status: 'Completed',
    source: 'Audit-004',
  },
    {
    id: 'CAPA-004',
    description: 'Conduct JSA for scaffolding assembly',
    owner: 'Construction Lead',
    priority: 'Critical',
    dueDate: '2023-06-25',
    status: 'Overdue',
    source: 'SIFP-003',
  },
];

export const inspectionsData: Inspection[] = [
  {
    id: 'INSP-001',
    title: 'Weekly Workshop Safety Walkthrough',
    inspector: 'David Lee',
    scheduleDate: '2023-07-03',
    status: 'Completed',
  },
  {
    id: 'INSP-002',
    title: 'Monthly Fire Extinguisher Check',
    inspector: 'Safety Team',
    scheduleDate: '2023-07-05',
    status: 'In Progress',
  },
  {
    id: 'INSP-003',
    title: 'ISO 45001 Internal Audit - Section 8',
    inspector: 'Jane Smith',
    scheduleDate: '2023-07-10',
    status: 'Scheduled',
  },
  {
    id: 'INSP-004',
    title: 'Ergonomics Review - Packing Area',
    inspector: 'John Doe',
    scheduleDate: '2023-06-28',
    status: 'Follow-up Required',
  },
];

export const trainingRecordsData: TrainingRecord[] = [
  {
    id: 'TR-001',
    employee: 'John Smith',
    department: 'Manufacturing',
    role: 'Operator',
    course: 'Lockout/Tagout',
    status: 'Compliant',
    dueDate: '2024-01-15',
  },
  {
    id: 'TR-002',
    employee: 'Emily White',
    department: 'Warehouse',
    role: 'Forklift Driver',
    course: 'Forklift Operator Safety',
    status: 'Expiring Soon',
    dueDate: '2023-08-10',
  },
  {
    id: 'TR-003',
    employee: 'Michael Johnson',
    department: 'Maintenance',
    role: 'Electrician',
    course: 'Arc Flash Safety (NFPA 70E)',
    status: 'Overdue',
    dueDate: '2023-05-20',
  },
  {
    id: 'TR-004',
    employee: 'Jessica Brown',
    department: 'Manufacturing',
    role: 'Team Lead',
    course: 'Incident Investigation',
    status: 'Compliant',
    dueDate: '2023-11-30',
  },
];

export const commsTemplatesData: CommunicationTemplate[] = [
    { id: "daily", title: "Daily Safety Huddle", description: "Quick template for morning safety briefs and status checks." },
    { id: "weekly", title: "Weekly Safety Summary", description: "Report on weekly KPIs, incidents, and upcoming actions." },
    { id: "monthly", title: "Monthly Performance Report", description: "Comprehensive review of the month's safety performance for leadership." },
    { id: "quarterly", title: "Quarterly Business Review", description: "High-level strategic safety review for executive leadership." },
    { id: "annual", title: "Annual EHS Report", description: "Year-end summary of all safety activities and performance metrics." },
    { id: "incident_alert", title: "Incident Alert", description: "Immediate communication template for significant incidents." },
]
