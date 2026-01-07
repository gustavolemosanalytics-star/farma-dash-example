"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
    title: string;
    value: string;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    icon?: React.ReactNode;
    delay?: number;
}

export default function MetricCard({ title, value, trend, icon, delay = 0 }: MetricCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm text-slate-500 font-medium mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                </div>
                {icon && (
                    <div className="p-2 bg-blue-50 text-blue-500 rounded-lg">
                        {icon}
                    </div>
                )}
            </div>

            {trend && (
                <div className="flex items-center gap-2">
                    <span
                        className={cn(
                            "flex items-center text-xs font-semibold px-2 py-0.5 rounded-full",
                            trend.isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        )}
                    >
                        {trend.isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                        {Math.abs(trend.value)}%
                    </span>
                    <span className="text-xs text-slate-400">vs. mês anterior</span>
                </div>
            )}
        </motion.div>
    );
}
