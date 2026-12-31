import { sendCard, sendText } from "../model/cardReply.js";
import ExploreCard from "../img/views/ExploreCard.js";
import { apiBaseInfo, apiExploreData, apiMineV2, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { renderComponentIsHtmlToBuffer } from "../model/renderCard.js";
import { createEvent } from "alemonjs";

// src/response/explore.ts
var explore_default = async (e) => {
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
	const [exploreResp, baseResp, mineResp] = await Promise.all([
		apiExploreData(uid, cookie, userId),
		apiBaseInfo(uid, cookie, userId),
		apiMineV2(cookie)
	]);
	if (!exploreResp.success || !exploreResp.data) {
		await sendText(event, `探索度查询失败: ${exploreResp.msg || "未知错误"}`, "explore");
		return;
	}
	if (!baseResp.success || !baseResp.data) {
		await sendText(event, `基础信息查询失败: ${baseResp.msg || "未知错误"}`, "explore");
		return;
	}
	const img = await renderComponentIsHtmlToBuffer(ExploreCard, { data: {
		uid,
		base: baseResp.data,
		explore: exploreResp.data,
		headUrl: mineResp.data?.mine?.headUrl
	} });
	if (typeof img === "boolean") {
		await sendText(event, "探索度卡片渲染失败", "explore");
		return;
	}
	await sendCard(event, img, "explore");
};

export { explore_default as default };