import { sendCard } from "../model/cardReply.js";
import ExploreCard from "../img/views/ExploreCard.js";
import { apiBaseInfo, apiExploreData, apiMineV2, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { Format, createEvent, useMessage } from "alemonjs";
import { renderComponentIsHtmlToBuffer } from "jsxp";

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
	const [message] = useMessage(event);
	const userId = event.UserKey;
	const format = Format.create();
	const md = Format.createMarkdown();
	const uid = await getActiveUid(userId);
	if (!uid) {
		md.addText("[鸣潮] 请先绑定特征码: #mc绑定123456789");
		format.addMarkdown(md);
		message.send({ format });
		return;
	}
	const ckResult = await getCookie(uid, userId);
	if (!ckResult) {
		md.addText("[鸣潮] 未添加Token或Token已失效\n请私聊发送 #mc登录 重新登录");
		format.addMarkdown(md);
		message.send({ format });
		return;
	}
	const { cookie } = ckResult;
	const [exploreResp, baseResp, mineResp] = await Promise.all([
		apiExploreData(uid, cookie, userId),
		apiBaseInfo(uid, cookie, userId),
		apiMineV2(cookie)
	]);
	if (!exploreResp.success || !exploreResp.data) {
		md.addText(`[鸣潮] 探索度查询失败: ${exploreResp.msg || "未知错误"}`);
		format.addMarkdown(md);
		message.send({ format });
		return;
	}
	if (!baseResp.success || !baseResp.data) {
		md.addText(`[鸣潮] 基础信息查询失败: ${baseResp.msg || "未知错误"}`);
		format.addMarkdown(md);
		message.send({ format });
		return;
	}
	const img = await renderComponentIsHtmlToBuffer(ExploreCard, { data: {
		uid,
		base: baseResp.data,
		explore: exploreResp.data,
		headUrl: mineResp.data?.mine?.headUrl
	} });
	if (typeof img === "boolean") {
		md.addText("[鸣潮] 探索度卡片渲染失败");
		format.addMarkdown(md);
		message.send({ format });
		return;
	}
	await sendCard(event, img, "explore");
};

export { explore_default as default };