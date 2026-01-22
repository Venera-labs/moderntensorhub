import { Subnet } from '../../types';

export const mockSubnets: Subnet[] = [
    { rank: 1, name: 'Text Prompting', netUid: 1, emission: 18.42, miners: 1024, staked: '1.2M', daily: '+$24,500', status: 'active' },
    { rank: 2, name: 'Machine Translation', netUid: 2, emission: 12.15, miners: 892, staked: '840K', daily: '+$18,200', status: 'active' },
    { rank: 3, name: 'Data Scraping', netUid: 3, emission: 9.80, miners: 2100, staked: '620K', daily: '+$12,400', status: 'active' },
    { rank: 4, name: 'Image Generation', netUid: 4, emission: 8.45, miners: 512, staked: '580K', daily: '+$10,100', status: 'warning' },
    { rank: 5, name: 'Audio Synthesis', netUid: 5, emission: 6.20, miners: 340, staked: '410K', daily: '+$8,300', status: 'active' },
];

export interface SubnetInfo {
    id: string;
    title: string;
    subtitle: string;
    emission: string;
    desc: string;
    miners: string;
    validators: string;
    tempo: string;
    textColor: string;
    bgColor: string;
    borderColor: string;
    hoverText: string;
    shadow: string;
    hex: string;
    sparklineType: 'curve' | 'sharp';
}

export const mockSubnetDetails: SubnetInfo[] = [
    {
        id: 'SN1', title: 'Text Gen', subtitle: 'Prompting', emission: '18.5%',
        desc: 'Decentralized text generation and large language model fine-tuning network.',
        miners: '1,024', validators: '64', tempo: '360 blk',
        textColor: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30',
        hoverText: 'group-hover:text-neon-cyan', shadow: 'shadow-[0_0_10px_rgba(0,243,255,0.2)]', hex: '#00f3ff', sparklineType: 'curve'
    },
    {
        id: 'SN2', title: 'Image Gen', subtitle: 'Diffusion', emission: '12.2%',
        desc: 'Distributed stable diffusion inference and model training network.',
        miners: '850', validators: '42', tempo: '100 blk',
        textColor: 'text-neon-pink', bgColor: 'bg-neon-pink/10', borderColor: 'border-neon-pink/30',
        hoverText: 'group-hover:text-neon-pink', shadow: 'shadow-[0_0_10px_rgba(255,0,255,0.2)]', hex: '#ff00ff', sparklineType: 'curve'
    },
    {
        id: 'SN3', title: 'Fin. Data', subtitle: 'Time Series', emission: '8.7%',
        desc: 'Predictive financial modeling and real-time market data analysis.',
        miners: '512', validators: '30', tempo: '360 blk',
        textColor: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30',
        hoverText: 'group-hover:text-neon-purple', shadow: 'shadow-[0_0_10px_rgba(188,19,254,0.2)]', hex: '#bc13fe', sparklineType: 'curve'
    },
    {
        id: 'SN4', title: 'Storage', subtitle: 'Files', emission: '5.1%',
        desc: 'Distributed file storage with cryptographic proof of retrievability.',
        miners: '2,400', validators: '128', tempo: '100 blk',
        textColor: 'text-teal-400', bgColor: 'bg-teal-400/10', borderColor: 'border-teal-400/30',
        hoverText: 'group-hover:text-teal-400', shadow: 'shadow-[0_0_10px_rgba(45,212,191,0.2)]', hex: '#2dd4bf', sparklineType: 'curve'
    },
    {
        id: 'SN5', title: 'Scraping', subtitle: 'Data', emission: '4.5%',
        desc: 'Automated web scraping and data aggregation for AI training datasets.',
        miners: '450', validators: '25', tempo: '360 blk',
        textColor: 'text-orange-500', bgColor: 'bg-orange-500/10', borderColor: 'border-orange-500/30',
        hoverText: 'group-hover:text-orange-500', shadow: 'shadow-[0_0_10px_rgba(249,115,22,0.2)]', hex: '#f97316', sparklineType: 'sharp'
    },
    {
        id: 'SN6', title: 'Audio Gen', subtitle: 'Sound', emission: '3.8%',
        desc: 'Text-to-speech and music generation subnet powered by transformers.',
        miners: '320', validators: '18', tempo: '100 blk',
        textColor: 'text-blue-500', bgColor: 'bg-blue-500/10', borderColor: 'border-blue-500/30',
        hoverText: 'group-hover:text-blue-500', shadow: 'shadow-[0_0_10px_rgba(59,130,246,0.2)]', hex: '#3b82f6', sparklineType: 'curve'
    },
    {
        id: 'SN7', title: 'Translate', subtitle: 'Language', emission: '3.2%',
        desc: 'High-fidelity multi-language translation and localization services.',
        miners: '280', validators: '16', tempo: '360 blk',
        textColor: 'text-indigo-500', bgColor: 'bg-indigo-500/10', borderColor: 'border-indigo-500/30',
        hoverText: 'group-hover:text-indigo-500', shadow: 'shadow-[0_0_10px_rgba(99,102,241,0.2)]', hex: '#6366f1', sparklineType: 'sharp'
    },
    {
        id: 'SN8', title: 'Pretraining', subtitle: 'Base', emission: '2.5%',
        desc: 'Distributed pretraining of foundational models from scratch.',
        miners: '600', validators: '35', tempo: '100 blk',
        textColor: 'text-emerald-500', bgColor: 'bg-emerald-500/10', borderColor: 'border-emerald-500/30',
        hoverText: 'group-hover:text-emerald-500', shadow: 'shadow-[0_0_10px_rgba(16,185,129,0.2)]', hex: '#10b981', sparklineType: 'curve'
    },
];

export const getSubnets = async (): Promise<SubnetInfo[]> => {
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockSubnetDetails), 500);
    });
};
