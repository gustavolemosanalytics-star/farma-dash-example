export const OVERVIEW_METRICS = {
    revenue: 125430.50,
    orders: 1450,
    roas: 4.5,
    conversionRate: 3.2,
};

export const TREND_DATA = [
    { p: '01', revenue: 4000, roas: 3.2 },
    { p: '05', revenue: 3000, roas: 3.0 },
    { p: '10', revenue: 2000, roas: 2.8 },
    { p: '15', revenue: 2780, roas: 3.5 },
    { p: '20', revenue: 1890, roas: 3.0 },
    { p: '25', revenue: 2390, roas: 3.8 },
    { p: '30', revenue: 3490, roas: 4.3 },
];

export const INSIGHTS = [
    {
        id: 1,
        type: 'success',
        message: 'Seu ROAS aumentou 15% nos últimos 7 dias. Ótimo trabalho!',
        metric: 'ROAS',
    },
    {
        id: 2,
        type: 'warning',
        message: 'O CPA da campanha "Vitamina C" está 20% acima da meta.',
        metric: 'CPA',
    },
    {
        id: 3,
        type: 'info',
        message: 'Domingo é o dia com maior taxa de conversão (4.1%).',
        metric: 'Conversão',
    },
];

export const FUNNEL_DATA = [
    { name: 'Impressões', value: 120000, fill: '#0EA5E9' },
    { name: 'Cliques', value: 3500, fill: '#6366f1' },
    { name: 'Add. Carrinho', value: 800, fill: '#8b5cf6' },
    { name: 'Compras', value: 120, fill: '#10B981' },
];

export const CREATIVES_MOCK = [
    { id: 1, name: 'Promoção Ômega 3', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=60', roas: 5.2, ctr: 2.1, platform: 'Meta' },
    { id: 2, name: 'Kit Gripe', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&auto=format&fit=crop&q=60', roas: 3.8, ctr: 1.5, platform: 'Google' },
    { id: 3, name: 'Dermo Cosméticos', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=60', roas: 6.1, ctr: 3.0, platform: 'Meta' },
    { id: 4, name: 'Suplementos Gym', image: 'https://images.unsplash.com/photo-1517142081285-ca711d9dd920?w=800&auto=format&fit=crop&q=60', roas: 4.0, ctr: 1.8, platform: 'Meta' },
    { id: 5, name: 'Vitamina C Kids', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&auto=format&fit=crop&q=60', roas: 2.5, ctr: 0.9, platform: 'Google' },
];
