//! API Client for ModernTensor Backend
//! Fetches data from the backend API gateway

// @ts-ignore - Vite env
const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000';

interface ApiError {
    error: string;
    status: number;
}

async function fetchApi<T>(path: string): Promise<T> {
    const response = await fetch(`${API_BASE}${path}`);

    if (!response.ok) {
        const error: ApiError = await response.json().catch(() => ({
            error: `HTTP ${response.status}`,
            status: response.status
        }));
        throw new Error(error.error);
    }

    return response.json();
}

// ============ Types ============

export interface Block {
    number: number;
    hash: string;
    parent_hash: string;
    timestamp: number;
    tx_count: number;
}

export interface Transaction {
    hash: string;
    block_number: number;
    from: string;
    to: string | null;
    value: string;
    status: string;
    tx_type: string;
}

export interface Account {
    address: string;
    balance: string;
    transaction_count: number;
}

export interface Subnet {
    id: number;
    name: string;
    owner: string;
    tempo: number;
    emission_rate: string;
    max_neurons: number;
    neuron_count: number;
    total_stake: string;
    is_active: boolean;
}

export interface Neuron {
    uid: number;
    subnet_id: number;
    hotkey: string;
    coldkey: string;
    stake: string;
    trust: number;
    consensus: number;
    incentive: number;
    dividends: number;
    emission: string;
    is_active: boolean;
}

export interface Validator {
    address: string;
    stake: string;
    is_active: boolean;
    commission: number;
}

export interface HealthStatus {
    status: string;
    version: string;
    indexer: boolean;
    rpc: boolean;
}

// ============ API Functions ============

export const api = {
    // Health
    health: () => fetchApi<HealthStatus>('/health'),

    // Explorer
    getBlocks: () => fetchApi<{ latest_block: Block }>('/api/v1/blocks'),
    getBlock: (height: number) => fetchApi<Block>(`/api/v1/blocks/${height}`),
    getTransactions: () => fetchApi<Transaction[]>('/api/v1/transactions'),
    getTransaction: (hash: string) => fetchApi<Transaction>(`/api/v1/transactions/${hash}`),

    // Account
    getAccount: (address: string) => fetchApi<Account>(`/api/v1/account/${address}`),
    getAccountHistory: (address: string, limit = 20, offset = 0) =>
        fetchApi<Transaction[]>(`/api/v1/account/${address}/history?limit=${limit}&offset=${offset}`),

    // Subnets
    getSubnets: () => fetchApi<{ subnets: Subnet[]; total: number }>('/api/v1/subnets'),
    getSubnet: (id: number) => fetchApi<{ subnet: Subnet; hyperparameters: object }>(`/api/v1/subnets/${id}`),
    getSubnetNeurons: (id: number) => fetchApi<{ neurons: Neuron[]; total: number }>(`/api/v1/subnets/${id}/neurons`),
    getSubnetWeights: (id: number) => fetchApi<object>(`/api/v1/subnets/${id}/weights`),

    // Validators
    getValidators: () => fetchApi<{ validators: Validator[]; total: number; total_stake: string }>('/api/v1/validators'),
    getValidator: (address: string) => fetchApi<{ validator: Validator; stake_history: object[] }>(`/api/v1/validators/${address}`),
};

export default api;
