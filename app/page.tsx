// "use client";

// import React, { useState } from "react";
// import {
//   LayoutDashboard, Users, Settings, Activity, Bell, Search, MoreVertical, DollarSign, Zap, Clock,
//   AlertTriangle, CheckCircle, XCircle, ChevronLeft, ChevronRight, LogOut, Filter, Download, Trash2, Edit2, Shield,
//   CreditCard, Lock, TrendingUp, TrendingDown, Layers, Dices, BarChart3, ToggleLeft, Cpu
// } from "lucide-react";

// // --- TYPES ---
// type StatCardProps = { title: string; value: string; change: string; trend: "up" | "down"; icon: React.ReactNode; };
// type AdminOrg = { id: string; orgName: string; adminName: string; users: number; status: 'Active' | 'Idle'; activeLeads: number; lastLogin: string; };
// type SubscriptionPlan = { plan: string; orgs: number; avgUsage: string; renewalDate: string; revenue: string; };
// type Alert = { id: string; title: string; status: 'Pending' | 'Completed'; date: string; type: 'error' | 'warning' | 'success'; };

// // NEW TYPES from Screenshots
// type BillingInvoice = { invoice: string; organization: string; plan: string; renewal: string; amount: string; status: 'Paid' | 'Due'; };
// type SystemUsageLog = { date: string; organization: string; apiCalls: number; activeSessions: number; modelLoad: string; };
// type AccessControlEntry = { organization: string; users: number; plan: string; access: boolean; lastModified: string; };


// // --- HIGH-FIDELITY MOCK DATA ---

// // Dashboard Data (From Screenshot 2025-11-25 at 5.17.12 PM.jpg)
// const MOCK_STATS: StatCardProps[] = [
//     { title: "Total Organizations", value: "128", change: "453", trend: "up", icon: <Layers size={20} className="text-indigo-600" /> },
//     { title: "Active Admin", value: "412", change: "453", trend: "up", icon: <Users size={20} className="text-indigo-600" /> },
//     { title: "Total Users", value: "6,947", change: "53", trend: "up", icon: <Users size={20} className="text-indigo-600" /> },
//     { title: "Active Conversations", value: "18,320", change: "10%", trend: "up", icon: <Zap size={20} className="text-indigo-600" /> },
//     { title: "API Uptime", value: "99.98%", change: "4%", trend: "up", icon: <Clock size={20} className="text-indigo-600" /> },
//     { title: "Revenue this month", value: "$85k", change: "4%", trend: "up", icon: <DollarSign size={20} className="text-indigo-600" /> },
// ];
// const MOCK_ADMIN_ORGS: AdminOrg[] = [
//     { id: "1", orgName: "Apex Growth Co.", adminName: "Sarah Lee", users: 42, status: "Active", activeLeads: 3170, lastLogin: "2 hrs ago" },
//     { id: "2", orgName: "Nova Digital", adminName: "Sarah Lee", users: 28, status: "Active", activeLeads: 872, lastLogin: "1 day ago" },
//     { id: "3", orgName: "Nova Digital", adminName: "James Carter", users: 28, status: "Active", activeLeads: 872, lastLogin: "2 hrs ago" },
//     { id: "4", orgName: "Nova Digital", adminName: "James Carter", users: 28, status: "Idle", activeLeads: 872, lastLogin: "1 day ago" },
// ];
// const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
//     { plan: "Starter", orgs: 47, avgUsage: "76%", renewalDate: "22 Oct 2025", revenue: "$12,400" },
//     { plan: "Pro", orgs: 59, avgUsage: "79%", renewalDate: "25 Oct 2025", revenue: "$48,950" },
//     { plan: "Enterprise", orgs: 23, avgUsage: "85%", renewalDate: "Rolling", revenue: "$87,180" },
// ];
// const MOCK_ALERTS: Alert[] = [
//     { id: "a1", title: "Registration failed for 'LeadTrack CRM'", status: "Pending", date: "Sep 24, 2023 10:00 am", type: "error" },
//     { id: "a2", title: "Message delivery errors spiked 12%", status: "Pending", date: "Sep 24, 2023 10:00 am", type: "warning" },
//     { id: "a3", title: "All integrations stable.", status: "Completed", date: "Sep 24, 2023 10:00 am", type: "success" },
// ];

// // Billing Data (From Screenshot 2025-11-25 at 5.44.11 PM.jpg)
// const MOCK_BILLING_STATS: StatCardProps[] = [
//     { title: "Total Revenue", value: "$12,800", change: "453", trend: "up", icon: <DollarSign size={20} className="text-indigo-600" /> },
//     { title: "Monthly Average Revenue", value: "$10,000", change: "453", trend: "up", icon: <TrendingUp size={20} className="text-indigo-600" /> },
//     { title: "Paid Invoices", value: "6,947", change: "53", trend: "up", icon: <CheckCircle size={20} className="text-indigo-600" /> },
//     { title: "Outstanding", value: "$4,120", change: "453", trend: "down", icon: <AlertTriangle size={20} className="text-indigo-600" /> },
//     { title: "Revenue this month", value: "$85k", change: "4%", trend: "up", icon: <DollarSign size={20} className="text-indigo-600" /> },
// ];

// const MOCK_BILLING_INVOICES: BillingInvoice[] = [
//     { invoice: "Inv-20922", organization: "Apex Growth Co.", plan: "Pro", renewal: "2025-11-30", amount: "$1,289 USD", status: "Paid" },
//     { invoice: "Inv-20928", organization: "Nova Digital", plan: "Business", renewal: "2025-11-30", amount: "$1,099 USD", status: "Paid" },
//     { invoice: "Inv-20920", organization: "Nova Digital", plan: "Business", renewal: "2025-11-30", amount: "$1,200 USD", status: "Paid" },
//     { invoice: "Inv-2090D", organization: "Nova Digital", plan: "Starter", renewal: "2025-11-30", amount: "$1,289 USD", status: "Due" },
//     { invoice: "Inv-20920", organization: "Nova Digital", plan: "Pro", renewal: "2025-11-30", amount: "$1,289 USD", status: "Due" },
//     { invoice: "Inv-2090D", organization: "Nova Digital", plan: "Starter", renewal: "2025-11-30", amount: "$1,289 USD", status: "Paid" },
// ];

// // System Usage Data (From Screenshot 2025-11-25 at 5.43.40 PM.jpg)
// const MOCK_SYSTEM_USAGE: SystemUsageLog[] = [
//     { date: "2025-11-30", organization: "Apex Growth Co.", apiCalls: 3219, activeSessions: 42, modelLoad: "74%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "60%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "90%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "20%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "60%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "40%" },
// ];

// // AI Training Data (From Screenshot 2025-11-25 at 5.43.47 PM.jpg)
// const MOCK_AI_TRAINING: SystemUsageLog[] = [
//     { date: "2025-11-30", organization: "Apex Growth Co.", apiCalls: 3219, activeSessions: 42, modelLoad: "74%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "60%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "90%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "20%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "60%" },
//     { date: "2025-11-30", organization: "Nova Digital", apiCalls: 872, activeSessions: 28, modelLoad: "40%" },
// ];

// // Access Control Data (From Screenshot 2025-11-25 at 5.43.54 PM.jpg)
// const MOCK_ACCESS_CONTROL: AccessControlEntry[] = [
//     { organization: "Apex Growth Co.", users: 42, plan: "Pro", access: true, lastModified: "yesterday" },
//     { organization: "Nova Digital", users: 28, plan: "Business", access: true, lastModified: "6 hours ago" },
//     { organization: "Nova Digital", users: 28, plan: "Business", access: false, lastModified: "2 hours ago" },
//     { organization: "Nova Digital", users: 28, plan: "Starter", access: false, lastModified: "yesterday" },
//     { organization: "Nova Digital", users: 28, plan: "Pro", access: false, lastModified: "yesterday" },
//     { organization: "Nova Digital", users: 28, plan: "Starter", access: true, lastModified: "yesterday" },
// ];

// // --- HANDLERS (Simulating production actions) ---
// const handleAction = (action: string, id: string) => {
//     console.log(`Action: ${action} triggered for ID: ${id}`);
//     alert(`Simulating action: ${action} on item ${id}`);
// };

// // --- REUSABLE UI COMPONENTS ---

// const StatCard = ({ data }: { data: StatCardProps }) => (
//   <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
//     <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">{data.icon}</div>
//     <div className="min-w-0">
//       <p className="text-xs font-medium text-slate-500 mb-1 truncate">{data.title}</p>
//       <div className="flex items-baseline gap-2 flex-wrap">
//         <h3 className="text-xl font-bold text-slate-800">{data.value}</h3>
//         <span className={`text-xs font-medium flex items-center ${data.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
//             {data.trend === 'up' ? '▲' : '▼'} {data.change}
//         </span>
//       </div>
//     </div>
//   </div>
// );

// const Badge = ({ children, status }: { children: React.ReactNode, status: 'Active' | 'Idle' | 'Paid' | 'Due' }) => {
//     const styles = {
//         'Active': "bg-emerald-50 text-emerald-600 border-emerald-100",
//         'Idle': "bg-yellow-50 text-yellow-600 border-yellow-100",
//         'Paid': "bg-emerald-50 text-emerald-600 border-emerald-100",
//         'Due': "bg-orange-50 text-orange-600 border-orange-100",
//     };
//     return <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>{children}</span>;
// };

// const CircularProgress = ({ size = 180, strokeWidth = 12, percentage = 75, color = "#6366f1" }: any) => {
//     const radius = (size - strokeWidth) / 2;
//     const circumference = radius * 2 * Math.PI;
//     const dash = (percentage * circumference) / 100;
//     return (
//       <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90 transition-all duration-1000 ease-out">
//         <circle cx={size / 2} cy={size / 2} r={radius} stroke="#f1f5f9" strokeWidth={strokeWidth} fill="transparent" />
//         <circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={strokeWidth} fill="transparent" strokeDasharray={circumference} strokeDashoffset={circumference - dash} strokeLinecap="round" />
//       </svg>
//     );
// };

// // --- VIEW 1: DASHBOARD (Based on Screenshot 2025-11-25 at 5.17.12 PM.jpg) ---

// const DashboardView = () => {
//     const systemHealthData = {
//         serverLoad: 27, activeAPI: 73, errorRate: 0.3, overallStatus: 'Good'
//     };

//     const AdminOrgsTable = ({ data }: { data: AdminOrg[] }) => (
//         <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 overflow-hidden">
//             <div className="flex justify-between items-center mb-6">
//                 <h2 className="font-bold text-lg text-slate-800">Admins & Organizations Overview</h2>
//                 <button
//                     onClick={() => handleAction('View All Orgs', 'N/A')}
//                     className="text-sm text-indigo-600 hover:underline">View all</button>
//             </div>
//             <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                     <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                         <tr>
//                             <th className="px-2 py-3 font-semibold">Organization</th>
//                             <th className="px-2 py-3 font-semibold">Admin Name</th>
//                             <th className="px-2 py-3 font-semibold">Users</th>
//                             <th className="px-2 py-3 font-semibold">Status</th>
//                             <th className="px-2 py-3 font-semibold">Active Leads</th>
//                             <th className="px-2 py-3 font-semibold">Last Login</th>
//                             <th className="px-2 py-3 font-semibold text-right">Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-slate-600">
//                         {data.map((org) => (
//                             <tr key={org.id} className="border-b border-slate-50 hover:bg-slate-50">
//                                 <td className="px-2 py-4 font-medium text-slate-800">{org.orgName}</td>
//                                 <td className="px-2 py-4">{org.adminName}</td>
//                                 <td className="px-2 py-4">{org.users}</td>
//                                 <td className="px-2 py-4"><Badge status={org.status}>{org.status}</Badge></td>
//                                 <td className="px-2 py-4">{org.activeLeads.toLocaleString()}</td>
//                                 <td className="px-2 py-4 text-slate-500">{org.lastLogin}</td>
//                                 <td className="px-2 py-4 text-right">
//                                     <div className="flex justify-end gap-2 text-indigo-600">
//                                         <button onClick={() => handleAction('View Org', org.id)} className="text-xs hover:underline">View</button>
//                                         <button onClick={() => handleAction('Suspend Org', org.id)} className="text-xs hover:underline">Suspend</button>
//                                         <button onClick={() => handleAction('More Org', org.id)} className="text-xs hover:underline">More</button>
//                                     </div>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );

//     const SubscriptionTable = ({ data }: { data: SubscriptionPlan[] }) => (
//         <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 overflow-hidden mt-6">
//             <div className="flex justify-between items-center mb-6">
//                 <h2 className="font-bold text-lg text-slate-800">Subscription & Billing Summary</h2>
//                 <button
//                     onClick={() => handleAction('View All Subscriptions', 'N/A')}
//                     className="text-sm text-indigo-600 hover:underline">View all</button>
//             </div>
//             <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                     <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                         <tr>
//                             <th className="px-2 py-3 font-semibold">Plan</th>
//                             <th className="px-2 py-3 font-semibold">Orgs per Plan</th>
//                             <th className="px-2 py-3 font-semibold">Avg Usage</th>
//                             <th className="px-2 py-3 font-semibold">Renewal Date</th>
//                             <th className="px-2 py-3 font-semibold text-right">Revenue</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-slate-600">
//                         {data.map((plan) => (
//                             <tr key={plan.plan} className="border-b border-slate-50 hover:bg-slate-50">
//                                 <td className="px-2 py-4 font-medium text-slate-800">{plan.plan}</td>
//                                 <td className="px-2 py-4">{plan.orgs}</td>
//                                 <td className="px-2 py-4">{plan.avgUsage}</td>
//                                 <td className="px-2 py-4">{plan.renewalDate}</td>
//                                 <td className="px-2 py-4 text-right font-medium text-slate-800">{plan.revenue}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );

//     const AlertsPanel = ({ data }: { data: Alert[] }) => (
//         <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col">
//             <div className="flex justify-between items-center mb-4">
//                 <h2 className="font-bold text-lg text-slate-800">Alerts</h2>
//                 <button
//                     onClick={() => handleAction('View All Alerts', 'N/A')}
//                     className="text-sm text-indigo-600 hover:underline">View all</button>
//             </div>
//             <div className="space-y-3">
//                 {data.map((alert) => (
//                     <div key={alert.id} className="p-3 bg-slate-50 rounded-lg text-sm border border-slate-100 flex justify-between items-start hover:shadow-sm transition-shadow">
//                         <div className="flex gap-3">
//                             {alert.type === 'error' && <XCircle size={18} className="text-red-500 mt-1 shrink-0" />}
//                             {alert.type === 'warning' && <AlertTriangle size={18} className="text-orange-500 mt-1 shrink-0" />}
//                             {alert.type === 'success' && <CheckCircle size={18} className="text-green-500 mt-1 shrink-0" />}
//                             <div>
//                                 <p className="font-medium text-slate-700">{alert.title}</p>
//                                 <div className="flex gap-3 mt-1 text-xs">
//                                     <Badge status={alert.status === 'Completed' ? 'Paid' : 'Due'}>{alert.status}</Badge>
//                                     <span className="text-slate-400">{alert.date}</span>
//                                 </div>
//                             </div>
//                         </div>
//                         <button onClick={() => handleAction('More Alert Detail', alert.id)} className="p-1 text-slate-400 hover:text-slate-800">
//                             <MoreVertical size={16} />
//                         </button>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );

//     const RecentActivityPanel = () => {
//          const MOCK_RECENT_ACTIVITY = [
//             { id: "r1", text: "Admin Sarah Lee created 5 new users.", date: "Sep 24, 2023 10:00 am" },
//             { id: "r2", text: "Org Apex Growth added new campaign flow.", date: "Sep 24, 2023 10:00 am" },
//             { id: "r3", text: "System maintenance completed successfully.", date: "Sep 24, 2023 10:00 am" },
//         ];
//         return (
//         <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col">
//             <div className="flex justify-between items-center mb-4">
//                 <h2 className="font-bold text-lg text-slate-800">Recent Activities</h2>
//                 <button
//                     onClick={() => handleAction('View All Activities', 'N/A')}
//                     className="text-sm text-indigo-600 hover:underline">View all</button>
//             </div>
//             <div className="space-y-4">
//                 {MOCK_RECENT_ACTIVITY.map((activity) => (
//                     <div key={activity.id} className="text-sm border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
//                         <p className="text-slate-700">{activity.text}</p>
//                         <p className="text-xs text-slate-400 mt-1">{activity.date}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//         )
//     };
    
//     return (
//         <div className="animate-in fade-in duration-500 space-y-6">
//             <h1 className="text-2xl font-bold text-slate-800">Super Admin Dashboard</h1>

//             {/* 1. STATS GRID */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
//                 {MOCK_STATS.map((stat, i) => <StatCard key={i} data={stat} />)}
//             </div>

//             {/* 2. ADMIN TABLE AND RIGHT COLUMN */}
//             <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
//                 <div className="xl:col-span-2">
//                     <AdminOrgsTable data={MOCK_ADMIN_ORGS} />
//                     <SubscriptionTable data={MOCK_SUBSCRIPTION_PLANS} />
//                 </div>
//                 <div className="flex flex-col gap-6">
//                     <AlertsPanel data={MOCK_ALERTS} />
//                     <RecentActivityPanel />
//                 </div>
//             </div>

//             {/* 3. SYSTEM HEALTH (BOTTOM ROW) */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                 <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col items-center">
//                     <h2 className="font-bold text-lg text-slate-800 self-start mb-6">System Health</h2>

//                     <div className="relative flex justify-center items-center w-52 h-52 shrink-0">
//                         <div className="absolute"><CircularProgress size={180} percentage={100} color="#f1f5f9" strokeWidth={10} /></div>
//                         <div className="absolute"><CircularProgress size={160} percentage={systemHealthData.errorRate} color="#f87171" strokeWidth={10} /></div>
//                         <div className="absolute"><CircularProgress size={140} percentage={systemHealthData.serverLoad} color="#facc15" strokeWidth={10} /></div>
//                         <div className="absolute"><CircularProgress size={120} percentage={systemHealthData.activeAPI} color="#6366f1" strokeWidth={10} /></div>

//                         <div className="absolute text-center">
//                             <div className="text-xs text-slate-400 uppercase">SUMMARY</div>
//                             <div className="text-xl font-bold text-emerald-500">{systemHealthData.overallStatus}</div>
//                         </div>
//                     </div>

//                     <div className="w-full mt-8 space-y-3">
//                         <div className="text-sm">
//                             <div className="flex justify-between items-center mb-1">
//                                 <span className="font-medium text-slate-700">Server Load</span>
//                                 <span className="text-indigo-600 font-bold">{systemHealthData.serverLoad}%</span>
//                             </div>
//                             <div className="w-full bg-slate-100 rounded-full h-2">
//                                 <div className="bg-indigo-500 h-2 rounded-full" style={{width: `${systemHealthData.serverLoad}%`}}></div>
//                             </div>
//                         </div>
//                         <div className="text-sm">
//                             <div className="flex justify-between items-center mb-1">
//                                 <span className="font-medium text-slate-700">Active API</span>
//                                 <span className="text-cyan-500 font-bold">{systemHealthData.activeAPI}%</span>
//                             </div>
//                             <div className="w-full bg-slate-100 rounded-full h-2">
//                                 <div className="bg-cyan-400 h-2 rounded-full" style={{width: `${systemHealthData.activeAPI}%`}}></div>
//                             </div>
//                         </div>
//                         <div className="text-sm">
//                             <div className="flex justify-between items-center mb-1">
//                                 <span className="font-medium text-slate-700">Error Rate</span>
//                                 <span className="text-red-500 font-bold">{systemHealthData.errorRate}%</span>
//                             </div>
//                             <div className="w-full bg-slate-100 rounded-full h-2">
//                                 <div className="bg-red-500 h-2 rounded-full" style={{width: `${systemHealthData.errorRate}%`}}></div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-6">
//                     <h2 className="font-bold text-lg text-slate-800 mb-4">Few other charts could include</h2>
//                     <div className="text-slate-500 space-y-2">
//                         <p>- Organization Growth Over Time (Line Chart)</p>
//                         <p>- AI Message Sentiment Overview (Donut Chart but need to think on data visualization)</p>
//                         <p>- Flow Volume (Bar Chart)</p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// // --- VIEW 2: USERS (Based on Screenshot 2025-11-25 at 5.43.32 PM.jpg) ---

// const UsersView = () => (
//     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
//         {/* Stats Row */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//              {MOCK_STATS.slice(0, 6).map((stat, i) => <StatCard key={i} data={stat} />)}
//         </div>

//         <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
//             <div className="mb-6">
//                 <div className="relative max-w-sm">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                     <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
//                 </div>
//             </div>

//             <h2 className="text-lg font-bold text-slate-800 mb-4">Admins & Organizations Overview</h2>

//             <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                     <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                         <tr>
//                             <th className="px-2 py-3 font-semibold">Organization</th>
//                             <th className="px-2 py-3 font-semibold">Admin Name</th>
//                             <th className="px-2 py-3 font-semibold">Users</th>
//                             <th className="px-2 py-3 font-semibold">Active Leads</th>
//                             <th className="px-2 py-3 font-semibold">Last Login</th>
//                             <th className="px-2 py-3 font-semibold">Status</th>
//                             <th className="px-2 py-3 font-semibold text-right">Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-slate-600">
//                         {MOCK_ADMIN_ORGS.map((org) => (
//                             <tr key={org.id} className="border-b border-slate-50 hover:bg-slate-50">
//                                 <td className="px-2 py-4 font-medium text-slate-800">{org.orgName}</td>
//                                 <td className="px-2 py-4">{org.adminName}</td>
//                                 <td className="px-2 py-4">{org.users}</td>
//                                 <td className="px-2 py-4">{org.activeLeads.toLocaleString()}</td>
//                                 <td className="px-2 py-4 text-slate-500">{org.lastLogin}</td>
//                                 <td className="px-2 py-4"><Badge status={org.status}>{org.status}</Badge></td>
//                                 <td className="px-2 py-4 text-right">
//                                     <div className="flex justify-end gap-3 text-indigo-600">
//                                         <button onClick={() => handleAction('View Org', org.id)} className="text-xs hover:underline">View</button>
//                                         <button onClick={() => handleAction('Suspend Org', org.id)} className="text-xs hover:underline">Suspend</button>
//                                         <button onClick={() => handleAction('More Org', org.id)} className="text-xs hover:underline">More</button>
//                                     </div>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     </div>
// );

// // --- VIEW 3: SYSTEM USAGE (Based on Screenshot 2025-11-25 at 5.43.40 PM.jpg) ---

// const SystemUsageView = () => (
//     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
//         <h1 className="text-2xl font-bold text-slate-800">System Usage</h1>

//         <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
//             <div className="mb-6">
//                 <div className="relative max-w-sm">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                     <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
//                 </div>
//             </div>

//             <h2 className="text-lg font-bold text-slate-800 mb-4">System Usage</h2>

//             <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                     <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                         <tr>
//                             <th className="px-2 py-3 font-semibold">Date</th>
//                             <th className="px-2 py-3 font-semibold">Organization</th>
//                             <th className="px-2 py-3 font-semibold">API Calls</th>
//                             <th className="px-2 py-3 font-semibold">Active Sessions</th>
//                             <th className="px-2 py-3 font-semibold">Model Load</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-slate-600">
//                         {MOCK_SYSTEM_USAGE.map((log, index) => (
//                             <tr key={index} className="border-b border-slate-50 hover:bg-slate-50">
//                                 <td className="px-2 py-4">{log.date}</td>
//                                 <td className="px-2 py-4 font-medium text-slate-800">{log.organization}</td>
//                                 <td className="px-2 py-4">{log.apiCalls.toLocaleString()}</td>
//                                 <td className="px-2 py-4">{log.activeSessions}</td>
//                                 <td className="px-2 py-4">{log.modelLoad}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     </div>
// );

// // --- VIEW 4: AI TRAINING (Based on Screenshot 2025-11-25 at 5.43.47 PM.jpg) ---

// const AITrainingView = () => (
//     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
//         <h1 className="text-2xl font-bold text-slate-800">Global AI Training</h1>

//         <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-8">
//             <div className="mb-6">
//                 <div className="relative max-w-sm">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                     <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
//                 </div>
//             </div>

//             {/* Tone Alignment Table */}
//             <div>
//                 <h2 className="text-lg font-bold text-slate-800 mb-4">Tone Alignment</h2>
//                 <div className="overflow-x-auto">
//                     <table className="w-full text-sm text-left">
//                         <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                             <tr>
//                                 <th className="px-2 py-3 font-semibold">Date</th>
//                                 <th className="px-2 py-3 font-semibold">Organization</th>
//                                 <th className="px-2 py-3 font-semibold">API Calls</th>
//                                 <th className="px-2 py-3 font-semibold">Active Sessions</th>
//                                 <th className="px-2 py-3 font-semibold">Model Load</th>
//                             </tr>
//                         </thead>
//                         <tbody className="text-slate-600">
//                             {MOCK_AI_TRAINING.map((log, index) => (
//                                 <tr key={index} className="border-b border-slate-50 hover:bg-slate-50">
//                                     <td className="px-2 py-4">{log.date}</td>
//                                     <td className="px-2 py-4 font-medium text-slate-800">{log.organization}</td>
//                                     <td className="px-2 py-4">{log.apiCalls.toLocaleString()}</td>
//                                     <td className="px-2 py-4">{log.activeSessions}</td>
//                                     <td className="px-2 py-4">{log.modelLoad}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>

//             {/* Compliance Dataset Table */}
//              <div>
//                 <h2 className="text-lg font-bold text-slate-800 mb-4">Compliance Dataset</h2>
//                 <div className="overflow-x-auto">
//                     <table className="w-full text-sm text-left">
//                         <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                             <tr>
//                                 <th className="px-2 py-3 font-semibold">Date</th>
//                                 <th className="px-2 py-3 font-semibold">Organization</th>
//                                 <th className="px-2 py-3 font-semibold">API Calls</th>
//                                 <th className="px-2 py-3 font-semibold">Active Sessions</th>
//                                 <th className="px-2 py-3 font-semibold">Model Load</th>
//                             </tr>
//                         </thead>
//                         <tbody className="text-slate-600">
//                             {MOCK_AI_TRAINING.map((log, index) => (
//                                 <tr key={index + 10} className="border-b border-slate-50 hover:bg-slate-50">
//                                     <td className="px-2 py-4">{log.date}</td>
//                                     <td className="px-2 py-4 font-medium text-slate-800">{log.organization}</td>
//                                     <td className="px-2 py-4">{log.apiCalls.toLocaleString()}</td>
//                                     <td className="px-2 py-4">{log.activeSessions}</td>
//                                     <td className="px-2 py-4">{log.modelLoad}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </div>
//     </div>
// );


// // --- VIEW 5: BILLING & SUBSCRIPTIONS (Based on Screenshot 2025-11-25 at 5.44.11 PM.jpg) ---

// const BillingSubscriptionsView = () => (
//     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
//         <h1 className="text-2xl font-bold text-slate-800">Billing & Subcriptions</h1>

//         {/* Stats Row */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//              {MOCK_BILLING_STATS.map((stat, i) => <StatCard key={i} data={stat} />)}
//         </div>

//         <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
//             <div className="mb-6">
//                 <div className="relative max-w-sm">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                     <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
//                 </div>
//             </div>

//             <h2 className="text-lg font-bold text-slate-800 mb-4">Billing & Subcriptions</h2>

//             <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                     <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                         <tr>
//                             <th className="px-2 py-3 font-semibold">Invoice</th>
//                             <th className="px-2 py-3 font-semibold">Organization</th>
//                             <th className="px-2 py-3 font-semibold">Plan</th>
//                             <th className="px-2 py-3 font-semibold">Renewal</th>
//                             <th className="px-2 py-3 font-semibold">Amount</th>
//                             <th className="px-2 py-3 font-semibold">Status</th>
//                             <th className="px-2 py-3 font-semibold text-right">Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-slate-600">
//                         {MOCK_BILLING_INVOICES.map((invoice, index) => (
//                             <tr key={index} className="border-b border-slate-50 hover:bg-slate-50">
//                                 <td className="px-2 py-4 text-indigo-600 font-medium">{invoice.invoice}</td>
//                                 <td className="px-2 py-4 font-medium text-slate-800">{invoice.organization}</td>
//                                 <td className="px-2 py-4">{invoice.plan}</td>
//                                 <td className="px-2 py-4">{invoice.renewal}</td>
//                                 <td className="px-2 py-4">{invoice.amount}</td>
//                                 <td className="px-2 py-4"><Badge status={invoice.status}>{invoice.status}</Badge></td>
//                                 <td className="px-2 py-4 text-right">
//                                     <button onClick={() => handleAction('Download Invoice', invoice.invoice)} className="text-xs text-indigo-600 hover:underline">Invoice</button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     </div>
// );

// // --- VIEW 6: ACCESS CONTROL (Based on Screenshot 2025-11-25 at 5.43.54 PM.jpg) ---

// const AccessControlView = () => (
//     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
//         <h1 className="text-2xl font-bold text-slate-800">Access Control</h1>

//         <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
//             <div className="mb-6">
//                 <div className="relative max-w-sm">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                     <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
//                 </div>
//             </div>

//             <h2 className="text-lg font-bold text-slate-800 mb-4">Access Control</h2>

//             <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                     <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
//                         <tr>
//                             <th className="px-2 py-3 font-semibold">Organization</th>
//                             <th className="px-2 py-3 font-semibold">Users</th>
//                             <th className="px-2 py-3 font-semibold">Plan</th>
//                             <th className="px-2 py-3 font-semibold">Access</th>
//                             <th className="px-2 py-3 font-semibold">Last Modified</th>
//                         </tr>
//                     </thead>
//                     <tbody className="text-slate-600">
//                         {MOCK_ACCESS_CONTROL.map((entry, index) => (
//                             <tr key={index} className="border-b border-slate-50 hover:bg-slate-50">
//                                 <td className="px-2 py-4 font-medium text-slate-800">{entry.organization}</td>
//                                 <td className="px-2 py-4">{entry.users}</td>
//                                 <td className="px-2 py-4">{entry.plan}</td>
//                                 <td className="px-2 py-4">
//                                     <label className="relative inline-flex items-center cursor-pointer">
//                                         <input 
//                                             type="checkbox" 
//                                             checked={entry.access} 
//                                             onChange={() => handleAction('Toggle Access', entry.organization)} 
//                                             className="sr-only peer" 
//                                         />
//                                         <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
//                                     </label>
//                                 </td>
//                                 <td className="px-2 py-4 text-slate-500">{entry.lastModified}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     </div>
// );


// // --- MAIN LAYOUT COMPONENT ---

// export default function DashboardPage() {
//   const [isSidebarOpen, setSidebarOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState<"dashboard" | "users" | "usage" | "ai_training" | "billing" | "access_control">("dashboard");

//   // UPDATED Navigation Items based on screenshots
//   const navItems = [
//     { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={22} /> },
//     { id: "users", label: "Users", icon: <Users size={22} /> },
//     { id: "usage", label: "System Usage", icon: <BarChart3 size={22} /> },
//     { id: "ai_training", label: "AI Training", icon: <Dices size={22} /> },
//     { id: "billing", label: "Billing", icon: <CreditCard size={22} /> },
//     { id: "access_control", label: "Access Control", icon: <Lock size={22} /> },
//   ];

//   const renderActiveView = () => {
//     switch (activeTab) {
//         case "dashboard": return <DashboardView />;
//         case "users": return <UsersView />;
//         case "usage": return <SystemUsageView />;
//         case "ai_training": return <AITrainingView />;
//         case "billing": return <BillingSubscriptionsView />;
//         case "access_control": return <AccessControlView />;
//         default: return <DashboardView />;
//     }
//   }

//   return (
//     <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">

//       {/* SIDEBAR */}
//       <aside
//         className={`${isSidebarOpen ? 'w-64' : 'w-20'}
//         bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out sticky top-0 h-screen z-30 shadow-sm`}
//       >
//         <div className="h-16 flex items-center justify-center border-b border-slate-50 relative">
//             {isSidebarOpen ? (
//                  <span className="text-indigo-600 font-extrabold text-2xl tracking-tight">fuel admin</span>
//             ) : (
//                  <span className="text-indigo-600 font-extrabold text-2xl tracking-tight">f.</span>
//             )}
//             <button
//                 onClick={() => setSidebarOpen(!isSidebarOpen)}
//                 className="absolute -right-3 top-6 bg-white border border-slate-200 rounded-full p-1 text-slate-400 hover:text-indigo-600 shadow-sm z-50"
//             >
//                 {isSidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
//             </button>
//         </div>

//         <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
//             {navItems.map((item) => (
//                 <div
//                     key={item.id}
//                     onClick={() => setActiveTab(item.id as any)}
//                     className={`
//                         flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group relative
//                         ${activeTab === item.id ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}
//                         ${!isSidebarOpen && "justify-center"}
//                     `}
//                 >
//                     <div className="shrink-0">{item.icon}</div>
//                     <span className={`text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${isSidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 hidden"}`}>
//                         {item.label}
//                     </span>
//                     {!isSidebarOpen && (
//                         <div className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
//                             {item.label}
//                         </div>
//                     )}
//                 </div>
//             ))}
//         </nav>

//         <div className="p-4 border-t border-slate-100">
//              <div onClick={() => handleAction('Logout Click', 'sidebar')} className={`flex items-center gap-3 cursor-pointer text-slate-400 hover:text-red-500 transition-colors ${!isSidebarOpen && "justify-center"}`}>
//                 <LogOut size={20} />
//                 {isSidebarOpen && <span className="text-sm font-medium">Logout</span>}
//              </div>
//         </div>
//       </aside>

//       {/* MAIN CONTENT */}
//       <main className="flex-1 flex flex-col h-screen overflow-hidden">

//         {/* Header */}
//         <header className="h-16 bg-white border-b border-slate-200 flex justify-between items-center px-8 shrink-0 z-20">
//             <div className="relative hidden md:block w-96">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                 <input type="text" placeholder="Search anything..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
//             </div>

//             <div className="flex items-center gap-4">
//                 <button onClick={() => handleAction('View Notifications', 'header')} className="p-2 text-slate-400 hover:bg-slate-50 rounded-full transition relative">
//                     <Bell size={20} />
//                     <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
//                 </button>
//                 <div onClick={() => setActiveTab('users')} className="flex items-center gap-3 pl-4 border-l border-slate-200 cursor-pointer">
//                     <div className="text-right hidden md:block">
//                         <p className="text-sm font-bold text-slate-700">Sarah Lee</p>
//                         <p className="text-xs text-slate-400">Super Admin</p>
//                     </div>
//                     <div className="w-10 h-10 rounded-full bg-indigo-100 border border-indigo-200 overflow-hidden">
//                         <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="User" />
//                     </div>
//                 </div>
//             </div>
//         </header>

//         {/* Scrollable Canvas */}
//         <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
//             {renderActiveView()}
//         </div>

//       </main>
//     </div>
//   );
// }

"use client";

import { useState } from 'react';
import { LayoutDashboard, Users, Zap, Settings } from 'lucide-react';

// --- Import the Views you just created ---
import DashboardView from '../views/DashboardView';
import UsersView from '../views/UsersView';
import SystemUsageView from '../views/SystemUsageView';
import AITrainingView from '../views/AITrainingView';
// ----------------------------------------

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
    { name: 'Users', icon: Users, view: 'users' },
    { name: 'System Usage', icon: Settings, view: 'system' },
    { name: 'AI Training', icon: Zap, view: 'ai_training' },
];

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    const renderView = () => {
        switch (activeTab) {
            case 'dashboard':
                return <DashboardView />;
            case 'users':
                return <UsersView />;
            case 'system':
                return <SystemUsageView />;
            case 'ai_training':
                return <AITrainingView />;
            default:
                return <DashboardView />;
        }
    };

    return (
        <div className="flex h-screen bg-slate-50">
            <main className="flex-1 overflow-y-auto p-8">
                {renderView()}
            </main>
        </div>
    );
};

export default AdminPanel;