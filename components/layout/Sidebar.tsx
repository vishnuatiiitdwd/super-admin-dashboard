"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Settings, Activity, LogOut } from "lucide-react";

export const Sidebar = () => {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Users', icon: Users, path: '/users' },
    { name: 'System Usage', icon: Activity, path: '/system-usage' },
    { name: 'AI Training', icon: Settings, path: '/ai-training' },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-100 p-4 shrink-0 h-screen sticky top-0 flex flex-col">
      {/* <h1 className="text-2xl font-black text-indigo-600 mb-8">Admin Panel</h1> */}
      <div className="mb-8">
        <img
            src="/fuelai-logo.png"
            alt="Fuel"
            className="w-20 h-auto ml-4"
        />
      </div>
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className={`flex items-center w-full px-3 py-2 rounded-lg transition-colors text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <item.icon size={20} className="mr-3" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <button className="flex items-center w-full px-3 py-2 rounded-lg transition-colors text-sm font-medium text-red-600 hover:bg-red-50 mt-auto">
        <LogOut size={20} className="mr-3" />
        Logout
      </button>
    </div>
  );
};