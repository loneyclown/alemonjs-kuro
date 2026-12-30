import type { AnnItem } from './../../model/types.js';
import { type AnnCategory } from './../../model/announcements.js';
import React from 'react';
interface AnnCardProps {
    data: {
        activities: AnnItem[];
        infos: AnnItem[];
        notices: AnnItem[];
        category?: AnnCategory;
    };
}
export default function AnnCard({ data }: AnnCardProps): React.JSX.Element;
export {};
