"use client";

import React from 'react';
import { Search } from "lucide-react";
import { MOCK_AI_TRAINING, MOCK_ACCESS_CONTROL, handleAction } from '../data/mockData';
import Badge from '../components/ui/Badge';

const AITrainingView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
        <h1 className="text-2xl font-bold text-slate-800">Global AI Training & Access Control</h1>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-8">
            <div className="mb-6">
                <div className="relative max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Search organization, plan..." className="w-full pl-10 pr-4 py-2 text-slate-800 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
            </div>

            {/* Tone Alignment Table (Reusing SystemUsageLog structure for mock data) */}
            <div>
                <h2 className="text-lg font-bold text-slate-800 mb-4">Training Metrics & Alignment</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
                            <tr>
                                <th className="px-2 py-3 font-semibold">Date</th>
                                <th className="px-2 py-3 font-semibold">Organization</th>
                                <th className="px-2 py-3 font-semibold">Training Steps (API Calls)</th>
                                <th className="px-2 py-3 font-semibold">Active Sessions</th>
                                <th className="px-2 py-3 font-semibold">Model Load</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-600">
                            {MOCK_AI_TRAINING.map((log, index) => (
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

            {/* Access Control Table */}
            <div className='pt-6 border-t border-slate-100'>
                <h2 className="text-lg font-bold text-slate-800 mb-4">Organization Access Control</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase border-b border-slate-100 bg-slate-50/50">
                            <tr>
                                <th className="px-2 py-3 font-semibold">Organization</th>
                                <th className="px-2 py-3 font-semibold">Users</th>
                                <th className="px-2 py-3 font-semibold">Plan</th>
                                <th className="px-2 py-3 font-semibold">Access Status</th>
                                <th className="px-2 py-3 font-semibold">Last Modified</th>
                                <th className="px-2 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-600">
                            {MOCK_ACCESS_CONTROL.map((entry, index) => (
                                <tr key={index} className="border-b border-slate-50 hover:bg-slate-50">
                                    <td className="px-2 py-4 font-medium text-slate-800">{entry.organization}</td>
                                    <td className="px-2 py-4">{entry.users}</td>
                                    <td className="px-2 py-4">{entry.plan}</td>
                                    <td className="px-2 py-4">
                                        <Badge status={entry.access ? 'Active' : 'Idle'}>
                                            {entry.access ? 'Allowed' : 'Denied'}
                                        </Badge>
                                    </td>
                                    <td className="px-2 py-4 text-slate-500">{entry.lastModified}</td>
                                    <td className="px-2 py-4 text-right">
                                        <button onClick={() => handleAction(entry.access ? 'Revoke Access' : 'Grant Access', entry.organization)} className={`text-xs hover:underline ${entry.access ? 'text-red-500' : 'text-emerald-500'}`}>
                                            {entry.access ? 'Revoke' : 'Grant'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
);

export default AITrainingView;