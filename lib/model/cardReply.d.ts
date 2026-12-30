import { Format, type MediaResource, type EventsEnum } from 'alemonjs';
declare const navigation: {
    readonly help: readonly [readonly ["体力", "练度", "探索度"], readonly ["公告", "卡池", "更多帮助"]];
    readonly more: readonly [readonly ["深塔", "矩阵", "数据坞"], readonly ["签到日历", "库洛币", "帮助"]];
    readonly login: readonly [readonly ["我的账号", "帮助"]];
    readonly account: readonly [readonly ["我的账号", "体力", "帮助"]];
    readonly profile: readonly [readonly ["体力", "练度", "帮助"]];
    readonly credentials: readonly [readonly ["我的账号", "更多帮助"]];
    readonly refresh: readonly [readonly ["练度", "体力", "帮助"]];
    readonly signed: readonly [readonly ["签到日历", "库洛币", "帮助"]];
    readonly stamina: readonly [readonly ["练度", "探索度", "星声"], readonly ["签到日历", "库洛币", "帮助"]];
    readonly charlist: readonly [readonly ["体力", "数据坞", "帮助"]];
    readonly chardetail: readonly [readonly ["练度", "数据坞", "帮助"]];
    readonly explore: readonly [readonly ["体力", "星声", "帮助"]];
    readonly sign: readonly [readonly ["库洛币", "体力", "帮助"]];
    readonly coin: readonly [readonly ["签到日历", "体力", "帮助"]];
    readonly period: readonly [readonly ["探索度", "卡池", "帮助"]];
    readonly tower: readonly [readonly ["超载区", "实验区", "稳定区"], readonly ["矩阵", "练度", "帮助"]];
    readonly matrix: readonly [readonly ["奇点扩张", "稳态协议"], readonly ["深塔", "帮助"]];
    readonly calabash: readonly [readonly ["练度", "探索度", "帮助"]];
    readonly announce: readonly [readonly ["公告", "活动", "资讯"], readonly ["卡池", "帮助"]];
    readonly pool: readonly [readonly ["星声", "公告", "帮助"]];
};
type Card = keyof typeof navigation;
type ReplyEvent = Pick<EventsEnum, 'Platform' | 'name'>;
type Pagination = {
    page: number;
    pages: number;
};
export declare function createText(event: ReplyEvent, text: string, card: Card): Format;
export declare function sendText(event: EventsEnum, text: string, card: Card): Promise<import("alemonjs").MediaSendResult[]>;
type CardOptions = {
    caption?: string;
    paging?: Pagination;
    stillValid?: () => boolean;
};
export declare function createCard(event: ReplyEvent, image: Buffer | MediaResource, card: Card, options?: CardOptions): Format;
export declare function sendCard(event: EventsEnum, image: Buffer, card: Card, options?: CardOptions): Promise<import("alemonjs").MediaSendResult[]>;
export {};
