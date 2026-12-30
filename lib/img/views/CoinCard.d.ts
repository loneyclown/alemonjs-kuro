import type { MineInfo } from './../../model/types.js';
import React from 'react';
interface CoinCardProps {
    data: {
        uid: string;
        mine: MineInfo;
    };
}
export default function CoinCard({ data }: CoinCardProps): React.JSX.Element;
export {};
