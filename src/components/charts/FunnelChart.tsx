"use client";

import { motion } from "framer-motion";

interface FunnelStep {
    name: string;
    value: number;
    color: string;
}

interface FunnelChartProps {
    data: FunnelStep[];
}

export default function FunnelChart({ data }: FunnelChartProps) {
    const maxValue = Math.max(...data.map((d) => d.value));

    return (
        <div className="w-full space-y-4">
            {data.map((step, index) => {
                const percentage = Math.round((step.value / maxValue) * 100);
                const prevValue = index > 0 ? data[index - 1].value : step.value;
                const conversionRate = index > 0 ? Math.round((step.value / prevValue) * 100) : 100;

                return (
                    <div key={step.name} className="relative group">
                        <div className="flex items-center text-sm mb-1 text-slate-600 font-medium justify-between">
                            <span>{step.name}</span>
                            <span className="text-slate-900 font-bold">
                                {new Intl.NumberFormat('pt-BR').format(step.value)}
                            </span>
                        </div>

                        <div className="h-10 bg-slate-100 rounded-lg overflow-visible relative flex items-center">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                                className="h-full rounded-lg relative z-10"
                                style={{ backgroundColor: step.color }}
                            />

                            {/* Dropoff visual connector */}
                            <span className="absolute right-4 text-xs font-semibold text-slate-400 z-20">
                                {index === 0 ? '100%' : `${conversionRate}%`}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
