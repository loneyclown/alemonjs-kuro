export declare class LoginError extends Error {
}
/** 网页和私聊短信登录使用同一条保存链路 */
export declare function loginWithCode(userId: string, mobile: string, code: string, did?: string, isCurrent?: () => boolean): Promise<{
    uid: string;
    serverName: string;
}>;
