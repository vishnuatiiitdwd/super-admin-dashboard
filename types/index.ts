// types/index.ts
import React from "react";

export type StatCardProps = { title: string; value: string; change: string; trend: "up" | "down"; icon: React.ReactNode; };
export type AdminOrg = { id: string; orgName: string; adminName: string; users: number; status: 'Active' | 'Idle'; activeLeads: number; lastLogin: string; };
export type SubscriptionPlan = { plan: string; orgs: number; avgUsage: string; renewalDate: string; revenue: string; };
export type Alert = { id: string; title: string; status: 'Pending' | 'Completed'; date: string; type: 'error' | 'warning' | 'success'; };
export type BillingInvoice = { invoice: string; organization: string; plan: string; renewal: string; amount: string; status: 'Paid' | 'Due'; };
export type SystemUsageLog = { date: string; organization: string; apiCalls: number; activeSessions: number; modelLoad: string; };
export type AccessControlEntry = { organization: string; users: number; plan: string; access: boolean; lastModified: string; };