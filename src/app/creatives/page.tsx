"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CREATIVES_MOCK } from "@/lib/mock-data";
import { Filter, Facebook, Search } from "lucide-react";
import { cn } from "@/lib/utils";

// Simple Chrome Icon since Lucide doesn't have a specific Google 'G' icon that matches perfectly usually, but we can use something close or text.
// Actually let's just use text for simplicity or custom svg if needed.

export default function CreativesPage() {
    const [filter, setFilter] = useState<'All' | 'Meta' | 'Google'>('All');

    const filteredCreatives = CREATIVES_MOCK.filter(
        (c) => filter === 'All' || c.platform === filter
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Galeria de Criativos</h1>
                    <p className="text-slate-500">Analise a performance visual dos seus anúncios.</p>
                </div>

                <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode='popLayout'>
                    {filteredCreatives.map((creative) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={creative.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 group cursor-pointer hover:shadow-lg transition-all"
                        >
                            <div className="aspect-[4/5] relative overflow-hidden bg-slate-100">
                                <img
                                    src={creative.image}
                                    alt={creative.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-sm">
                                    ROAS {creative.roas}
                                </div>
                                <div className="absolute top-3 left-3">
                                    {creative.platform === 'Meta' ? (
                                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                                            <Facebook className="w-4 h-4" />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xs">
                                            G
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-4">
                                <h3 className="font-semibold text-slate-800 mb-1">{creative.name}</h3>
                                <div className="flex items-center justify-between text-sm text-slate-500">
                                    <span>CTR: {creative.ctr}%</span>
                                    <span className="text-indigo-600 font-medium">Ver detalhes</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
