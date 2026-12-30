/** 用户数据结构 (存储在 Redis) */
export interface kuroUser {
    uid: string;
    cookie: string;
    did: string;
    bat: string;
    isLogin: boolean;
    createdAt: number;
}
/** 获取用户绑定的 UID 列表 */
export declare function getUidList(userId: string): Promise<string[]>;
/** 获取用户当前激活的 UID */
export declare function getActiveUid(userId: string): Promise<string | null>;
/** 绑定 UID */
export declare function bindUid(userId: string, uid: string): Promise<string>;
/** 切换激活 UID */
export declare function switchUid(userId: string, uid: string): Promise<string>;
/** 解绑 UID */
export declare function unbindUid(userId: string, uid: string): Promise<string>;
/** 查看已绑定的 UID */
export declare function viewUids(userId: string): Promise<string>;
/** 添加 Token (cookie) */
export declare function addToken(userId: string, uid: string, cookie: string, did: string, bat?: string): Promise<void>;
/** 获取用户信息 */
export declare function getUserByUid(uid: string, userId: string): Promise<kuroUser | null>;
/** 删除 Token */
export declare function deleteToken(uid: string, userId: string): Promise<boolean>;
