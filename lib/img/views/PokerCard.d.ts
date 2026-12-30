import type { AccountBaseInfo, PhantomBattle } from './../../model/types.js';
import React from 'react';
interface PokerCardProps {
    data: {
        uid: string;
        battle: PhantomBattle;
        base: AccountBaseInfo | null;
        headUrl?: string;
    };
}
export default function PokerCard({ data }: PokerCardProps): React.JSX.Element;
export {};
