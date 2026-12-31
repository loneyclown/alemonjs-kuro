import { sendCard, sendText } from "../model/cardReply.js";
import StaminaCard from "../img/views/StaminaCard.js";
import { apiBaseInfo, apiDailyInfo, apiMineV2, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { renderComponentIsHtmlToBuffer } from "../model/renderCard.js";
import { createEvent } from "alemonjs";

// src/response/stamina.ts
var stamina_default = async (e) => {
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
	const [dailyResp, baseResp, mineResp] = await Promise.all([
		apiDailyInfo(uid, cookie, userId),
		apiBaseInfo(uid, cookie, userId),
		apiMineV2(cookie)
	]);
	if (!dailyResp.success || !dailyResp.data) {
		await sendText(event, `体力查询失败: ${dailyResp.msg || "未知错误"}`, "stamina");
		return;
	}
	if (!baseResp.success || !baseResp.data) {
		await sendText(event, `基础信息查询失败: ${baseResp.msg || "未知错误"}`, "stamina");
		return;
	}
	const img = await renderComponentIsHtmlToBuffer(StaminaCard, { data: {
		uid,
		daily: dailyResp.data,
		base: baseResp.data,
		headUrl: mineResp.data?.mine?.headUrl
	} });
	if (typeof img === "boolean") {
		await sendText(event, "体力卡片渲染失败", "stamina");
		return;
	}
	await sendCard(event, img, "stamina");
};

export { stamina_default as default };