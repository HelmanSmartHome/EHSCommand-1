export type Kpi = {
  title: string;
  value: string;
  change?: string;
  changeType?: 'increase' | 'decrease';
  description: string;
};

export type SifpIncident = {
  id: string;
  date: string;
  description: string;
  energySource: string;
  taskType: string;
  severity: number;
  likelihood: number;
  classification: 'Yes' | 'No' | 'Under Review';
  controlsVerified: boolean;
};

export type CapaAction = {
  id: string;
  description: string;
  owner: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Overdue';
  source: string;
};

export type Inspection = {
  id: string;
  title: string;
  inspector: string;
  scheduleDate: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Follow-up Required';
};

export type TrainingRecord = {
  id: string;
  employee: string;
  department: string;
  role: string;
  course: string;
  status: 'Compliant' | 'Expiring Soon' | 'Overdue';
  dueDate: string;
};

export type CommunicationTemplate = {
  id: string;
  title: string;
  description: string;
};

export type CriticalAction = {
  id: string;
  description: string;
  type: 'Overdue Action' | 'SIFp Control Gap';
  dueDate: string;
  owner: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  dueDate: string;
};
