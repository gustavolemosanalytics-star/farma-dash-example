"use client";

import { motion } from "framer-motion";
import MetricCard from "@/components/dashboard/MetricCard";
import { Search } from "lucide-react";

export default function GoogleAdsPage() {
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
                    value="24.5k"
                    trend={{ value: 12.0, isPositive: true }}
                    delay={0.1}
                />
                <MetricCard
                    title="CPC Médio"
                    value="R$ 0,45"
                    trend={{ value: 0.05, isPositive: false }}
                    delay={0.2}
                />
                <MetricCard
                    title="Conversões"
                    value="850"
                    trend={{ value: 8.4, isPositive: true }}
                    delay={0.3}
                />
                <MetricCard
                    title=" Índice de Qualidade"
                    value="8.5/10"
                    delay={0.4}
                />
            </div>

            <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-dashed border-slate-300 min-h-[400px]">
                <div className="bg-slate-50 p-4 rounded-full mb-4">
                    <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-700">Integração Necessária</h3>
                <p className="text-slate-500 text-center max-w-md mt-2">
                    Conecte sua conta do Google Ads para visualizar os dados de palavras-chave e campanhas de Shopping em tempo real.
                </p>
                <button className="mt-6 text-indigo-600 font-medium hover:underline">
                    Ver documentação de API
                </button>
            </div>
        </div>
    );
}
