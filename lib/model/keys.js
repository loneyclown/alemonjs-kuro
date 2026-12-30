// src/model/keys.ts
/**
* 存储在 Redis 里的 Key 相关
*/
const prefix = "data:alemonjs-kuro";
const kuroKeys = {
	base: (data) => `${prefix}${data ?? ""}`,
	/** 凭据按聊天用户和游戏 UID 隔离，不读取旧的共享凭据 */
	userByUid: (uid, userId) => {
		if (!userId) throw new Error("缺少凭据所属用户");
		return `${prefix}:user:${encodeURIComponent(userId)}:uid:${encodeURIComponent(uid)}`;
	},
	/** 用户绑定的 uid 列表 */
	uidByUser: (userId) => `${prefix}:uid:user:${userId}`,
	/** 当前激活 uid */
	activeUid: (userId) => `${prefix}:active_uid:user:${userId}`,
	/** 查询缓存 */
	queryCache: (uid, api) => `${prefix}:cache:${uid}:${api}`,
	/** 扫码登录锁 */
	qrLoginLock: (userId) => `${prefix}:qrlogin:lock:${userId}`
};

export { kuroKeys };