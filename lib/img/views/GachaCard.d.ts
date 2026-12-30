import type { GachaPoolStatEx } from './../../model/types.js';
import React from 'react';
interface GachaCardProps {
    data: {
        uid: string;
        pools: GachaPoolStatEx[];
    };
}
export default function GachaCard({ data }: GachaCardProps): React.JSX.Element;
export {};
