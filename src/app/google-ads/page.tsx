"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import MetricCard from "@/components/dashboard/MetricCard";
import { GOOGLE_KEYWORDS, GOOGLE_DEMOGRAPHICS_AGE, GOOGLE_DEMOGRAPHICS_GENDER } from "@/lib/mock-data";
import { Search, TrendingUp, Users, Target } from "lucide-react";

const GENDER_COLORS = ['#EC4899', '#3B82F6', '#94A3B8'];

export default function GoogleAdsPage() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const totalClicks = GOOGLE_KEYWORDS.reduce((sum, kw) => sum + kw.clicks, 0);
    const totalConversions = GOOGLE_KEYWORDS.reduce((sum, kw) => sum + kw.conversions, 0);
    const avgCPC = GOOGLE_KEYWORDS.reduce((sum, kw) => sum + kw.cpc, 0) / GOOGLE_KEYWORDS.length;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Google Ads</h1>
                    <p className="text-slate-500">Performance de busca, display e shopping</p>
                </div>
                <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors shadow-sm shadow-red-200">
                    Conectar Conta
                </button>
            </div>

            {/* Top Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard
                    title="Cliques"
                    value={totalClicks.toLocaleString('pt-BR')}
                    trend={{ value: 12.0, isPositive: true }}
                    delay={0.1}
                    icon={<Search className="w-4 h-4" />}
                />
                <MetricCard
                    title="CPC Médio"
                    value={`R$ ${avgCPC.toFixed(2)}`}
                    trend={{ value: 0.05, isPositive: false }}
                    delay={0.2}
                />
                <MetricCard
                    title="Conversões"
                    value={totalConversions.toString()}
                    trend={{ value: 8.4, isPositive: true }}
                    delay={0.3}
                />
                <MetricCard
                    title="Índice de Qualidade"
                    value="8.5/10"
                    delay={0.4}
                    icon={<Target className="w-4 h-4" />}
                />
            </div>

            {/* Keywords Performance */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-6">Performance por Palavra-Chave</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 text-left rounded-l-lg">Palavra-chave</th>
                                <th className="px-4 py-3 text-right">Impressões</th>
                                <th className="px-4 py-3 text-right">Cliques</th>
                                <th className="px-4 py-3 text-right">CTR</th>
                                <th className="px-4 py-3 text-right">CPC</th>
                                <th className="px-4 py-3 text-right">Conversões</th>
                                <th className="px-4 py-3 text-right">Taxa Conv.</th>
                                <th className="px-4 py-3 text-right rounded-r-lg">Posição</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {GOOGLE_KEYWORDS.map((kw, i) => (
                                <motion.tr
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
                                    className="hover:bg-slate-50 transition-colors"
                                >
                                    <td className="px-4 py-3 font-medium text-slate-700">{kw.keyword}</td>
                                    <td className="px-4 py-3 text-right text-slate-600">{kw.impressions.toLocaleString('pt-BR')}</td>
                                    <td className="px-4 py-3 text-right text-slate-600">{kw.clicks.toLocaleString('pt-BR')}</td>
                                    <td className="px-4 py-3 text-right">
                                        <span className={`font-semibold ${kw.ctr >= 2.5 ? 'text-emerald-600' : 'text-slate-600'}`}>
                                            {kw.ctr.toFixed(1)}%
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right text-slate-600">R$ {kw.cpc.toFixed(2)}</td>
                                    <td className="px-4 py-3 text-right font-semibold text-slate-700">{kw.conversions}</td>
                                    <td className="px-4 py-3 text-right">
                                        <span className={`font-semibold ${kw.convRate >= 3.5 ? 'text-emerald-600' : 'text-slate-600'}`}>
                                            {kw.convRate.toFixed(1)}%
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${kw.position <= 1.5 ? 'bg-emerald-100 text-emerald-700' :
                                            kw.position <= 2.0 ? 'bg-blue-100 text-blue-700' :
                                                'bg-amber-100 text-amber-700'
                                            }`}>
                                            {kw.position.toFixed(1)}
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Age Demographics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Performance por Idade</h3>
                    <div className="h-[300px] w-full" style={{ minWidth: 0 }}>
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={GOOGLE_DEMOGRAPHICS_AGE}>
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
                                    <Bar dataKey="roas" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
                        {GOOGLE_DEMOGRAPHICS_AGE.slice(0, 3).map((demo, i) => (
                            <div key={i} className="text-center">
                                <div className="font-semibold text-slate-700">{demo.age}</div>
                                <div className="text-slate-500">{demo.conversions} conv.</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Gender Demographics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Performance por Gênero</h3>
                    <div className="h-[300px] w-full flex items-center justify-center" style={{ minWidth: 0 }}>
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={GOOGLE_DEMOGRAPHICS_GENDER}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={(entry: any) => `${entry.gender} ${entry.percentage}%`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="percentage"
                                    >
                                        {GOOGLE_DEMOGRAPHICS_GENDER.map((entry, index) => (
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
                        {GOOGLE_DEMOGRAPHICS_GENDER.map((demo, i) => (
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

            {/* Insights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Insights Principais
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white p-4 rounded-xl">
                        <div className="font-semibold text-slate-800 mb-2">🎯 Melhor Palavra-Chave</div>
                        <p className="text-slate-600">"farmácia online" tem o melhor CTR (3.0%) e posição média 1.2</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl">
                        <div className="font-semibold text-slate-800 mb-2">👥 Público Ideal</div>
                        <p className="text-slate-600">Faixa 35-44 anos tem ROAS de 5.5x, 40% acima da média</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl">
                        <div className="font-semibold text-slate-800 mb-2">💡 Oportunidade</div>
                        <p className="text-slate-600">Aumentar budget em "dermocosméticos" - alta taxa de conversão (4.0%)</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
