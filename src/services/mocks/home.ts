export interface NetworkStats {
    activeSubnets: number;
    totalModality: string;
    activeValidators: number;
    activeMiners: string;
    totalStaked: string;
    dailyEmission: string;
    blockHeight: number;
    blockTime: string;
}

export const mockNetworkStats: NetworkStats = {
    activeSubnets: 32,
    totalModality: 'TEXT, IMG, AUDIO',
    activeValidators: 1024,
    activeMiners: '45,200',
    totalStaked: '4.2M MTN',
    dailyEmission: '14,400 MTN',
    blockHeight: 1245920,
    blockTime: '12s'
};

export const getNetworkStats = async (): Promise<NetworkStats> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockNetworkStats), 600);
    });
};
