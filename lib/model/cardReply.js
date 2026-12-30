import { Format, ResultCode, useMessage } from "alemonjs";

// src/model/cardReply.ts
const navigation = {
	help: [[
		"体力",
		"练度",
		"探索度"
	], [
		"公告",
		"卡池",
		"更多帮助"
	]],
	more: [[
		"深塔",
		"矩阵",
		"数据坞"
	], [
		"签到日历",
		"库洛币",
		"帮助"
	]],
	login: [["我的账号", "帮助"]],
	account: [[
		"我的账号",
		"体力",
		"帮助"
	]],
	profile: [[
		"体力",
		"练度",
		"帮助"
	]],
	credentials: [["我的账号", "更多帮助"]],
	refresh: [[
		"练度",
		"体力",
		"帮助"
	]],
	signed: [[
		"签到日历",
		"库洛币",
		"帮助"
	]],
	processing: [["帮助"]],
	stamina: [[
		"练度",
		"探索度",
		"星声"
	], [
		"签到日历",
		"库洛币",
		"帮助"
	]],
	charlist: [[
		"体力",
		"数据坞",
		"帮助"
	]],
	chardetail: [[
		"练度",
		"数据坞",
		"帮助"
	]],
	explore: [[
		"体力",
		"星声",
		"帮助"
	]],
	sign: [[
		"库洛币",
		"体力",
		"帮助"
	]],
	coin: [[
		"签到日历",
		"体力",
		"帮助"
	]],
	period: [[
		"探索度",
		"卡池",
		"帮助"
	]],
	tower: [[
		"超载区",
		"实验区",
		"稳定区"
	], [
		"矩阵",
		"练度",
		"帮助"
	]],
	matrix: [["奇点扩张", "稳态协议"], ["深塔", "帮助"]],
	calabash: [[
		"练度",
		"探索度",
		"帮助"
	]],
	announce: [[
		"公告",
		"活动",
		"资讯"
	], ["卡池", "帮助"]],
	pool: [[
		"星声",
		"公告",
		"帮助"
	]]
};
const commands = {
	我的账号: "查看",
	超载区: "深塔 超载区",
	实验区: "深塔 实验区",
	稳定区: "深塔 稳定区",
	活动: "公告 活动",
	资讯: "公告 资讯"
};
function withButtons(format, event, card, paging) {
	if (event.Platform !== "qq-bot") return format;
	const group = Format.createButtonGroup();
	const rows = navigation[card].map((row) => [...row]);
	if (event.name.startsWith("private.")) {
		if (card === "help") rows.push(["登录", "我的账号"]);
		else if (card === "credentials" || card === "profile") rows[0].unshift("登录");
	}
	const addButton = (label, command, primary) => {
		group.addButton(label, "#mc" + command, {
			type: "command",
			autoEnter: true,
			commandTarget: false,
			style: primary ? "blue" : "gray"
		});
	};
	if (card === "calabash" && paging && paging.pages > 1) {
		group.addRow();
		if (paging.page > 1) addButton("上一页", "数据坞 " + (paging.page - 1), true);
		if (paging.page < paging.pages) addButton("下一页", "数据坞 " + (paging.page + 1), true);
	}
	for (const [index, row] of rows.entries()) {
		group.addRow();
		for (const action of row) addButton(action, commands[action] ?? action, index === 0);
	}
	return format.addButtonGroup(group);
}
function createText(event, text, card) {
	const format = Format.create();
	format.addText(text);
	return withButtons(format, event, card);
}
function sendText(event, text, card) {
	const [message] = useMessage(event);
	return message.send({
		format: createText(event, text, card),
		replyId: event.MessageId
	});
}
function imageBody(image, caption) {
	const format = Format.create();
	format.addImage(image);
	if (caption) format.addText(caption);
	return format;
}
function createCard(event, image, card, options = {}) {
	return withButtons(imageBody(image, options.caption), event, card, options.paging);
}
const quotaUntil = /* @__PURE__ */ new Map();
async function sendCard(event, image, card, options = {}) {
	const [message] = useMessage(event);
	const send = (format) => message.send({
		format,
		replyId: event.MessageId
	});
	const bot = event.BotId;
	if (event.Platform !== "qq-bot" || !bot || (quotaUntil.get(bot) ?? 0) <= Date.now()) {
		const results = await send(createCard(event, image, card, options));
		const result = results?.length === 1 ? results[0] : void 0;
		const media = result?.media;
		if (event.Platform !== "qq-bot" || result?.code !== ResultCode.Fail || media?.stage !== "prepare") return results;
		const failure = media.failure;
		if (media.reason === "MEDIA_QUOTA_EXCEEDED" || failure?.data?.code === 40035007 || failure?.data?.err_code === 40035007) {
			if (bot) quotaUntil.set(bot, Date.now() + 6e4);
		} else if (media.reason !== "MESSAGE_COMBINATION_UNSUPPORTED" && media.reason !== "MEDIA_TOO_LARGE" && media.reason !== "MEDIA_USAGE_UNSUPPORTED") return results;
	}
	if (options.stillValid && !options.stillValid()) return [];
	const delivered = await send(imageBody(image, options.caption));
	if (delivered?.length === 1 && delivered[0].code === ResultCode.Ok) {
		const actions = Format.create();
		actions.addText(card === "calabash" && (options.paging?.pages ?? 0) > 1 ? "数据坞翻页与快捷操作" : "鸣潮快捷操作");
		await send(withButtons(actions, event, card, options.paging)).catch(() => {});
	}
	return delivered;
}

export { createCard, createText, sendCard, sendText };