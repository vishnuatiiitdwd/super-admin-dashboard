"use client";

import React from 'react';
import { XCircle, AlertTriangle, CheckCircle, MoreVertical } from "lucide-react";
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import CircularProgress from '../components/ui/CircularProgress';
import { MOCK_STATS, MOCK_ADMIN_ORGS, MOCK_SUBSCRIPTION_PLANS, MOCK_ALERTS, handleAction } from '../data/mockData';
import { AdminOrg, SubscriptionPlan, Alert } from '../types';

// --- Internal Sub-Components for Dashboard ---

const AdminOrgsTable = ({ data }: { data: AdminOrg[] }) => (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 overflow-hidden">
        <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-lg text-slate-800">Admins & Organizations Overview</h2>
            <button
                onClick={() => handleAction('View All Orgs', 'N/A')}
                className="text-sm text-indigo-600 hover:underline">View all</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
                    <tr>
                        <th className="px-2 py-3 font-semibold">Organization</th>
                        <th className="px-2 py-3 font-semibold">Admin Name</th>
                        <th className="px-2 py-3 font-semibold">Users</th>
                        <th className="px-2 py-3 font-semibold">Status</th>
                        <th className="px-2 py-3 font-semibold">Active Leads</th>
                        <th className="px-2 py-3 font-semibold">Last Login</th>
                        <th className="px-2 py-3 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-slate-600">
                    {data.map((org) => (
                        <tr key={org.id} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="px-2 py-4 font-medium text-slate-800">{org.orgName}</td>
                            <td className="px-2 py-4">{org.adminName}</td>
                            <td className="px-2 py-4">{org.users}</td>
                            <td className="px-2 py-4"><Badge status={org.status}>{org.status}</Badge></td>
                            <td className="px-2 py-4">{org.activeLeads.toLocaleString()}</td>
                            <td className="px-2 py-4 text-slate-500">{org.lastLogin}</td>
                            <td className="px-2 py-4 text-right">
                                <div className="flex justify-end gap-2 text-indigo-600">
                                    <button onClick={() => handleAction('View Org', org.id)} className="text-xs hover:underline">View</button>
                                    <button onClick={() => handleAction('Suspend Org', org.id)} className="text-xs hover:underline">Suspend</button>
                                    <button onClick={() => handleAction('More Org', org.id)} className="text-xs hover:underline">More</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const SubscriptionTable = ({ data }: { data: SubscriptionPlan[] }) => (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 overflow-hidden mt-6">
        <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-lg text-slate-800">Subscription & Billing Summary</h2>
            <button
                onClick={() => handleAction('View All Subscriptions', 'N/A')}
                className="text-sm text-indigo-600 hover:underline">View all</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
                    <tr>
                        <th className="px-2 py-3 font-semibold">Plan</th>
                        <th className="px-2 py-3 font-semibold">Orgs per Plan</th>
                        <th className="px-2 py-3 font-semibold">Avg Usage</th>
                        <th className="px-2 py-3 font-semibold">Renewal Date</th>
                        <th className="px-2 py-3 font-semibold text-right">Revenue</th>
                    </tr>
                </thead>
                <tbody className="text-slate-600">
                    {data.map((plan) => (
                        <tr key={plan.plan} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="px-2 py-4 font-medium text-slate-800">{plan.plan}</td>
                            <td className="px-2 py-4">{plan.orgs}</td>
                            <td className="px-2 py-4">{plan.avgUsage}</td>
                            <td className="px-2 py-4">{plan.renewalDate}</td>
                            <td className="px-2 py-4 text-right font-medium text-slate-800">{plan.revenue}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const AlertsPanel = ({ data }: { data: Alert[] }) => (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col">
        <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg text-slate-800">Alerts</h2>
            <button
                onClick={() => handleAction('View All Alerts', 'N/A')}
                className="text-sm text-indigo-600 hover:underline">View all</button>
        </div>
        <div className="space-y-3">
            {data.map((alert) => (
                <div key={alert.id} className="p-3 bg-slate-50 rounded-lg text-sm border border-slate-100 flex justify-between items-start hover:shadow-sm transition-shadow">
                    <div className="flex gap-3">
                        {alert.type === 'error' && <XCircle size={18} className="text-red-500 mt-1 shrink-0" />}
                        {alert.type === 'warning' && <AlertTriangle size={18} className="text-orange-500 mt-1 shrink-0" />}
                        {alert.type === 'success' && <CheckCircle size={18} className="text-green-500 mt-1 shrink-0" />}
                        <div>
                            <p className="font-medium text-slate-700">{alert.title}</p>
                            <div className="flex gap-3 mt-1 text-xs">
                                <Badge status={alert.status === 'Completed' ? 'Paid' : 'Due'}>{alert.status}</Badge>
                                <span className="text-slate-400">{alert.date}</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => handleAction('More Alert Detail', alert.id)} className="p-1 text-slate-400 hover:text-slate-800">
                        <MoreVertical size={16} />
                    </button>
                </div>
            ))}
        </div>
    </div>
);

const RecentActivityPanel = () => {
    const MOCK_RECENT_ACTIVITY = [
        { id: "r1", text: "Admin Sarah Lee created 5 new users.", date: "Sep 24, 2023 10:00 am" },
        { id: "r2", text: "Org Apex Growth added new campaign flow.", date: "Sep 24, 2023 10:00 am" },
        { id: "r3", text: "System maintenance completed successfully.", date: "Sep 24, 2023 10:00 am" },
    ];
    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg text-slate-800">Recent Activities</h2>
                <button
                    onClick={() => handleAction('View All Activities', 'N/A')}
                    className="text-sm text-indigo-600 hover:underline">View all</button>
            </div>
            <div className="space-y-4">
                {MOCK_RECENT_ACTIVITY.map((activity) => (
                    <div key={activity.id} className="text-sm border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
                        <p className="text-slate-700">{activity.text}</p>
                        <p className="text-xs text-slate-400 mt-1">{activity.date}</p>
                    </div>
                ))}
            </div>
        </div>
    )
};

// --- Main View Component ---

const DashboardView = () => {
    const systemHealthData = {
        serverLoad: 27, activeAPI: 73, errorRate: 0.3, overallStatus: 'Good'
    };

    return (
        <div className="animate-in fade-in duration-500 space-y-6">
            <h1 className="text-2xl font-bold text-slate-800">Super Admin Dashboard</h1>

            {/* 1. STATS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {MOCK_STATS.map((stat, i) => <StatCard key={i} data={stat} />)}
            </div>

            {/* 2. ADMIN TABLE AND RIGHT COLUMN */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <AdminOrgsTable data={MOCK_ADMIN_ORGS} />
                    <SubscriptionTable data={MOCK_SUBSCRIPTION_PLANS} />
                </div>
                <div className="flex flex-col gap-6">
                    <AlertsPanel data={MOCK_ALERTS} />
                    <RecentActivityPanel />
                </div>
            </div>

            {/* 3. SYSTEM HEALTH (BOTTOM ROW) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col items-center">
                    <h2 className="font-bold text-lg text-slate-800 self-start mb-6">System Health</h2>

                    <div className="relative flex justify-center items-center w-52 h-52 shrink-0">
                        <div className="absolute"><CircularProgress size={180} percentage={100} color="#f1f5f9" strokeWidth={10} /></div>
                        <div className="absolute"><CircularProgress size={160} percentage={systemHealthData.errorRate} color="#f87171" strokeWidth={10} /></div>
                        <div className="absolute"><CircularProgress size={140} percentage={systemHealthData.serverLoad} color="#facc15" strokeWidth={10} /></div>
                        <div className="absolute"><CircularProgress size={120} percentage={systemHealthData.activeAPI} color="#6366f1" strokeWidth={10} /></div>

                        <div className="absolute text-center">
                            <div className="text-xs text-slate-400 uppercase">SUMMARY</div>
                            <div className="text-xl font-bold text-emerald-500">{systemHealthData.overallStatus}</div>
                        </div>
                    </div>

                    <div className="w-full mt-8 space-y-3">
                        <div className="text-sm">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-medium text-slate-700">Server Load</span>
                                <span className="text-indigo-600 font-bold">{systemHealthData.serverLoad}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div className="bg-indigo-500 h-2 rounded-full" style={{width: `${systemHealthData.serverLoad}%`}}></div>
                            </div>
                        </div>
                        <div className="text-sm">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-medium text-slate-700">Active API</span>
                                <span className="text-cyan-500 font-bold">{systemHealthData.activeAPI}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div className="bg-cyan-400 h-2 rounded-full" style={{width: `${systemHealthData.activeAPI}%`}}></div>
                            </div>
                        </div>
                        <div className="text-sm">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-medium text-slate-700">Error Rate</span>
                                <span className="text-red-500 font-bold">{systemHealthData.errorRate}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div className="bg-red-500 h-2 rounded-full" style={{width: `${systemHealthData.errorRate}%`}}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                    <h2 className="font-bold text-lg text-slate-800 mb-4">Few other charts could include</h2>
                    <div className="text-slate-500 space-y-2">
                        <p>- Organization Growth Over Time (Line Chart)</p>
                        <p>- AI Message Sentiment Overview (Donut Chart but need to think on data visualization)</p>
                        <p>- Flow Volume (Bar Chart)</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardView;