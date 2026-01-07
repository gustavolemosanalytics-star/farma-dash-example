"use client";

import { motion } from "framer-motion";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import MetricCard from "@/components/dashboard/MetricCard";
import { OVERVIEW_METRICS, TREND_DATA, INSIGHTS } from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { useState, useEffect } from "react";
import { DollarSign, ShoppingBag, Activity, MousePointerClick, BrainCircuit } from "lucide-react";

export default function OverviewPage() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Visão Geral</h1>
                    <p className="text-slate-500">Bem-vindo de volta, Dr. Gestor.</p>
                </div>
                <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                    Últimos 30 dias
                </button>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Receita Total"
                    value={formatCurrency(OVERVIEW_METRICS.revenue)}
                    trend={{ value: 12.5, isPositive: true }}
                    icon={<DollarSign className="w-5 h-5" />}
                    delay={0.1}
                />
                <MetricCard
                    title="Pedidos"
                    value={formatNumber(OVERVIEW_METRICS.orders)}
                    trend={{ value: 5.2, isPositive: true }}
                    icon={<ShoppingBag className="w-5 h-5" />}
                    delay={0.2}
                />
                <MetricCard
                    title="ROAS Médio"
                    value={`${OVERVIEW_METRICS.roas}x`}
                    trend={{ value: 2.1, isPositive: false }}
                    icon={<Activity className="w-5 h-5" />}
                    delay={0.3}
                />
                <MetricCard
                    title="Taxa de Conversão"
                    value={`${OVERVIEW_METRICS.conversionRate}%`}
                    trend={{ value: 0.8, isPositive: true }}
                    icon={<MousePointerClick className="w-5 h-5" />}
                    delay={0.4}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Trend Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-slate-800">Desempenho de Vendas</h3>
                        <p className="text-sm text-slate-500">Receita diária nos últimos 30 dias</p>
                    </div>
                    <div className="h-[300px] w-full" style={{ minWidth: 0 }}>
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={TREND_DATA}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis
                                        dataKey="p"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                        tickFormatter={(value) => `R$${value / 1000}k`}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#0EA5E9"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </motion.div>

                {/* Intelligent Insights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col"
                >
                    <div className="flex items-center gap-2 mb-6 text-indigo-600">
                        <BrainCircuit className="w-6 h-6" />
                        <h3 className="text-lg font-bold text-slate-800">Análise Inteligente</h3>
                    </div>

                    <div className="flex-1 space-y-4">
                        {INSIGHTS.map((insight) => (
                            <div
                                key={insight.id}
                                className={`p-4 rounded-xl border-l-4 ${insight.type === 'success' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' :
                                    insight.type === 'warning' ? 'bg-amber-50 border-amber-500 text-amber-800' :
                                        'bg-blue-50 border-blue-500 text-blue-800'
                                    }`}
                            >
                                <p className="text-sm font-medium">{insight.message}</p>
                                <span className="text-xs uppercase tracking-wider opacity-70 mt-1 block">{insight.metric}</span>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-3 rounded-xl bg-indigo-50 text-indigo-600 font-medium text-sm hover:bg-indigo-100 transition-colors">
                        Gerar novo relatório
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
