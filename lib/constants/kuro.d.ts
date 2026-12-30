export declare const routeRules: {
    /** 帮助 */
    readonly help: RegExp;
    /** 登录 */
    readonly login: RegExp;
    /** 绑定特征码 */
    readonly bind: RegExp;
    /** 获取 Token 状态入口暂时停用，只保留添加和删除 */
    readonly token: RegExp;
    /** 每日/体力 */
    readonly stamina: RegExp;
    /** 角色面板 (带角色名) */
    readonly chardetail: RegExp;
    /** 探索度 */
    readonly explore: RegExp;
    /** 捕获指令名以区分执行签到和查询日历 */
    readonly sign: RegExp;
    /** 深塔 */
    readonly tower: RegExp;
    /** 全息战略 */
    readonly challenge: RegExp;
    /** 冥歌海墟 */
    readonly slash: RegExp;
    /** 终焉矩阵 */
    readonly matrix: RegExp;
    /** 角色练度总览，兼容旧卡片及无参数查询 */
    readonly charlist: RegExp;
    /** 库洛币 */
    readonly coin: RegExp;
    /** 公告 */
    readonly announce: RegExp;
    /** 兑换码 */
    readonly code: RegExp;
    /** 抽卡记录 */
    readonly gacha: RegExp;
    /** 声骸列表 */
    readonly echoList: RegExp;
    /** 数据坞 */
    readonly calabash: RegExp;
    /** 星声统计 */
    readonly period: RegExp;
    /** 日历 */
    readonly calendar: RegExp;
    /** 卡池 */
    readonly pool: RegExp;
    /** 刷新面板 */
    readonly refresh: RegExp;
    /** 角色培养 */
    readonly develop: RegExp;
    /** 激斗/牌局 */
    readonly poker: RegExp;
    /** 排行 */
    readonly rank: RegExp;
    /** Wiki/攻略 */
    readonly wiki: RegExp;
};
export declare const WAVES_GAME_ID = 3;
/** 国服 serverId */
export declare const SERVER_ID = "76402e5b20be2c39f095a152090afddc";
/** 国际服默认 serverId */
export declare const SERVER_ID_NET = "919752ae5ea09c1ced910dd668a63ffb";
/** 国际服 serverId 映射 */
export declare const NET_SERVER_ID_MAP: Record<number, string>;
export declare const KURO_BASE_URL = "https://api.kurobbs.com";
export declare const GEETEST_CAPTCHA_ID = "ec4aa4174277d822d73f2442a165a2cd";
/** Kuro API 路径 */
export declare const KURO_API: {
    /** 登录 (手机+验证码) */
    readonly LOGIN: "https://api.kurobbs.com/user/sdkLogin";
    /** 网页滑块验证后发送短信 */
    readonly SMS_CODE: "https://api.kurobbs.com/user/getSmsCodeForH5";
    /** 登录校验 */
    readonly LOGIN_LOG: "https://api.kurobbs.com/user/login/log";
    /** 获取角色列表 */
    readonly ROLE_LIST: "https://api.kurobbs.com/gamer/role/list";
    /** 刷新数据 (查询前必须调) */
    readonly REFRESH: "https://api.kurobbs.com/aki/roleBox/akiBox/refreshData";
    /** 请求 accessToken */
    readonly REQUEST_TOKEN: "https://api.kurobbs.com/aki/roleBox/requestToken";
    /** 每日/体力 (widget) */
    readonly GAME_DATA: "https://api.kurobbs.com/gamer/widget/game3/getData";
    /** 基本资料 */
    readonly BASE_DATA: "https://api.kurobbs.com/aki/roleBox/akiBox/baseData";
    /** 角色列表 */
    readonly ROLE_DATA: "https://api.kurobbs.com/aki/roleBox/akiBox/roleData";
    /** 角色详情 */
    readonly ROLE_DETAIL: "https://api.kurobbs.com/aki/roleBox/akiBox/getRoleDetail";
    /** 数据坞 */
    readonly CALABASH_DATA: "https://api.kurobbs.com/aki/roleBox/akiBox/calabashData";
    /** 探索度 */
    readonly EXPLORE_DATA: "https://api.kurobbs.com/aki/roleBox/akiBox/exploreIndex";
    /** 签到初始化 */
    readonly SIGN_INIT: "https://api.kurobbs.com/encourage/signIn/initSignInV2";
    /** 签到 */
    readonly SIGN_IN: "https://api.kurobbs.com/encourage/signIn/v2";
    /** 深塔索引 */
    readonly TOWER_INDEX: "https://api.kurobbs.com/aki/roleBox/akiBox/towerIndex";
    /** 深塔详情 */
    readonly TOWER_DETAIL: "https://api.kurobbs.com/aki/roleBox/akiBox/towerDataDetail";
    /** 全息战略 */
    readonly CHALLENGE_DATA: "https://api.kurobbs.com/aki/roleBox/akiBox/challengeDetails";
    /** 全息战略索引 */
    readonly CHALLENGE_INDEX: "https://api.kurobbs.com/aki/roleBox/akiBox/challengeIndex";
    /** 冥歌海墟索引 */
    readonly SLASH_INDEX: "https://api.kurobbs.com/aki/roleBox/akiBox/slashIndex";
    /** 冥歌海墟详情 */
    readonly SLASH_DETAIL: "https://api.kurobbs.com/aki/roleBox/akiBox/slashDetail";
    /** 终焉矩阵索引 */
    readonly MATRIX_INDEX: "https://api.kurobbs.com/aki/roleBox/akiBox/newTowerIndex";
    /** 终焉矩阵详情 */
    readonly MATRIX_DETAIL: "https://api.kurobbs.com/aki/roleBox/akiBox/newTowerDetail";
    /** 用户信息 */
    readonly MINE_V2: "https://api.kurobbs.com/user/mineV2";
    /** 公告列表 */
    readonly ANN_LIST: "https://api.kurobbs.com/forum/companyEvent/findEventList";
    /** 公告详情 */
    readonly ANN_DETAIL: "https://api.kurobbs.com/forum/getPostDetail";
    /** 角色养成 — 刷新计算器 */
    readonly CALC_REFRESH: "https://api.kurobbs.com/aki/calculator/refreshData";
    /** 角色养成 — 角色列表 */
    readonly CALC_ROLE_LIST: "https://api.kurobbs.com/aki/calculator/listRole";
    /** 角色养成 — 已拥有角色 */
    readonly CALC_OWNED_ROLE: "https://api.kurobbs.com/aki/calculator/ownedRole/roleInfo";
    /** 角色养成 — 培养状态 */
    readonly CALC_CULTIVATE: "https://api.kurobbs.com/aki/calculator/roleCultivateStatus";
    /** 角色养成 — 批量计算成本 */
    readonly CALC_BATCH_COST: "https://api.kurobbs.com/aki/calculator/batchRoleCost";
    /** 资源统计 — 周期列表 */
    readonly PERIOD_LIST: "https://api.kurobbs.com/aki/resource/period/list";
    /** 资源统计 — 月报 */
    readonly PERIOD_MONTH: "https://api.kurobbs.com/aki/resource/month";
    /** 资源统计 — 周报 */
    readonly PERIOD_WEEK: "https://api.kurobbs.com/aki/resource/week";
    /** 资源统计 — 版本报告 */
    readonly PERIOD_VERSION: "https://api.kurobbs.com/aki/resource/version";
    /** Wiki 主页 */
    readonly WIKI_HOME: "https://api.kurobbs.com/wiki/core/homepage/getPage";
    /** Wiki 目录树 */
    readonly WIKI_TREE: "https://api.kurobbs.com/wiki/core/catalogue/config/getTree";
    /** Wiki 条目详情 */
    readonly WIKI_ENTRY_DETAIL: "https://api.kurobbs.com/wiki/core/catalogue/item/getEntryDetail";
    /** 更多活动 (激斗/牌局) */
    readonly MORE_ACTIVITY: "https://api.kurobbs.com/aki/roleBox/akiBox/moreActivity";
};
/** 抽卡记录 API (游戏服务器) */
export declare const GACHA_API_CN = "https://gmserver-api.aki-game2.com/gacha/record/query";
export declare const GACHA_API_NET = "https://gmserver-api.aki-game2.net/gacha/record/query";
/** 请求头常量 */
export declare const KURO_VERSION = "3.0.0";
export declare const IOS_USER_AGENT = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) KuroGameBox/3.0.0";
export declare const ANDROID_USER_AGENT = "Mozilla/5.0 (Linux; Android 16; 25098PN5AC Build/BP2A.250605.031.A3; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.7499.34 Mobile Safari/537.36 Kuro/3.0.0 KuroGameBox/3.0.0";
/** 鸣潮声骸元素色彩 */
export declare const WAVES_ECHO_COLORS: Record<string, string>;
