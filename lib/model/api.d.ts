import type { AccountBaseInfo, AnnDetailResp, AnnListResp, BatchRoleCostResp, CalabashResp, DailyData, ExploreResp, GachaLogItem, KuroApiResp, KuroRole, MatrixResp, MineV2Resp, MoreActivityResp, OnlineRole, OwnedRoleInfoResp, PeriodDetailResp, PeriodListResp, RoleDetailResp, RoleListResp, SignInitResp, TowerResp, WikiHomeResp } from './types';
/** 手机验证码登录 */
export declare function apiLogin(mobile: string, code: string, did: string): Promise<KuroApiResp<{
    token: string;
}>>;
/** 滑块验证由用户在网页登录页完成，服务端转发验证结果 */
export declare function apiSendSms(mobile: string, geeTestData: string, did: string): Promise<KuroApiResp<unknown>>;
/** 登录校验 */
export declare function apiLoginLog(uid: string, token: string, userId: string): Promise<KuroApiResp<unknown>>;
/** 获取角色列表 */
export declare function apiRoleList(token: string, did: string, gameId?: number): Promise<KuroApiResp<KuroRole[]>>;
/** 刷新数据 (查询前必须调) */
export declare function apiRefresh(uid: string, token: string, userId: string): Promise<KuroApiResp<unknown>>;
/** 请求 accessToken (刷新 bat) */
export declare function apiRequestToken(uid: string, token: string, did: string): Promise<KuroApiResp<{
    accessToken: string;
}>>;
/** 每日体力 (widget) */
export declare function apiDailyInfo(uid: string, token: string, userId: string): Promise<KuroApiResp<DailyData>>;
/** 基础信息 */
export declare function apiBaseInfo(uid: string, token: string, userId: string): Promise<KuroApiResp<AccountBaseInfo>>;
/** 角色列表 */
export declare function apiRoleData(uid: string, token: string, userId: string): Promise<KuroApiResp<RoleListResp>>;
/** 探索度 */
export declare function apiExploreData(uid: string, token: string, userId: string): Promise<KuroApiResp<ExploreResp>>;
/** 签到初始化 */
export declare function apiSignInit(uid: string, token: string, userId: string): Promise<KuroApiResp<SignInitResp>>;
/** 执行签到 */
export declare function apiSignIn(uid: string, token: string, owner: string, reqMonth: string, communityId: string): Promise<KuroApiResp<unknown>>;
/** 深塔 */
export declare function apiTowerDetail(uid: string, token: string, userId: string): Promise<KuroApiResp<TowerResp>>;
/** 全息战略 */
export declare function apiChallengeDetail(uid: string, token: string, userId: string): Promise<KuroApiResp<TowerResp>>;
/** 冥歌海墟 */
export declare function apiSlashDetail(uid: string, token: string, userId: string): Promise<KuroApiResp<TowerResp>>;
/** 终焉矩阵 */
export declare function apiMatrixDetail(uid: string, token: string, userId: string): Promise<KuroApiResp<MatrixResp>>;
/** 角色详情 (含装备/声骸) */
export declare function apiRoleDetail(uid: string, token: string, userId: string, roleId: number): Promise<KuroApiResp<RoleDetailResp>>;
/** 数据坞 (声骸) */
export declare function apiCalabashData(uid: string, token: string, userId: string): Promise<KuroApiResp<CalabashResp>>;
/** 库洛币 / 用户信息 */
export declare function apiMineV2(token: string): Promise<KuroApiResp<MineV2Resp>>;
/** Wiki 主页 (日历/卡池数据) */
export declare function apiWikiHome(): Promise<KuroApiResp<WikiHomeResp>>;
/** 公告列表 */
export declare function apiAnnList(eventType?: string, pageSize?: number): Promise<KuroApiResp<AnnListResp>>;
/** 公告详情 */
export declare function apiAnnDetail(postId: string): Promise<KuroApiResp<AnnDetailResp>>;
/** 抽卡记录查询 (游戏服务器 API) */
export declare function apiGachaLog(uid: string, cardPoolType: string, recordId?: string): Promise<{
    success: boolean;
    data: GachaLogItem[];
    msg: string;
}>;
/** 资源统计 — 获取周期列表 */
export declare function apiPeriodList(uid: string, token: string, userId: string): Promise<{
    success: boolean;
    code: number;
    msg: string;
    data: PeriodListResp | null;
}>;
/** 资源统计 — 获取详情 (month/week/version) */
export declare function apiPeriodDetail(uid: string, token: string, userId: string, type: 'month' | 'week' | 'version', period: number): Promise<KuroApiResp<PeriodDetailResp>>;
/** 刷新计算器数据 */
export declare function apiCalcRefresh(uid: string, token: string, userId: string): Promise<KuroApiResp<unknown>>;
/** 获取在线角色列表 (所有已上线角色) */
export declare function apiOnlineRoleList(token: string): Promise<KuroApiResp<OnlineRole[]>>;
/** 获取已拥有角色信息 */
export declare function apiOwnedRoleInfo(uid: string, token: string, userId: string): Promise<KuroApiResp<OwnedRoleInfoResp>>;
/** 批量计算角色培养成本 */
export declare function apiBatchRoleCost(uid: string, token: string, userId: string, content: unknown[]): Promise<KuroApiResp<BatchRoleCostResp>>;
/** 更多活动 (激斗/牌局) */
export declare function apiMoreActivity(uid: string, token: string, userId: string): Promise<KuroApiResp<MoreActivityResp>>;
/** Wiki 目录树 */
export declare function apiWikiTree(catalogueId: string): Promise<KuroApiResp<unknown>>;
/** Wiki 条目详情 */
export declare function apiWikiEntryDetail(entryId: string): Promise<KuroApiResp<unknown>>;
/** 获取用户自己的 cookie. 如果无效返回 null */
export declare function getSelfCookie(uid: string, userId: string): Promise<string | null>;
/** 获取 cookie (自身优先, 无则返回 null) */
export declare function getCookie(uid: string, userId: string): Promise<{
    isSelf: boolean;
    cookie: string;
} | null>;
