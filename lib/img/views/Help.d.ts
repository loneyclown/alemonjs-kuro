import React from 'react';
import type { routeRules } from './../../constants/kuro.js';
interface HelpCommand {
    rule: keyof typeof routeRules;
    name: string;
    command: string;
    icon: string;
    private?: boolean;
    sprite?: string;
    /** 点击指令时先填入输入框，留给用户补齐参数 */
    input?: string;
}
interface HelpCategory {
    title: string;
    items: HelpCommand[];
}
export declare const HELP_DATA: HelpCategory[];
export declare const MORE_HELP_DATA: HelpCategory[];
export declare const MORE_HELP_NOTES: string[];
export default function WuwaHelp({ more }: {
    more?: boolean;
}): React.JSX.Element;
export {};
