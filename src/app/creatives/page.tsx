"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CREATIVES_DETAILED, CREATIVE_PERFORMANCE_INSIGHTS } from "@/lib/mock-data";
import { Filter, Facebook, X, TrendingUp, Eye, MousePointer, DollarSign, Target, Lightbulb, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CreativesPage() {
    const [filter, setFilter] = useState<'All' | 'Meta' | 'Google'>('All');
    const [selectedCreative, setSelectedCreative] = useState<typeof CREATIVES_DETAILED[0] | null>(null);
    const [sortBy, setSortBy] = useState<'roas' | 'ctr' | 'conversions'>('roas');

    const filteredCreatives = CREATIVES_DETAILED
        .filter((c) => filter === 'All' || c.platform === filter)
        .sort((a, b) => b[sortBy] - a[sortBy]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Galeria de Criativos</h1>
                    <p className="text-slate-500">Análise profunda de performance visual dos seus anúncios.</p>
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm"
                    >
                        <option value="roas">Ordenar por ROAS</option>
                        <option value="ctr">Ordenar por CTR</option>
                        <option value="conversions">Ordenar por Conversões</option>
                    </select>
                </div>
            </div>

            {/* Performance Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {CREATIVE_PERFORMANCE_INSIGHTS.map((insight, i) => (
                    <motion.div
                        key={insight.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className={`p-4 rounded-xl border-l-4 ${insight.type === 'success' ? 'bg-emerald-50 border-emerald-500' :
                                insight.type === 'warning' ? 'bg-amber-50 border-amber-500' :
                                    'bg-blue-50 border-blue-500'
                            }`}
                    >
                        <p className={`text-sm font-medium mb-1 ${insight.type === 'success' ? 'text-emerald-800' :
                                insight.type === 'warning' ? 'text-amber-800' :
                                    'text-blue-800'
                            }`}>
                            {insight.message}
                        </p>
                        <span className={`text-xs uppercase tracking-wider font-semibold ${insight.type === 'success' ? 'text-emerald-600' :
                                insight.type === 'warning' ? 'text-amber-600' :
                                    'text-blue-600'
                            }`}>
                            {insight.metric}
                        </span>
                    </motion.div>
                ))}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-fit">
                {(['All', 'Meta', 'Google'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            filter === f
                                ? "bg-slate-900 text-white shadow-md"
                                : "text-slate-600 hover:bg-slate-50"
                        )}
                    >
                        {f === 'All' ? 'Todos' : f}
                    </button>
                ))}
            </div>

            {/* Creatives Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode='popLayout'>
                    {filteredCreatives.map((creative, index) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            key={creative.id}
                            onClick={() => setSelectedCreative(creative)}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 group cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all"
                        >
                            <div className="aspect-[4/5] relative overflow-hidden bg-slate-100">
                                <img
                                    src={creative.image}
                                    alt={creative.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* ROAS Badge */}
                                <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg ${creative.roas >= 6 ? 'bg-emerald-500 text-white' :
                                        creative.roas >= 4 ? 'bg-blue-500 text-white' :
                                            'bg-amber-500 text-white'
                                    }`}>
                                    ROAS {creative.roas.toFixed(1)}x
                                </div>

                                {/* Platform Badge */}
                                <div className="absolute top-3 left-3">
                                    {creative.platform === 'Meta' ? (
                                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg">
                                            <Facebook className="w-4 h-4" />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xs shadow-lg">
                                            G
                                        </div>
                                    )}
                                </div>

                                {/* Status Badge */}
                                <div className="absolute bottom-3 left-3">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${creative.status === 'active' ? 'bg-green-500 text-white' : 'bg-slate-500 text-white'
                                        }`}>
                                        {creative.status === 'active' ? 'Ativo' : 'Pausado'}
                                    </span>
                                </div>

                                {/* Video indicator */}
                                {creative.videoViews > 0 && (
                                    <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                                        <Play className="w-3 h-3 text-white" />
                                        <span className="text-xs text-white font-medium">{(creative.videoViews / 1000).toFixed(1)}k</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-4">
                                <h3 className="font-semibold text-slate-800 mb-2">{creative.name}</h3>
                                <div className="text-xs text-slate-500 mb-3">{creative.format}</div>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-slate-50 p-2 rounded-lg">
                                        <div className="text-slate-500">CTR</div>
                                        <div className="font-bold text-slate-800">{creative.ctr.toFixed(1)}%</div>
                                    </div>
                                    <div className="bg-slate-50 p-2 rounded-lg">
                                        <div className="text-slate-500">Conv.</div>
                                        <div className="font-bold text-slate-800">{creative.conversions}</div>
                                    </div>
                                </div>
                                <div className="mt-3 text-center text-xs text-indigo-600 font-medium group-hover:text-indigo-700">
                                    Ver análise completa →
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Creative Detail Modal */}
            <AnimatePresence>
                {selectedCreative && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCreative(null)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                        >
                            {/* Header */}
                            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-start z-10">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-800">{selectedCreative.name}</h2>
                                    <p className="text-slate-500 mt-1">{selectedCreative.format} • {selectedCreative.platform}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedCreative(null)}
                                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Image */}
                                <div className="aspect-video rounded-xl overflow-hidden bg-slate-100">
                                    <img
                                        src={selectedCreative.image}
                                        alt={selectedCreative.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Key Metrics */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-xl">
                                        <div className="flex items-center gap-2 mb-2">
                                            <TrendingUp className="w-4 h-4 text-emerald-600" />
                                            <span className="text-xs text-emerald-700 font-medium">ROAS</span>
                                        </div>
                                        <div className="text-2xl font-bold text-emerald-900">{selectedCreative.roas.toFixed(1)}x</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
                                        <div className="flex items-center gap-2 mb-2">
                                            <MousePointer className="w-4 h-4 text-blue-600" />
                                            <span className="text-xs text-blue-700 font-medium">CTR</span>
                                        </div>
                                        <div className="text-2xl font-bold text-blue-900">{selectedCreative.ctr.toFixed(1)}%</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Target className="w-4 h-4 text-purple-600" />
                                            <span className="text-xs text-purple-700 font-medium">Conversões</span>
                                        </div>
                                        <div className="text-2xl font-bold text-purple-900">{selectedCreative.conversions}</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-xl">
                                        <div className="flex items-center gap-2 mb-2">
                                            <DollarSign className="w-4 h-4 text-amber-600" />
                                            <span className="text-xs text-amber-700 font-medium">Receita</span>
                                        </div>
                                        <div className="text-2xl font-bold text-amber-900">R$ {(selectedCreative.revenue / 1000).toFixed(1)}k</div>
                                    </div>
                                </div>

                                {/* Detailed Stats */}
                                <div className="bg-slate-50 rounded-xl p-6">
                                    <h3 className="font-bold text-slate-800 mb-4">Métricas Detalhadas</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                                        <div>
                                            <div className="text-slate-500">Impressões</div>
                                            <div className="font-semibold text-slate-800">{selectedCreative.impressions.toLocaleString('pt-BR')}</div>
                                        </div>
                                        <div>
                                            <div className="text-slate-500">Cliques</div>
                                            <div className="font-semibold text-slate-800">{selectedCreative.clicks.toLocaleString('pt-BR')}</div>
                                        </div>
                                        <div>
                                            <div className="text-slate-500">CPC</div>
                                            <div className="font-semibold text-slate-800">R$ {selectedCreative.cpc.toFixed(2)}</div>
                                        </div>
                                        <div>
                                            <div className="text-slate-500">CPA</div>
                                            <div className="font-semibold text-slate-800">R$ {selectedCreative.cpa.toFixed(2)}</div>
                                        </div>
                                        <div>
                                            <div className="text-slate-500">Gasto Total</div>
                                            <div className="font-semibold text-slate-800">R$ {selectedCreative.spend.toLocaleString('pt-BR')}</div>
                                        </div>
                                        {selectedCreative.engagement > 0 && (
                                            <div>
                                                <div className="text-slate-500">Engajamento</div>
                                                <div className="font-semibold text-slate-800">{selectedCreative.engagement.toFixed(1)}%</div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* AI Insights */}
                                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Lightbulb className="w-5 h-5 text-indigo-600" />
                                        <h3 className="font-bold text-slate-800">Insights Inteligentes</h3>
                                    </div>
                                    <ul className="space-y-2">
                                        {selectedCreative.insights.map((insight, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                                                <span className="text-indigo-600 mt-0.5">•</span>
                                                <span>{insight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3">
                                    <button className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
                                        Duplicar Criativo
                                    </button>
                                    <button className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors">
                                        Editar Campanha
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
