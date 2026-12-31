import { sendCard, sendText } from "../model/cardReply.js";
import PeriodCard from "../img/views/PeriodCard.js";
import { routeRules } from "../constants/kuro.js";
import { apiPeriodDetail, apiPeriodList, getCookie } from "../model/api.js";
import { getActiveUid } from "../model/db.js";
import { selectMonth } from "../model/period.js";
import { renderComponentIsHtmlToBuffer } from "../model/renderCard.js";
import { createEvent } from "alemonjs";

// src/response/period.ts
var period_default = async (e) => {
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
	const listResp = await apiPeriodList(uid, cookie, userId);
	if (!listResp.success || !listResp.data) {
		await sendText(event, `资源统计周期获取失败: ${listResp.msg || "未知错误"}`, "period");
		return;
	}
	const months = listResp.data.months ?? [];
	const query = routeRules.period.exec(event.MessageText)?.[2]?.trim() ?? "";
	const selected = selectMonth(months, query);
	if (!selected) {
		const latest = selectMonth(months);
		const available = months.filter((month) => month && Number.isSafeInteger(month.index)).map((month) => `${month.title}（${month.index}）`).join("、");
		await sendText(event, available && latest ? `未找到对应月报，可用月份：${available}\n例如：/mc星声 ${latest.index}` : "暂无可用的资源统计数据", "period");
		return;
	}
	const detailResp = await apiPeriodDetail(uid, cookie, userId, "month", selected.index);
	if (!detailResp.success || !detailResp.data) {
		await sendText(event, `资源统计详情获取失败: ${detailResp.msg || "未知错误"}`, "period");
		return;
	}
	const img = await renderComponentIsHtmlToBuffer(PeriodCard, { data: {
		uid,
		periodType: "month",
		periodTitle: selected.title || `月报 #${selected.index}`,
		periodIndex: selected.index,
		availableMonths: months,
		detail: detailResp.data
	} });
	if (typeof img === "boolean") {
		await sendText(event, "资源统计卡片渲染失败", "period");
		return;
	}
	await sendCard(event, img, "period");
};

export { period_default as default };