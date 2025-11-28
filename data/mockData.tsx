// data/mockData.ts
import { Layers, Users, Zap, Clock, DollarSign, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { StatCardProps, AdminOrg, SubscriptionPlan, Alert, BillingInvoice, SystemUsageLog, AccessControlEntry } from "@/types";

export const MOCK_STATS: StatCardProps[] = [
    { title: "Total Organizations", value: "128", change: "453", trend: "up", icon: <Layers size={20} className="text-indigo-600" /> },
    { title: "Active Admin", value: "412", change: "453", trend: "up", icon: <Users size={20} className="text-indigo-600" /> },
    { title: "Total Users", value: "6,947", change: "53", trend: "up", icon: <Users size={20} className="text-indigo-600" /> },
    { title: "Active Conversations", value: "18,320", change: "10%", trend: "up", icon: <Zap size={20} className="text-indigo-600" /> },
    { title: "API Uptime", value: "99.98%", change: "4%", trend: "up", icon: <Clock size={20} className="text-indigo-600" /> },
    { title: "Revenue this month", value: "$85k", change: "4%", trend: "up", icon: <DollarSign size={20} className="text-indigo-600" /> },
];

export const MOCK_ADMIN_ORGS: AdminOrg[] = [
    { id: "1", orgName: "Apex Growth Co.", adminName: "Sarah Lee", users: 42, status: "Active", activeLeads: 3170, lastLogin: "2 hrs ago" },
    { id: "2", orgName: "Nova Digital", adminName: "Sarah Lee", users: 28, status: "Active", activeLeads: 872, lastLogin: "1 day ago" },
    { id: "3", orgName: "Nova Digital", adminName: "James Carter", users: 28, status: "Active", activeLeads: 872, lastLogin: "2 hrs ago" },
    { id: "4", orgName: "Nova Digital", adminName: "James Carter", users: 28, status: "Idle", activeLeads: 872, lastLogin: "1 day ago" },
];

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
    { plan: "Starter", orgs: 47, avgUsage: "76%", renewalDate: "22 Oct 2025", revenue: "$12,400" },
    { plan: "Pro", orgs: 59, avgUsage: "79%", renewalDate: "25 Oct 2025", revenue: "$48,950" },
    { plan: "Enterprise", orgs: 23, avgUsage: "85%", renewalDate: "Rolling", revenue: "$87,180" },
];

export const MOCK_ALERTS: Alert[] = [
    { id: "a1", title: "Registration failed for 'LeadTrack CRM'", status: "Pending", date: "Sep 24, 2023 10:00 am", type: "error" },
    { id: "a2", title: "Message delivery errors spiked 12%", status: "Pending", date: "Sep 24, 2023 10:00 am", type: "warning" },
    { id: "a3", title: "All integrations stable.", status: "Completed", date: "Sep 24, 2023 10:00 am", type: "success" },
];

export const MOCK_SYSTEM_USAGE: SystemUsageLog[] = [
    { date: "2025-11-30", organization: "Apex Growth Co.", apiCalls: 3219, activeSessions: 42, modelLoad: "74%" },
    { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "60%" },
    { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "90%" },
    { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "20%" },
    { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "60%" },
    { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "40%" },
];

export const MOCK_AI_TRAINING = MOCK_SYSTEM_USAGE; // Reusing logic for brevity

export const MOCK_ACCESS_CONTROL: AccessControlEntry[] = [
    { organization: "Apex Growth Co.", users: 42, plan: "Pro", access: true, lastModified: "yesterday" },
    { organization: "Nova Digital", users: 28, plan: "Business", access: true, lastModified: "6 hours ago" },
    { organization: "Nova Digital", users: 28, plan: "Business", access: false, lastModified: "2 hours ago" },
    { organization: "Nova Digital", users: 28, plan: "Starter", access: false, lastModified: "yesterday" },
    { organization: "Nova Digital", users: 28, plan: "Pro", access: false, lastModified: "yesterday" },
    { organization: "Nova Digital", users: 28, plan: "Starter", access: true, lastModified: "yesterday" },
];

export const handleAction = (action: string, id: string) => {
    console.log(`Action: ${action} triggered for ID: ${id}`);
    alert(`Simulating action: ${action} on item ${id}`);
};