import { kuroKeys } from "./keys.js";
import { getIoRedis } from "@alemonjs/db";

// src/model/db.ts
/** Redis 操作超时包装 */
function withTimeout(promise, ms = 5e3) {
	let timer;
	const timeout = new Promise((_, reject) => {
		timer = setTimeout(() => reject(/* @__PURE__ */ new Error("Redis 操作超时")), ms);
	});
	return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
/** 获取用户绑定的 UID 列表 */
async function getUidList(userId) {
	const redis = getIoRedis();
	if (!redis) return [];
	const raw = await withTimeout(redis.get(kuroKeys.uidByUser(userId)));
	if (!raw) return [];
	return raw.split("_").filter(Boolean);
}
/** 获取用户当前激活的 UID */
async function getActiveUid(userId) {
	const redis = getIoRedis();
	if (!redis) return null;
	const active = await withTimeout(redis.get(kuroKeys.activeUid(userId)));
	if (active) return active;
	return (await getUidList(userId))[0] ?? null;
}
/** 绑定 UID */
async function bindUid(userId, uid) {
	const redis = getIoRedis();
	if (!redis) return "数据库未连接，请确认 Redis 已启动";
	if (!/^\d{9}$/.test(uid)) return "特征码格式错误，请输入9位数字";
	const list = await getUidList(userId);
	if (list.includes(uid)) return `特征码 ${uid} 已绑定`;
	list.push(uid);
	await withTimeout(redis.set(kuroKeys.uidByUser(userId), list.join("_"), "EX", 7776e3));
	await withTimeout(redis.set(kuroKeys.activeUid(userId), uid, "EX", 7776e3));
	return `特征码 ${uid} 绑定成功`;
}
/** 切换激活 UID */
async function switchUid(userId, uid) {
	const redis = getIoRedis();
	if (!redis) return "数据库未连接，请确认 Redis 已启动";
	if (!(await getUidList(userId)).includes(uid)) return `未绑定特征码 ${uid}`;
	await withTimeout(redis.set(kuroKeys.activeUid(userId), uid, "EX", 7776e3));
	return `已切换到特征码 ${uid}`;
}
/** 解绑 UID */
async function unbindUid(userId, uid) {
	const redis = getIoRedis();
	if (!redis) return "数据库未连接，请确认 Redis 已启动";
	const list = await getUidList(userId);
	const newList = list.filter((u) => u !== uid);
	if (newList.length === list.length) return `未绑定特征码 ${uid}`;
	if (newList.length > 0) await withTimeout(redis.set(kuroKeys.uidByUser(userId), newList.join("_"), "EX", 7776e3));
	else await withTimeout(redis.del(kuroKeys.uidByUser(userId)));
	if (await withTimeout(redis.get(kuroKeys.activeUid(userId))) === uid) {
		if (newList.length > 0) await withTimeout(redis.set(kuroKeys.activeUid(userId), newList[0], "EX", 7776e3));
		else await withTimeout(redis.del(kuroKeys.activeUid(userId)));
	}
	await deleteToken(uid, userId);
	return `特征码 ${uid} 已解绑`;
}
/** 查看已绑定的 UID */
async function viewUids(userId) {
	const list = await getUidList(userId);
	if (list.length === 0) return "未绑定任何特征码";
	const active = await getActiveUid(userId);
	return `已绑定特征码:\n${list.map((uid) => uid === active ? `✅ ${uid} (当前)` : `  ${uid}`).join("\n")}`;
}
/** 添加 Token (cookie) */
async function addToken(userId, uid, cookie, did, bat = "") {
	const key = kuroKeys.userByUid(uid, userId);
	const redis = getIoRedis();
	if (!redis) throw new Error("数据库未连接，请确认 Redis 已启动");
	const user = {
		uid,
		cookie,
		did,
		bat,
		isLogin: true,
		createdAt: Date.now()
	};
	await withTimeout(redis.set(key, JSON.stringify(user), "EX", 7776e3));
}
/** 获取用户信息 */
async function getUserByUid(uid, userId) {
	const key = kuroKeys.userByUid(uid, userId);
	const redis = getIoRedis();
	if (!redis) return null;
	const raw = await withTimeout(redis.get(key));
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
/** 删除 Token */
async function deleteToken(uid, userId) {
	const key = kuroKeys.userByUid(uid, userId);
	const redis = getIoRedis();
	if (!redis) throw new Error("数据库未连接，请确认 Redis 已启动");
	return await withTimeout(redis.del(key)) > 0;
}

export { addToken, bindUid, deleteToken, getActiveUid, getUidList, getUserByUid, switchUid, unbindUid, viewUids };