"use client";

import React from 'react';
import { Search } from "lucide-react";
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import { MOCK_STATS, MOCK_ADMIN_ORGS, handleAction } from '../data/mockData';

const UsersView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">Users & Admin Management</h1>
        
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {MOCK_STATS.slice(0, 6).map((stat, i) => <StatCard key={i} data={stat} />)}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
            <div className="mb-6">
                <div className="relative max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 text-slate-800 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
            </div>

            <h2 className="text-lg font-bold text-slate-800 mb-4">Admins & Organizations Overview</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
                        <tr>
                            <th className="px-2 py-3 font-semibold">Organization</th>
                            <th className="px-2 py-3 font-semibold">Admin Name</th>
                            <th className="px-2 py-3 font-semibold">Users</th>
                            <th className="px-2 py-3 font-semibold">Active Leads</th>
                            <th className="px-2 py-3 font-semibold">Last Login</th>
                            <th className="px-2 py-3 font-semibold">Status</th>
                            <th className="px-2 py-3 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-600">
                        {MOCK_ADMIN_ORGS.map((org) => (
                            <tr key={org.id} className="border-b border-slate-50 hover:bg-slate-50">
                                <td className="px-2 py-4 font-medium text-slate-800">{org.orgName}</td>
                                <td className="px-2 py-4">{org.adminName}</td>
                                <td className="px-2 py-4">{org.users}</td>
                                <td className="px-2 py-4">{org.activeLeads.toLocaleString()}</td>
                                <td className="px-2 py-4 text-slate-500">{org.lastLogin}</td>
                                <td className="px-2 py-4"><Badge status={org.status}>{org.status}</Badge></td>
                                <td className="px-2 py-4 text-right">
                                    <div className="flex justify-end gap-3 text-indigo-600">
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
    </div>
);

export default UsersView;