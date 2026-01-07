export const OVERVIEW_METRICS = {
    revenue: 125430.50,
    orders: 1450,
    roas: 4.5,
    conversionRate: 3.2,
    cpa: 15.40,
    ltv: 245.80,
};

export const TREND_DATA = [
    { p: '01', revenue: 4000, roas: 3.2, orders: 45 },
    { p: '05', revenue: 3000, roas: 3.0, orders: 38 },
    { p: '10', revenue: 2000, roas: 2.8, orders: 25 },
    { p: '15', revenue: 2780, roas: 3.5, orders: 32 },
    { p: '20', revenue: 1890, roas: 3.0, orders: 28 },
    { p: '25', revenue: 2390, roas: 3.8, orders: 35 },
    { p: '30', revenue: 3490, roas: 4.3, orders: 52 },
];

// Prediction Data - Next 30 days forecast
export const PREDICTION_DATA = [
    { day: '01', predicted: 3800, confidence: 'high', lower: 3400, upper: 4200 },
    { day: '05', predicted: 4100, confidence: 'high', lower: 3700, upper: 4500 },
    { day: '10', predicted: 4500, confidence: 'medium', lower: 3900, upper: 5100 },
    { day: '15', predicted: 4800, confidence: 'medium', lower: 4100, upper: 5500 },
    { day: '20', predicted: 5200, confidence: 'medium', lower: 4400, upper: 6000 },
    { day: '25', predicted: 5500, confidence: 'low', lower: 4600, upper: 6400 },
    { day: '30', predicted: 5800, confidence: 'low', lower: 4800, upper: 6800 },
];

export const PREDICTION_INSIGHTS = [
    {
        id: 1,
        type: 'success',
        message: 'Tendência de crescimento de 18% prevista para os próximos 30 dias',
        metric: 'Receita',
        impact: 'high'
    },
    {
        id: 2,
        type: 'info',
        message: 'Pico de vendas esperado entre dias 20-25 do mês',
        metric: 'Sazonalidade',
        impact: 'medium'
    },
    {
        id: 3,
        type: 'warning',
        message: 'Aumente o budget em 15% para aproveitar o momento favorável',
        metric: 'Orçamento',
        impact: 'high'
    },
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

// Google Ads - Keywords Data
export const GOOGLE_KEYWORDS = [
    { keyword: 'farmácia online', impressions: 45000, clicks: 1350, ctr: 3.0, cpc: 0.85, conversions: 45, convRate: 3.3, position: 1.2 },
    { keyword: 'remédio para gripe', impressions: 38000, clicks: 1140, ctr: 3.0, cpc: 0.65, conversions: 38, convRate: 3.3, position: 1.5 },
    { keyword: 'vitamina c', impressions: 52000, clicks: 1040, ctr: 2.0, cpc: 0.45, conversions: 31, convRate: 3.0, position: 2.1 },
    { keyword: 'suplementos', impressions: 28000, clicks: 840, ctr: 3.0, cpc: 0.95, conversions: 29, convRate: 3.5, position: 1.8 },
    { keyword: 'protetor solar', impressions: 35000, clicks: 700, ctr: 2.0, cpc: 0.75, conversions: 24, convRate: 3.4, position: 2.3 },
    { keyword: 'whey protein', impressions: 42000, clicks: 630, ctr: 1.5, cpc: 1.20, conversions: 22, convRate: 3.5, position: 1.4 },
    { keyword: 'colágeno', impressions: 31000, clicks: 620, ctr: 2.0, cpc: 0.55, conversions: 21, convRate: 3.4, position: 1.9 },
    { keyword: 'dermocosméticos', impressions: 25000, clicks: 500, ctr: 2.0, cpc: 1.10, conversions: 20, convRate: 4.0, position: 1.6 },
];

// Google Ads - Demographics
export const GOOGLE_DEMOGRAPHICS_AGE = [
    { age: '18-24', impressions: 15000, clicks: 450, conversions: 12, revenue: 2400, roas: 3.2 },
    { age: '25-34', impressions: 45000, clicks: 1350, conversions: 48, revenue: 9600, roas: 4.8 },
    { age: '35-44', impressions: 52000, clicks: 1560, conversions: 62, revenue: 15500, roas: 5.5 },
    { age: '45-54', impressions: 38000, clicks: 1140, conversions: 45, revenue: 11250, roas: 4.9 },
    { age: '55-64', impressions: 28000, clicks: 840, conversions: 28, revenue: 7000, roas: 4.2 },
    { age: '65+', impressions: 18000, clicks: 540, conversions: 15, revenue: 3750, roas: 3.5 },
];

export const GOOGLE_DEMOGRAPHICS_GENDER = [
    { gender: 'Feminino', impressions: 120000, clicks: 3600, conversions: 132, revenue: 33000, roas: 5.2, percentage: 55 },
    { gender: 'Masculino', impressions: 96000, clicks: 2880, conversions: 78, revenue: 19500, roas: 4.1, percentage: 35 },
    { gender: 'Não especificado', impressions: 24000, clicks: 720, conversions: 15, revenue: 3750, roas: 3.8, percentage: 10 },
];

// Meta Ads - Demographics
export const META_DEMOGRAPHICS_AGE = [
    { age: '18-24', impressions: 25000, clicks: 750, conversions: 22, revenue: 5500, roas: 4.2, engagement: 8.5 },
    { age: '25-34', impressions: 58000, clicks: 1740, conversions: 78, revenue: 19500, roas: 5.8, engagement: 12.3 },
    { age: '35-44', impressions: 48000, clicks: 1440, conversions: 65, revenue: 16250, roas: 6.2, engagement: 10.8 },
    { age: '45-54', impressions: 32000, clicks: 960, conversions: 38, revenue: 9500, roas: 5.1, engagement: 7.2 },
    { age: '55-64', impressions: 18000, clicks: 540, conversions: 18, revenue: 4500, roas: 4.5, engagement: 5.8 },
    { age: '65+', impressions: 12000, clicks: 360, conversions: 9, revenue: 2250, roas: 3.8, engagement: 4.2 },
];

export const META_DEMOGRAPHICS_GENDER = [
    { gender: 'Feminino', impressions: 115000, clicks: 3450, conversions: 145, revenue: 36250, roas: 6.1, percentage: 60 },
    { gender: 'Masculino', impressions: 78000, clicks: 2340, conversions: 85, revenue: 21250, roas: 4.8, percentage: 40 },
];

export const META_PLACEMENTS = [
    { placement: 'Feed Instagram', impressions: 85000, clicks: 2550, conversions: 102, roas: 6.8, ctr: 3.0 },
    { placement: 'Stories Instagram', impressions: 52000, clicks: 1560, conversions: 62, roas: 5.2, ctr: 3.0 },
    { placement: 'Feed Facebook', impressions: 38000, clicks: 1140, conversions: 45, roas: 4.5, ctr: 3.0 },
    { placement: 'Reels', impressions: 18000, clicks: 540, conversions: 21, roas: 4.2, ctr: 3.0 },
];

// Enhanced Creatives Data
export const CREATIVES_DETAILED = [
    {
        id: 1,
        name: 'Promoção Ômega 3',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=60',
        platform: 'Meta',
        format: 'Imagem Quadrada',
        roas: 6.8,
        ctr: 3.2,
        impressions: 45000,
        clicks: 1440,
        conversions: 58,
        revenue: 14500,
        spend: 2132,
        cpc: 1.48,
        cpa: 36.76,
        engagement: 12.5,
        videoViews: 0,
        status: 'active',
        insights: ['Melhor performance em Feed Instagram', 'Público 35-44 anos converte 40% mais', 'Horário ideal: 19h-22h']
    },
    {
        id: 2,
        name: 'Kit Gripe - Inverno',
        image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&auto=format&fit=crop&q=60',
        platform: 'Google',
        format: 'Display Responsivo',
        roas: 4.2,
        ctr: 2.1,
        impressions: 38000,
        clicks: 798,
        conversions: 28,
        revenue: 7000,
        spend: 1667,
        cpc: 2.09,
        cpa: 59.54,
        engagement: 0,
        videoViews: 0,
        status: 'active',
        insights: ['Forte sazonalidade - pico em dias frios', 'Palavras "gripe" e "resfriado" têm melhor CTR', 'Mobile converte 25% menos']
    },
    {
        id: 3,
        name: 'Dermo Cosméticos Premium',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=60',
        platform: 'Meta',
        format: 'Carrossel',
        roas: 7.2,
        ctr: 3.8,
        impressions: 52000,
        clicks: 1976,
        conversions: 82,
        revenue: 24600,
        spend: 3417,
        cpc: 1.73,
        cpa: 41.67,
        engagement: 15.8,
        videoViews: 0,
        status: 'active',
        insights: ['Carrossel aumentou CTR em 45%', 'Público feminino 25-44 é 80% das conversões', 'Stories tem ROAS 20% superior ao Feed']
    },
    {
        id: 4,
        name: 'Suplementos Gym - Vídeo',
        image: 'https://images.unsplash.com/photo-1517142081285-ca711d9dd920?w=800&auto=format&fit=crop&q=60',
        platform: 'Meta',
        format: 'Vídeo 15s',
        roas: 5.5,
        ctr: 4.2,
        impressions: 68000,
        clicks: 2856,
        conversions: 95,
        revenue: 23750,
        spend: 4318,
        cpc: 1.51,
        cpa: 45.45,
        engagement: 18.2,
        videoViews: 12500,
        status: 'active',
        insights: ['Vídeo tem 60% mais engajamento', 'Reels é o melhor placement (ROAS 6.8)', 'Público masculino 25-34 domina (65%)']
    },
    {
        id: 5,
        name: 'Vitamina C Kids',
        image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&auto=format&fit=crop&q=60',
        platform: 'Google',
        format: 'Shopping',
        roas: 3.8,
        ctr: 1.8,
        impressions: 28000,
        clicks: 504,
        conversions: 18,
        revenue: 4500,
        spend: 1184,
        cpc: 2.35,
        cpa: 65.78,
        engagement: 0,
        videoViews: 0,
        status: 'active',
        insights: ['Shopping Ads tem menor CPC que Search', 'Pais buscam mais em fins de semana', 'Imagem do produto é decisiva']
    },
    {
        id: 6,
        name: 'Protetor Solar Verão',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&auto=format&fit=crop&q=60',
        platform: 'Meta',
        format: 'Stories Vertical',
        roas: 6.2,
        ctr: 3.5,
        impressions: 42000,
        clicks: 1470,
        conversions: 62,
        revenue: 15500,
        spend: 2500,
        cpc: 1.70,
        cpa: 40.32,
        engagement: 14.2,
        videoViews: 0,
        status: 'active',
        insights: ['Sazonalidade forte - verão converte 3x mais', 'Stories vertical tem CTR 40% maior', 'Público feminino 25-44 anos']
    },
];

export const CREATIVE_PERFORMANCE_INSIGHTS = [
    {
        id: 1,
        type: 'success',
        message: 'Criativos em formato Carrossel têm ROAS 35% superior à média',
        metric: 'Formato',
        impact: 'high'
    },
    {
        id: 2,
        type: 'success',
        message: 'Vídeos curtos (15s) geram 60% mais engajamento',
        metric: 'Engajamento',
        impact: 'high'
    },
    {
        id: 3,
        type: 'info',
        message: 'Stories Instagram é o placement com melhor CTR (3.8%)',
        metric: 'Placement',
        impact: 'medium'
    },
    {
        id: 4,
        type: 'warning',
        message: 'Criativos com mais de 30 dias precisam ser renovados',
        metric: 'Fadiga',
        impact: 'medium'
    },
];

export const CREATIVES_MOCK = CREATIVES_DETAILED.map(c => ({
    id: c.id,
    name: c.name,
    image: c.image,
    roas: c.roas,
    ctr: c.ctr,
    platform: c.platform
}));
