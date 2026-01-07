"use client";

import { Bell, Search, User } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
    return (
        <header className="h-16 px-8 flex items-center justify-between glass-nav sticky top-0 z-10">
            <div className="flex items-center gap-4 flex-1">
                <h2 className="text-xl font-semibold text-slate-800 hidden md:block">
                    Dashboard
                </h2>
                {/* Search Bar */}
                <div className="relative max-w-md w-full ml-4 hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Buscar por campanha, métrica..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-slate-700">Dr. Gestor</p>
                        <p className="text-xs text-slate-400">Administrador</p>
                    </div>
                    <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold border border-primary/20">
                        DG
                    </div>
                </div>
            </div>
        </header>
    );
}
