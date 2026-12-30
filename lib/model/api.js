import { ANDROID_USER_AGENT, GACHA_API_CN, GACHA_API_NET, IOS_USER_AGENT, KURO_API, KURO_VERSION, NET_SERVER_ID_MAP, SERVER_ID, SERVER_ID_NET, WAVES_GAME_ID } from "../constants/kuro.js";
import { kuroKeys } from "./keys.js";
import { getIoRedis } from "@alemonjs/db";

// src/model/api.ts
function randomSource() {
	return Math.random() > .5 ? "ios" : "android";
}
/** 缓存的公网 IP (匹配 Python 的 get_public_ip) */
let _publicIp = "";
/** 获取公网 IP, 带缓存 */
async function ensurePublicIp() {
	if (_publicIp) return _publicIp;
	try {
		const ip = (await (await fetch("https://event.kurobbs.com/event/ip", { signal: AbortSignal.timeout(4e3) })).text()).trim();
		if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(ip)) {
			_publicIp = ip;
			return _publicIp;
		}
	} catch {}
	try {
		const data = await (await fetch("https://api.ipify.org/?format=json", { signal: AbortSignal.timeout(4e3) })).json();
		if (data.ip) {
			_publicIp = data.ip;
			return _publicIp;
		}
	} catch {}
	_publicIp = "127.127.127.127";
	return _publicIp;
}
function getBaseHeaders() {
	const source = randomSource();
	const ua = source === "ios" ? IOS_USER_AGENT : ANDROID_USER_AGENT;
	return {
		source,
		"Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
		"User-Agent": ua,
		devCode: `${_publicIp || "127.127.127.127"}, ${ua}`
	};
}
function getServerId(roleId, serverId) {
	if (serverId) return serverId;
	const id = parseInt(roleId);
	if (id >= 2e8) {
		const prefix = Math.floor(id / 1e8);
		return NET_SERVER_ID_MAP[prefix] ?? "919752ae5ea09c1ced910dd668a63ffb";
	}
	return SERVER_ID;
}
function formBody(data) {
	return Object.entries(data).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
}
async function kuroPost(url, headers, data) {
	try {
		const body = formBody(data);
		const json = await (await fetch(url, {
			method: "POST",
			headers,
			body,
			signal: AbortSignal.timeout(1e4)
		})).json();
		if (typeof json.data === "string") try {
			json.data = JSON.parse(json.data);
		} catch {}
		return {
			...json,
			success: json.code === 0 || json.code === 200 || (json.code === void 0 || json.code === null) && json.success === true
		};
	} catch (err) {
		return {
			code: -999,
			msg: String(err),
			data: null,
			success: false
		};
	}
}
/** 获取用户已存储的 did / bat */
async function getUserHeaders(token, uid, userId, needToken = false) {
	const headers = {
		did: "",
		"b-at": ""
	};
	if (needToken) headers["token"] = token;
	const redis = getIoRedis();
	if (!redis) return headers;
	const userJson = await redis.get(kuroKeys.userByUid(uid, userId));
	if (userJson) try {
		const user = JSON.parse(userJson);
		if (user.cookie !== token) return headers;
		headers["did"] = user.did ?? "";
		headers["b-at"] = user.bat ?? "";
	} catch {}
	return headers;
}
/** 手机验证码登录 */
function apiLogin(mobile, code, did) {
	const headers = getBaseHeaders();
	headers["devCode"] = did;
	return kuroPost(KURO_API.LOGIN, headers, {
		mobile,
		code,
		devCode: did
	});
}
/** 滑块验证由用户在网页登录页完成，服务端转发验证结果 */
function apiSendSms(mobile, geeTestData, did) {
	const headers = getBaseHeaders();
	headers.source = "h5";
	headers.devCode = did;
	return kuroPost(KURO_API.SMS_CODE, headers, {
		mobile,
		geeTestData
	});
}
/** 登录校验 */
async function apiLoginLog(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	headers["token"] = token;
	headers["devCode"] = uh["did"] || "";
	headers["version"] = KURO_VERSION;
	return kuroPost(KURO_API.LOGIN_LOG, headers, {});
}
/** 获取角色列表 */
function apiRoleList(token, did, gameId = 3) {
	const headers = getBaseHeaders();
	headers["token"] = token;
	headers["devCode"] = did;
	return kuroPost(KURO_API.ROLE_LIST, headers, { gameId });
}
/** 刷新数据 (查询前必须调) */
async function apiRefresh(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.REFRESH, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 请求 accessToken (刷新 bat) */
function apiRequestToken(uid, token, did) {
	const headers = getBaseHeaders();
	headers["token"] = token;
	headers["did"] = did;
	headers["b-at"] = "";
	return kuroPost(KURO_API.REQUEST_TOKEN, headers, {
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 每日体力 (widget) */
async function apiDailyInfo(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.GAME_DATA, headers, {
		type: "2",
		sizeType: "1",
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 基础信息 */
async function apiBaseInfo(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.BASE_DATA, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 角色列表 */
async function apiRoleData(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.ROLE_DATA, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 探索度 */
async function apiExploreData(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.EXPLORE_DATA, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid,
		countryCode: "1"
	});
}
/** 签到初始化 */
async function apiSignInit(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	headers["devcode"] = "";
	return kuroPost(KURO_API.SIGN_INIT, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 执行签到 */
async function apiSignIn(uid, token, owner, reqMonth, communityId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, owner, true);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.SIGN_IN, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid,
		userId: communityId,
		reqMonth
	});
}
/** 深塔 */
async function apiTowerDetail(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.TOWER_DETAIL, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 全息战略 */
async function apiChallengeDetail(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.CHALLENGE_DATA, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 冥歌海墟 */
async function apiSlashDetail(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.SLASH_DETAIL, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 终焉矩阵 */
async function apiMatrixDetail(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.MATRIX_DETAIL, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 角色详情 (含装备/声骸) */
async function apiRoleDetail(uid, token, userId, roleId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.ROLE_DETAIL, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid,
		id: roleId
	});
}
/** 数据坞 (声骸) */
async function apiCalabashData(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.CALABASH_DATA, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 库洛币 / 用户信息 */
function apiMineV2(token) {
	const headers = getBaseHeaders();
	headers["token"] = token;
	return kuroPost(KURO_API.MINE_V2, headers, {});
}
/** Wiki 主页 (日历/卡池数据) */
function apiWikiHome() {
	const headers = getBaseHeaders();
	headers.source = "h5";
	headers.version = KURO_VERSION;
	headers.wiki_type = "9";
	return kuroPost(KURO_API.WIKI_HOME, headers, {});
}
/** 公告列表 */
function apiAnnList(eventType = "1", pageSize = 10) {
	const headers = getBaseHeaders();
	return kuroPost(KURO_API.ANN_LIST, headers, {
		gameId: 3,
		eventType,
		pageSize
	});
}
/** 公告详情 */
function apiAnnDetail(postId) {
	const headers = getBaseHeaders();
	return kuroPost(KURO_API.ANN_DETAIL, headers, {
		postId,
		isOnlyPublisher: 1,
		showOrderType: 2
	});
}
/** 抽卡记录查询 (游戏服务器 API) */
async function apiGachaLog(uid, cardPoolType, recordId = "0") {
	const url = parseInt(uid) >= 2e8 ? GACHA_API_NET : GACHA_API_CN;
	const serverId = getServerId(uid);
	try {
		const json = await (await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				playerId: uid,
				cardPoolType,
				serverId,
				languageCode: "zh-Hans",
				recordId
			})
		})).json();
		return {
			success: json.code === 0,
			data: json.data ?? [],
			msg: json.message
		};
	} catch (err) {
		return {
			success: false,
			data: [],
			msg: String(err)
		};
	}
}
/** 资源统计 — 获取周期列表 */
async function apiPeriodList(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	try {
		const json = await (await fetch(`${KURO_API.PERIOD_LIST}?gameId=${3}&serverId=${getServerId(uid)}&roleId=${uid}`, {
			method: "GET",
			headers
		})).json();
		return {
			...json,
			success: json.code === 0 || json.code === 200
		};
	} catch (err) {
		return {
			code: -999,
			msg: String(err),
			data: null,
			success: false
		};
	}
}
/** 资源统计 — 获取详情 (month/week/version) */
async function apiPeriodDetail(uid, token, userId, type, period) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	return kuroPost({
		month: KURO_API.PERIOD_MONTH,
		week: KURO_API.PERIOD_WEEK,
		version: KURO_API.PERIOD_VERSION
	}[type], headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid,
		period
	});
}
/** 刷新计算器数据 */
async function apiCalcRefresh(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.CALC_REFRESH, headers, {
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 获取在线角色列表 (所有已上线角色) */
function apiOnlineRoleList(token) {
	const headers = getBaseHeaders();
	headers["token"] = token;
	return kuroPost(KURO_API.CALC_ROLE_LIST, headers, {});
}
/** 获取已拥有角色信息 */
async function apiOwnedRoleInfo(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.CALC_OWNED_ROLE, headers, {
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** 批量计算角色培养成本 */
async function apiBatchRoleCost(uid, token, userId, content) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId, true);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.CALC_BATCH_COST, headers, {
		serverId: getServerId(uid),
		roleId: uid,
		content: JSON.stringify(content)
	});
}
/** 更多活动 (激斗/牌局) */
async function apiMoreActivity(uid, token, userId) {
	const headers = getBaseHeaders();
	const uh = await getUserHeaders(token, uid, userId);
	Object.assign(headers, uh);
	return kuroPost(KURO_API.MORE_ACTIVITY, headers, {
		gameId: 3,
		serverId: getServerId(uid),
		roleId: uid
	});
}
/** Wiki 目录树 */
function apiWikiTree(catalogueId) {
	const headers = getBaseHeaders();
	return kuroPost(KURO_API.WIKI_TREE, headers, {
		gameId: 3,
		catalogueId
	});
}
/** Wiki 条目详情 */
function apiWikiEntryDetail(entryId) {
	const headers = getBaseHeaders();
	return kuroPost(KURO_API.WIKI_ENTRY_DETAIL, headers, { entryId });
}
/** 获取用户自己的 cookie. 如果无效返回 null */
async function getSelfCookie(uid, userId) {
	const redis = getIoRedis();
	if (!redis) return null;
	const userJson = await redis.get(kuroKeys.userByUid(uid, userId));
	if (!userJson) return null;
	try {
		const user = JSON.parse(userJson);
		if (!user.cookie) return null;
		await ensurePublicIp();
		if (!user.bat && user.did) {
			const tokenResp = await apiRequestToken(uid, user.cookie, user.did);
			if (tokenResp.success && tokenResp.data?.accessToken) {
				user.bat = tokenResp.data.accessToken;
				await redis.set(kuroKeys.userByUid(uid, userId), JSON.stringify(user), "EX", 7776e3, "XX");
			}
		}
		const logResp = await apiLoginLog(uid, user.cookie, userId);
		if (!logResp.success) {
			if (logResp.code === 220) return null;
			if (logResp.code === 999 || logResp.msg?.includes("维护")) return user.cookie;
		}
		const refreshResp = await apiRefresh(uid, user.cookie, userId);
		if (!refreshResp.success) {
			if (refreshResp.code === 999 || refreshResp.msg?.includes("维护")) return user.cookie;
			if ((refreshResp.code === 10903 || refreshResp.code === 10900) && user.did) {
				const tokenResp = await apiRequestToken(uid, user.cookie, user.did);
				if (tokenResp.success && tokenResp.data?.accessToken) {
					user.bat = tokenResp.data.accessToken;
					await redis.set(kuroKeys.userByUid(uid, userId), JSON.stringify(user), "EX", 7776e3, "XX");
					await apiRefresh(uid, user.cookie, userId);
					return user.cookie;
				}
			}
			if (refreshResp.code !== 220) return user.cookie;
			return null;
		}
		return user.cookie;
	} catch {
		return null;
	}
}
/** 获取 cookie (自身优先, 无则返回 null) */
async function getCookie(uid, userId) {
	const ck = await getSelfCookie(uid, userId);
	if (ck) return {
		isSelf: true,
		cookie: ck
	};
	return null;
}

export { apiAnnDetail, apiAnnList, apiBaseInfo, apiBatchRoleCost, apiCalabashData, apiCalcRefresh, apiChallengeDetail, apiDailyInfo, apiExploreData, apiGachaLog, apiLogin, apiLoginLog, apiMatrixDetail, apiMineV2, apiMoreActivity, apiOnlineRoleList, apiOwnedRoleInfo, apiPeriodDetail, apiPeriodList, apiRefresh, apiRequestToken, apiRoleData, apiRoleDetail, apiRoleList, apiSendSms, apiSignIn, apiSignInit, apiSlashDetail, apiTowerDetail, apiWikiEntryDetail, apiWikiHome, apiWikiTree, getCookie, getSelfCookie };