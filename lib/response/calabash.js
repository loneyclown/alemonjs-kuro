import { sendCard, sendText } from "../model/cardReply.js";
import CalabashCard, { calabashPage } from "../img/views/CalabashCard.js";
import { apiCalabashData, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { renderComponentIsHtmlToBuffer } from "../model/renderCard.js";
import { createEvent } from "alemonjs";

// src/response/calabash.ts
var calabash_default = async (e) => {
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
		await sendText(event, "请先绑定特征码: /mc绑定123456789", "credentials");
		return;
	}
	const ckResult = await getCookie(uid, userId);
	if (!ckResult) {
		await sendText(event, "未添加Token或Token已失效\n请私聊发送 /mc登录 重新登录", "credentials");
		return;
	}
	const { cookie } = ckResult;
	const resp = await apiCalabashData(uid, cookie, userId);
	if (!resp.success || !resp.data) {
		await sendText(event, `数据坞查询失败: ${resp.msg || "未知错误"}`, "calabash");
		return;
	}
	const data = {
		uid,
		calabash: resp.data,
		page: Number(event.MessageText.trim().match(/\s+(\d+)$/)?.[1] ?? 1)
	};
	const img = await renderComponentIsHtmlToBuffer(CalabashCard, { data });
	if (typeof img === "boolean") {
		await sendText(event, "数据坞卡片渲染失败", "calabash");
		return;
	}
	const { page, pages } = calabashPage(data);
	await sendCard(event, img, "calabash", { paging: {
		page,
		pages
	} });
};

export { calabash_default as default };