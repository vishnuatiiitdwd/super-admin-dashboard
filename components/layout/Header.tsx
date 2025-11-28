import React from "react";
import { Search, Bell } from "lucide-react";

export const Header = () => (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-100 p-4 flex justify-between items-center shadow-sm">
        {/* <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search across all modules..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
        </div> */}
        <div className="flex items-center gap-4 ml-auto">
            <button className="p-2 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors">
                <Bell size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                SLL
            </div>
        </div>
    </header>
);