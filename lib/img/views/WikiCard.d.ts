import type { RoleDetailResp } from './../../model/types.js';
import React from 'react';
interface WikiCardProps {
    data: {
        uid: string;
        detail: RoleDetailResp;
        queryType: string;
    };
}
export default function WikiCard({ data }: WikiCardProps): React.JSX.Element;
export {};
