import { Format, type EventsEnum } from 'alemonjs';
export interface MarkdownCommand {
    label: string;
    command: string;
    display?: string;
    /** 有待填写的参数时只填入输入框，不自动发送 */
    autoEnter?: boolean;
}
export interface CommandMarkdown {
    title: string;
    sections: {
        title: string;
        commands: MarkdownCommand[];
    }[];
    navigation?: MarkdownCommand[];
    note?: string;
}
/** 使用框架原生 Markdown 按钮，指令前缀不参与宿主的二次改写。 */
export declare function createCommandMarkdown(content: CommandMarkdown): Format;
/** 返回 false 时由调用方继续发送图片；目前只启用已对接点击协议的 QQ 平台。 */
export declare function trySendCommandMarkdown(event: EventsEnum, content: CommandMarkdown): Promise<boolean>;
