import React from 'react';
export declare const C: {
    readonly bg: "#0f1115";
    readonly gold: "#d4b163";
    readonly goldDim: "rgba(212, 177, 99, 0.2)";
    readonly goldBorder: "rgba(212, 177, 99, 0.4)";
    readonly panelBg: "rgba(20, 22, 26, 0.6)";
    readonly panelBorder: "rgba(255, 255, 255, 0.08)";
    readonly panelBorderTop: "rgba(255, 255, 255, 0.2)";
    readonly textPrimary: "#ffffff";
    readonly textSecondary: "rgba(255, 255, 255, 0.7)";
    readonly textDim: "#6d717a";
    readonly star5: "#d4b163";
    readonly star4: "#843fa1";
    readonly chain: readonly ["#666", "#4fc3f7", "#66bb6a", "#9c6cdb", "#e8a640", "#ff7043", "#ef5350"];
};
/** 暗色游戏风格容器 — 1000px */
export declare function DarkContainer({ children, width }: {
    children: React.ReactNode;
    width?: number;
}): React.JSX.Element;
/** 用户信息头卡 — 匹配 Python 的 .user-card */
export declare function UserHeader({ name, uid, level, worldLevel, avatarUrl, decoText }: {
    name: string;
    uid: string;
    level?: number;
    worldLevel?: number;
    avatarUrl?: string;
    decoText?: string;
}): React.JSX.Element;
/** 区块容器 — 匹配 Python 的 .section-container */
export declare function Section({ title, children, extra }: {
    title: string;
    children: React.ReactNode;
    extra?: React.ReactNode;
}): React.JSX.Element;
/** 浅色页面容器 — 匹配 Python 的 bbs_coin / ann_card 浅色风格 */
export declare function LightContainer({ children, width }: {
    children: React.ReactNode;
    width?: number;
}): React.JSX.Element;
/** 浅色风格暗色头部 — 匹配 Python 的 ann/coin 卡片头部 */
export declare function LightHeader({ title, subtitle, width }: {
    title: string;
    subtitle?: string;
    width?: string;
}): React.JSX.Element;
/** 页脚 */
export declare function Footer(): React.JSX.Element;
