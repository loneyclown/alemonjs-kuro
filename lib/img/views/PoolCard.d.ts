import type { PoolRound } from './../../model/pools.js';
import React from 'react';
export default function PoolCard({ data }: {
    data: {
        rounds: PoolRound[];
    };
}): React.JSX.Element;
