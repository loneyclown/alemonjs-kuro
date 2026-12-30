import { sendText } from "../model/cardReply.js";
import { apiRefresh, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { createEvent } from "alemonjs";

// src/response/refresh.ts
var refresh_default = async (e) => {
	const event = createEvent({
		event: e,
		selects: [
			"private.message.create",
			"message.create",
			"interaction.create",
			"private.interaction.create"
		]
	});
	const userId = event.UserKey;
	const uid = await getActiveUid(userId);
	if (!uid) {
		await sendText(event, "请先绑定特征码: #mc绑定123456789", "credentials");
		return;
	}
	const ckResult = await getCookie(uid, userId);
	if (!ckResult) {
		await sendText(event, "未添加Token或Token已失效\n请私聊发送 #mc登录 重新登录", "credentials");
		return;
	}
	const { cookie } = ckResult;
	const refreshResp = await apiRefresh(uid, cookie, userId);
	const result = refreshResp.success ? "面板数据刷新成功" : `面板刷新失败: ${refreshResp.msg || "未知错误"}`;
	await sendText(event, result, "refresh");
};

export { refresh_default as default };