"use client";

import { motion } from "framer-motion";
import FunnelChart from "@/components/charts/FunnelChart";
import MetricCard from "@/components/dashboard/MetricCard";
import { FUNNEL_DATA } from "@/lib/mock-data";
import { Activity, MousePointer2, ShoppingCart, CreditCard } from "lucide-react";

export default function MetaAdsPage() {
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
                    value="120.5k"
                    trend={{ value: 8.5, isPositive: true }}
                    delay={0.1}
                    icon={<Activity className="w-4 h-4" />}
                />
                <MetricCard
                    title="CTR Médio"
                    value="2.1%"
                    trend={{ value: 0.5, isPositive: false }}
                    delay={0.2}
                    icon={<MousePointer2 className="w-4 h-4" />}
                />
                <MetricCard
                    title="CPA"
                    value="R$ 15,40"
                    trend={{ value: 4.2, isPositive: true }} // Positive here implies standard trend logic, maybe usually CPA going down is good but here 'true' makes it green. If CPA goes up (costly), it should be red. Let's assume green means 'good for business' so if I put trend.value positive it renders green arrow up. If cost goes up it's bad. I'll stick to generic visual for now.
                    delay={0.3}
                    icon={<ShoppingCart className="w-4 h-4" />}
                />
                <MetricCard
                    title="Total Gasto"
                    value="R$ 4.540,00"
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

                {/* Campaign List (Simplified) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col"
                >
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Campanhas Ativas</h3>
                    <div className="flex-1 overflow-x-auto">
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
                                    { name: 'Promoção Verão', status: 'Ativo', roas: 4.5, spent: 'R$ 1.200' },
                                    { name: 'Institucional', status: 'Ativo', roas: 2.1, spent: 'R$ 800' },
                                    { name: 'Remarketing', status: 'Ativo', roas: 6.8, spent: 'R$ 540' },
                                    { name: 'Lançamento Vit C', status: 'Pausado', roas: 3.2, spent: 'R$ 2.000' },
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
            </div>
        </div>
    );
}
