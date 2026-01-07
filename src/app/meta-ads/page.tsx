"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import FunnelChart from "@/components/charts/FunnelChart";
import MetricCard from "@/components/dashboard/MetricCard";
import { FUNNEL_DATA, META_DEMOGRAPHICS_AGE, META_DEMOGRAPHICS_GENDER, META_PLACEMENTS } from "@/lib/mock-data";
import { Activity, MousePointer2, ShoppingCart, CreditCard, TrendingUp, Heart } from "lucide-react";

const GENDER_COLORS = ['#EC4899', '#3B82F6'];

export default function MetaAdsPage() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Meta Ads</h1>
                    <p className="text-slate-500">Performance de campanhas no Facebook e Instagram</p>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
                    Conectar Conta
                </button>
            </div>

            {/* Top Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard
                    title="Impressões"
                    value="193k"
                    trend={{ value: 8.5, isPositive: true }}
                    delay={0.1}
                    icon={<Activity className="w-4 h-4" />}
                />
                <MetricCard
                    title="CTR Médio"
                    value="3.0%"
                    trend={{ value: 0.5, isPositive: true }}
                    delay={0.2}
                    icon={<MousePointer2 className="w-4 h-4" />}
                />
                <MetricCard
                    title="CPA"
                    value="R$ 25,00"
                    trend={{ value: 4.2, isPositive: false }}
                    delay={0.3}
                    icon={<ShoppingCart className="w-4 h-4" />}
                />
                <MetricCard
                    title="Total Gasto"
                    value="R$ 5.750,00"
                    delay={0.4}
                    icon={<CreditCard className="w-4 h-4" />}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Funnel Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Funil de Conversão</h3>
                    <FunnelChart data={FUNNEL_DATA.map(d => ({ ...d, color: d.fill }))} />
                </motion.div>

                {/* Placements Performance */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Performance por Placement</h3>
                    <div className="space-y-4">
                        {META_PLACEMENTS.map((placement, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
                                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                            >
                                <div className="flex-1">
                                    <div className="font-semibold text-slate-800">{placement.placement}</div>
                                    <div className="text-xs text-slate-500 mt-1">
                                        {placement.impressions.toLocaleString('pt-BR')} impressões • {placement.conversions} conversões
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-bold text-emerald-600">{placement.roas.toFixed(1)}x</div>
                                    <div className="text-xs text-slate-500">ROAS</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Age Demographics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Performance por Idade</h3>
                    <div className="h-[300px] w-full" style={{ minWidth: 0 }}>
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={META_DEMOGRAPHICS_AGE}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis
                                        dataKey="age"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                        tickFormatter={(value) => `${value}x`}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value: any) => [value.toFixed(1) + 'x', 'ROAS']}
                                    />
                                    <Bar dataKey="roas" fill="#6366F1" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
                        {META_DEMOGRAPHICS_AGE.slice(0, 3).map((demo, i) => (
                            <div key={i} className="text-center">
                                <div className="font-semibold text-slate-700">{demo.age}</div>
                                <div className="text-slate-500">
                                    <Heart className="w-3 h-3 inline mr-1 text-pink-500" />
                                    {demo.engagement.toFixed(1)}%
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Gender Demographics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Performance por Gênero</h3>
                    <div className="h-[300px] w-full flex items-center justify-center" style={{ minWidth: 0 }}>
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={META_DEMOGRAPHICS_GENDER}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={(entry: any) => `${entry.gender} ${entry.percentage}%`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="percentage"
                                    >
                                        {META_DEMOGRAPHICS_GENDER.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                    <div className="mt-4 space-y-2">
                        {META_DEMOGRAPHICS_GENDER.map((demo, i) => (
                            <div key={i} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: GENDER_COLORS[i] }}></div>
                                    <span className="font-medium text-slate-700">{demo.gender}</span>
                                </div>
                                <div className="text-slate-600">
                                    ROAS: <span className="font-semibold text-slate-800">{demo.roas.toFixed(1)}x</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Campaign List */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4">Campanhas Ativas</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 rounded-l-lg">Nome</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">ROAS</th>
                                <th className="px-4 py-3 rounded-r-lg">Gasto</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {[
                                { name: 'Promoção Verão', status: 'Ativo', roas: 6.5, spent: 'R$ 1.800' },
                                { name: 'Institucional', status: 'Ativo', roas: 4.1, spent: 'R$ 950' },
                                { name: 'Remarketing', status: 'Ativo', roas: 7.8, spent: 'R$ 640' },
                                { name: 'Lançamento Vit C', status: 'Pausado', roas: 3.2, spent: 'R$ 2.360' },
                            ].map((camp, i) => (
                                <tr key={i} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-700">{camp.name}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${camp.status === 'Ativo' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                            {camp.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-slate-600">{camp.roas}x</td>
                                    <td className="px-4 py-3 text-slate-600">{camp.spent}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Insights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-100"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Insights Principais
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white p-4 rounded-xl">
                        <div className="font-semibold text-slate-800 mb-2">📱 Melhor Placement</div>
                        <p className="text-slate-600">Feed Instagram tem ROAS de 6.8x, 25% acima da média</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl">
                        <div className="font-semibold text-slate-800 mb-2">👥 Público Ideal</div>
                        <p className="text-slate-600">Faixa 35-44 anos tem ROAS de 6.2x e maior engajamento (10.8%)</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl">
                        <div className="font-semibold text-slate-800 mb-2">💡 Oportunidade</div>
                        <p className="text-slate-600">Público feminino converte 27% melhor - priorize segmentação</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
