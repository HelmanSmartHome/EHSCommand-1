import type { CommunicationTemplate } from '@/lib/types';

export const commsTemplates: CommunicationTemplate[] = [
    { id: "daily", title: "Daily Safety Huddle", description: "Quick template for morning safety briefs and status checks." },
    { id: "weekly", title: "Weekly Safety Summary", description: "Report on weekly KPIs, incidents, and upcoming actions." },
    { id: "monthly", title: "Monthly Performance Report", description: "Comprehensive review of the month's safety performance for leadership." },
    { id: "quarterly", title: "Quarterly Business Review", description: "High-level strategic safety review for executive leadership." },
    { id: "annual", title: "Annual EHS Report", description: "Year-end summary of all safety activities and performance metrics." },
    { id: "incident_alert", title: "Incident Alert", description: "Immediate communication template for significant incidents." },
];
