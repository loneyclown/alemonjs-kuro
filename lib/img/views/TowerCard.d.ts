import type { AccountBaseInfo, TowerResp } from './../../model/types.js';
import React from 'react';
interface TowerCardProps {
    data: {
        uid: string;
        base: AccountBaseInfo;
        tower: TowerResp;
        headUrl?: string;
        zone?: string;
    };
}
export default function TowerCard({ data }: TowerCardProps): React.JSX.Element;
export {};
