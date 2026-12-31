import { sendCard, sendText } from "../model/cardReply.js";
import PoolCard from "../img/views/PoolCard.js";
import { apiWikiHome } from "../model/api.js";
import { readPoolRounds } from "../model/pools.js";
import { renderComponentIsHtmlToBuffer } from "../model/renderCard.js";
import { createEvent } from "alemonjs";

// src/response/pool.ts
var pool_default = async (e) => {
	const event = createEvent({
		event: e,
		selects: [
			"private.message.create",
			"message.create",
			"interaction.create",
			"private.interaction.create"
		]
	});
	const resp = await apiWikiHome();
	if (!resp.success || !resp.data) {
		await sendText(event, `卡池信息获取失败: ${resp.msg || "未知错误"}`, "pool");
		return;
	}
	let rounds;
	try {
		rounds = readPoolRounds(resp.data.contentJson);
	} catch {
		await sendText(event, "卡池数据格式异常，请稍后重试。", "pool");
		return;
	}
	const img = await renderComponentIsHtmlToBuffer(PoolCard, { data: { rounds } });
	if (typeof img === "boolean") {
		await sendText(event, "卡池信息渲染失败", "pool");
		return;
	}
	await sendCard(event, img, "pool");
};

export { pool_default as default };