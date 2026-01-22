
export interface Transaction {
    hash: string;
    method: string;
    block: number;
    age: string;
    from: string;
    to: string;
    value: string;
    fee: string;
    status: 'success' | 'pending' | 'failed';
}

export interface Block {
    height: number;
    hash: string;
    age: string;
    miner: string;
    txs: number;
    reward: string;
    size: string;
}

export const mockTransactions: Transaction[] = [
    { hash: '0x9a8f...9f01', method: 'Transfer', block: 124592, age: '10s', from: '5Gj8...9kL', to: '5Hm2...1pQ', value: '142.50 MTN', fee: '0.002', status: 'success' },
    { hash: '0x2b4c...f0a1', method: 'Stake', block: 124592, age: '15s', from: '5Kp9...3mN', to: 'Subnet 4 Pool', value: '5000.00 MTN', fee: '0.005', status: 'success' },
    { hash: '0x1d7e...1d2e', method: 'Register', block: 124591, age: '22s', from: '5Xr1...7tY', to: 'Network', value: '1000.00 MTN', fee: '0.1', status: 'pending' },
    { hash: '0x5g8h...j7k8', method: 'Transfer', block: 124591, age: '35s', from: '5Lm3...2kP', to: '5Qn6...4rS', value: '45.00 MTN', fee: '0.001', status: 'success' },
    { hash: '0x3f6a...e5f6', method: 'Delegate', block: 124590, age: '42s', from: '5Pt4...9uV', to: 'Validator 1', value: '890.15 MTN', fee: '0.003', status: 'failed' },
    { hash: '0x8h9i...k2l3', method: 'Transfer', block: 124590, age: '55s', from: '5Ab2...8cZ', to: '5Wy2...3xR', value: '12.50 MTN', fee: '0.001', status: 'success' },
    { hash: '0x4j5k...m4n5', method: 'Stake', block: 124589, age: '1m 12s', from: '5Cd3...4eF', to: 'Subnet 2 Pool', value: '250.00 MTN', fee: '0.002', status: 'success' },
];

export const mockBlocks: Block[] = [
    { height: 124592, hash: '0x0000...a1b2', age: '2s', miner: '5D4a...9fK', txs: 142, reward: '1.00 MTN', size: '1.2 MB' },
    { height: 124591, hash: '0x0000...c3d4', age: '14s', miner: '5H2b...1cL', txs: 98, reward: '1.00 MTN', size: '0.9 MB' },
    { height: 124590, hash: '0x0000...e5f6', age: '26s', miner: '5J8d...4eM', txs: 215, reward: '0.98 MTN', size: '1.8 MB' },
    { height: 124589, hash: '0x0000...g7h8', age: '38s', miner: '5K1a...7bP', txs: 112, reward: '1.00 MTN', size: '1.1 MB' },
    { height: 124588, hash: '0x0000...i9j0', age: '50s', miner: '5L9c...3fQ', txs: 87, reward: '1.00 MTN', size: '0.8 MB' },
];

export const getTransactions = async (): Promise<Transaction[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockTransactions), 700);
    });
};

export const getBlocks = async (): Promise<Block[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockBlocks), 600);
    });
};
