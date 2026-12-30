import type { MatrixResp } from './../../model/types.js';
import React from 'react';
export default function MatrixCard({ data }: {
    data: {
        uid: string;
        matrix: MatrixResp;
        modeId?: number;
    };
}): React.JSX.Element;
