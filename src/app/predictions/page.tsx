"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart
} from "recharts";
import { PREDICTION_DATA, PREDICTION_INSIGHTS } from "@/lib/mock-data";
import { TrendingUp, Brain, AlertTriangle, Lightbulb } from "lucide-react";

export default function PredictionsPage() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Predições IA</h1>
                    <p className="text-slate-500">Previsões inteligentes baseadas em machine learning</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                        Próximos 30 dias
                    </button>
                </div>
            </div>

            {/* Key Predictions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-2xl shadow-lg text-white"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Receita Prevista</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">R$ 148.500</p>
                    <p className="text-sm opacity-80">+18% vs. período anterior</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-lg text-white"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <Brain className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Confiança do Modelo</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">87%</p>
                    <p className="text-sm opacity-80">Alta precisão nos dados</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Oportunidade</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">+R$ 22k</p>
                    <p className="text-sm opacity-80">Potencial de crescimento</p>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Prediction Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-slate-800">Previsão de Receita</h3>
                        <p className="text-sm text-slate-500">Próximos 30 dias com intervalo de confiança</p>
                    </div>
                    <div className="h-[350px] w-full" style={{ minWidth: 0 }}>
                        {isMounted && (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={PREDICTION_DATA}>
                                    <defs>
                                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis
                                        dataKey="day"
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
                                        formatter={(value: any) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Previsto']}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="upper"
                                        stroke="none"
                                        fillOpacity={1}
                                        fill="url(#colorConfidence)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="lower"
                                        stroke="none"
                                        fillOpacity={1}
                                        fill="url(#colorConfidence)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="predicted"
                                        stroke="#10B981"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorPredicted)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                    <div className="mt-4 flex gap-4 text-xs text-slate-500">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            <span>Previsão</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                            <span>Intervalo de Confiança</span>
                        </div>
                    </div>
                </motion.div>

                {/* AI Insights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <div className="flex items-center gap-2 mb-6 text-purple-600">
                        <Brain className="w-6 h-6" />
                        <h3 className="text-lg font-bold text-slate-800">Insights da IA</h3>
                    </div>

                    <div className="space-y-4">
                        {PREDICTION_INSIGHTS.map((insight, index) => (
                            <motion.div
                                key={insight.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                                className={`p-4 rounded-xl border-l-4 ${insight.type === 'success' ? 'bg-emerald-50 border-emerald-500' :
                                        insight.type === 'warning' ? 'bg-amber-50 border-amber-500' :
                                            'bg-blue-50 border-blue-500'
                                    }`}
                            >
                                <div className="flex items-start gap-2 mb-2">
                                    {insight.impact === 'high' && <AlertTriangle className="w-4 h-4 mt-0.5 text-amber-600" />}
                                    <p className={`text-sm font-medium flex-1 ${insight.type === 'success' ? 'text-emerald-800' :
                                            insight.type === 'warning' ? 'text-amber-800' :
                                                'text-blue-800'
                                        }`}>
                                        {insight.message}
                                    </p>
                                </div>
                                <span className={`text-xs uppercase tracking-wider font-semibold ${insight.type === 'success' ? 'text-emerald-600' :
                                        insight.type === 'warning' ? 'text-amber-600' :
                                            'text-blue-600'
                                    }`}>
                                    {insight.metric}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-3 rounded-xl bg-purple-50 text-purple-600 font-medium text-sm hover:bg-purple-100 transition-colors">
                        Gerar novo relatório
                    </button>
                </motion.div>
            </div>

            {/* Methodology */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 rounded-2xl border border-slate-200"
            >
                <h3 className="text-lg font-bold text-slate-800 mb-4">Como funciona a predição?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600">
                    <div>
                        <div className="font-semibold text-slate-800 mb-2">📊 Análise de Dados</div>
                        <p>Processamos seus dados históricos de vendas, campanhas e sazonalidade dos últimos 90 dias.</p>
                    </div>
                    <div>
                        <div className="font-semibold text-slate-800 mb-2">🤖 Machine Learning</div>
                        <p>Algoritmos de séries temporais identificam padrões e tendências para projetar o futuro.</p>
                    </div>
                    <div>
                        <div className="font-semibold text-slate-800 mb-2">🎯 Recomendações</div>
                        <p>Sugestões acionáveis para otimizar budget e maximizar resultados no período previsto.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
