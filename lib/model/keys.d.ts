export declare const kuroKeys: {
    base: (data?: string) => string;
    /** 凭据按聊天用户和游戏 UID 隔离，不读取旧的共享凭据 */
    userByUid: (uid: string | number, userId: string) => string;
    /** 用户绑定的 uid 列表 */
    uidByUser: (userId: string | number) => string;
    /** 当前激活 uid */
    activeUid: (userId: string | number) => string;
    /** 查询缓存 */
    queryCache: (uid: string | number, api: string) => string;
    /** 扫码登录锁 */
    qrLoginLock: (userId: string | number) => string;
};
