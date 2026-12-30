import type { AccountBaseInfo, RoleDetailResp } from './../../model/types.js';
import React from 'react';
interface CharDetailCardProps {
    data: {
        uid: string;
        detail: RoleDetailResp;
        base?: AccountBaseInfo;
        headUrl?: string;
    };
}
export default function CharDetailCard({ data }: CharDetailCardProps): React.JSX.Element;
export {};
