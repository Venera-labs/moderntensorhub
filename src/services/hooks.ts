//! React hooks for API data fetching
//! Provides easy-to-use hooks with loading states and error handling

import { useState, useEffect, useCallback } from 'react';
import { api } from './api';
import type { Subnet, Neuron, Validator, Block, Transaction } from './api';

// ============ Generic Hook ============

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

function useApi<T>(fetcher: () => Promise<T>, deps: unknown[] = []): UseApiState<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetch = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetcher();
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    }, deps);

    useEffect(() => {
        fetch();
    }, [fetch]);

    return { data, loading, error, refetch: fetch };
}

// ============ Specific Hooks ============

/**
 * Fetch all subnets
 */
export function useSubnets() {
    const { data, loading, error, refetch } = useApi(
        () => api.getSubnets(),
        []
    );
    return {
        subnets: data?.subnets ?? [],
        total: data?.total ?? 0,
        loading,
        error,
        refetch
    };
}

/**
 * Fetch single subnet by ID
 */
export function useSubnet(id: number) {
    const { data, loading, error, refetch } = useApi(
        () => api.getSubnet(id),
        [id]
    );
    return {
        subnet: data?.subnet ?? null,
        hyperparameters: data?.hyperparameters ?? null,
        loading,
        error,
        refetch
    };
}

/**
 * Fetch neurons for a subnet
 */
export function useSubnetNeurons(subnetId: number) {
    const { data, loading, error, refetch } = useApi(
        () => api.getSubnetNeurons(subnetId),
        [subnetId]
    );
    return {
        neurons: data?.neurons ?? [],
        total: data?.total ?? 0,
        loading,
        error,
        refetch
    };
}

/**
 * Fetch all validators
 */
export function useValidators() {
    const { data, loading, error, refetch } = useApi(
        () => api.getValidators(),
        []
    );
    return {
        validators: data?.validators ?? [],
        total: data?.total ?? 0,
        totalStake: data?.total_stake ?? '0',
        loading,
        error,
        refetch
    };
}

/**
 * Fetch single validator
 */
export function useValidator(address: string) {
    const { data, loading, error, refetch } = useApi(
        () => api.getValidator(address),
        [address]
    );
    return {
        validator: data?.validator ?? null,
        stakeHistory: data?.stake_history ?? [],
        loading,
        error,
        refetch
    };
}

/**
 * Fetch account info
 */
export function useAccount(address: string) {
    const { data, loading, error, refetch } = useApi(
        () => api.getAccount(address),
        [address]
    );
    return {
        account: data,
        loading,
        error,
        refetch
    };
}

/**
 * Fetch account transaction history
 */
export function useAccountHistory(address: string, limit = 20) {
    const { data, loading, error, refetch } = useApi(
        () => api.getAccountHistory(address, limit),
        [address, limit]
    );
    return {
        transactions: data ?? [],
        loading,
        error,
        refetch
    };
}

/**
 * Fetch latest block
 */
export function useLatestBlock() {
    const { data, loading, error, refetch } = useApi(
        () => api.getBlocks(),
        []
    );
    return {
        block: data?.latest_block ?? null,
        loading,
        error,
        refetch
    };
}

/**
 * Health check
 */
export function useHealth() {
    const { data, loading, error, refetch } = useApi(
        () => api.health(),
        []
    );
    return {
        health: data,
        loading,
        error,
        refetch
    };
}

export { useApi };
