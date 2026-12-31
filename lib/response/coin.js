import { sendCard, sendText } from "../model/cardReply.js";
import CoinCard from "../img/views/CoinCard.js";
import { apiMineV2, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { renderComponentIsHtmlToBuffer } from "../model/renderCard.js";
import { createEvent } from "alemonjs";

// src/response/coin.ts
var coin_default = async (e) => {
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
	const resp = await apiMineV2(cookie);
	if (!resp.success || !resp.data?.mine) {
		await sendText(event, `库洛币查询失败: ${resp.success ? "未返回库街区账号资料" : resp.msg || "未知错误"}`, "coin");
		return;
	}
	const img = await renderComponentIsHtmlToBuffer(CoinCard, { data: {
		uid,
		mine: resp.data.mine
	} });
	if (typeof img === "boolean") {
		await sendText(event, "库洛币卡片渲染失败", "coin");
		return;
	}
	await sendCard(event, img, "coin");
};

export { coin_default as default };