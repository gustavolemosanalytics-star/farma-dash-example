"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    BarChart3,
    Target,
    Image as ImageIcon,
    Settings,
    ChevronLeft,
    ChevronRight,
    PillIcon,
    TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutDashboard, label: "Visão Geral", href: "/overview" },
    { icon: TrendingUp, label: "Predições", href: "/predictions" },
    { icon: BarChart3, label: "Meta Ads", href: "/meta-ads" },
    { icon: Target, label: "Google Ads", href: "/google-ads" },
    { icon: ImageIcon, label: "Criativos", href: "/creatives" },
    { icon: Settings, label: "Configurações", href: "/settings" },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const pathname = usePathname();

    return (
        <motion.aside
            initial={{ width: 260 }}
            animate={{ width: isCollapsed ? 80 : 260 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
            className="h-screen sticky top-0 bg-white border-r border-slate-200 flex flex-col z-20 shadow-sm"
        >
            {/* Logo */}
            <div className="h-16 flex items-center justify-center border-b border-slate-100 relative">
                <div className="flex items-center gap-2 text-primary">
                    <PillIcon className="w-8 h-8" />
                    {!isCollapsed && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-bold text-xl tracking-tight text-slate-800"
                        >
                            PharmaDash
                        </motion.span>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-3 flex flex-col gap-2 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href || (item.href === "/overview" && pathname === "/");
                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={cn(
                                    "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-md"
                                        : "hover:bg-slate-50 text-slate-500 hover:text-slate-900"
                                )}
                            >
                                <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-700")} />
                                {!isCollapsed && (
                                    <span className="font-medium whitespace-nowrap">{item.label}</span>
                                )}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-primary opacity-100 -z-10 rounded-xl"
                                    />
                                )}
                            </div>
                        </Link>
                    );
                })}
            </nav>

            {/* Collapse Toggle */}
            <div className="p-3 border-t border-slate-100">
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                >
                    {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
            </div>
        </motion.aside>
    );
}
