"use client";

import React from 'react';
import { Search } from "lucide-react";
import { MOCK_SYSTEM_USAGE } from '../data/mockData';

const SystemUsageView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">System Usage</h1>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
            <div className="mb-6">
                <div className="relative max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Search email, name, org..." className="w-full pl-10 pr-4 py-2 text-slate-800 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
            </div>

            <h2 className="text-lg font-bold text-slate-800 mb-4">API & Resource Consumption Logs</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
                        <tr>
                            <th className="px-2 py-3 font-semibold">Date</th>
                            <th className="px-2 py-3 font-semibold">Organization</th>
                            <th className="px-2 py-3 font-semibold">API Calls</th>
                            <th className="px-2 py-3 font-semibold">Active Sessions</th>
                            <th className="px-2 py-3 font-semibold">Model Load</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-600">
                        {MOCK_SYSTEM_USAGE.map((log, index) => (
                            <tr key={index} className="border-b border-slate-50 hover:bg-slate-50">
                                <td className="px-2 py-4">{log.date}</td>
                                <td className="px-2 py-4 font-medium text-slate-800">{log.organization}</td>
                                <td className="px-2 py-4">{log.apiCalls.toLocaleString()}</td>
                                <td className="px-2 py-4">{log.activeSessions}</td>
                                <td className="px-2 py-4">{log.modelLoad}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default SystemUsageView;