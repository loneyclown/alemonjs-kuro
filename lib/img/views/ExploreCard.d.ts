import type { AccountBaseInfo, ExploreResp } from './../../model/types.js';
import React from 'react';
interface ExploreCardProps {
    data: {
        uid: string;
        base: AccountBaseInfo;
        explore: ExploreResp;
        headUrl?: string;
    };
}
export default function ExploreCard({ data }: ExploreCardProps): React.JSX.Element;
export {};
