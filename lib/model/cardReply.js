import { Format, Media, ResultCode, useMessage } from "alemonjs";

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
		group.addButton(label, "/mc" + command, {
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
async function sendCard(event, image, card, options = {}) {
	const [message] = useMessage(event);
	const replyId = event.MessageId;
	if (event.Platform !== "qq-bot") return message.send({
		format: createCard(event, image, card, options),
		replyId
	});
	const send = (format) => message.send({
		format,
		replyId,
		strategy: "strict"
	});
	const failure = (results) => {
		const result = results?.length === 1 ? results[0] : void 0;
		const media = result?.media;
		if (result?.code !== ResultCode.Fail || !media) return;
		if (media.stage === "prepare") {
			const raw = media.failure;
			return raw?.data?.code === 40035007 || raw?.data?.err_code === 40035007 ? "MEDIA_QUOTA_EXCEEDED" : media.reason;
		}
		if ("rejectedBeforeDelivery" in media && media.rejectedBeforeDelivery === true) return media.reason;
	};
	let results = await send(createCard(event, image, card, options));
	let reason = failure(results);
	if (reason === "MESSAGE_COMBINATION_UNSUPPORTED") {
		if (options.stillValid && !options.stillValid()) return [];
		const md = Format.createMarkdown();
		md.addImage(Media.image({ data: image.toString("base64") }));
		if (options.caption) md.addNewline().addText(options.caption);
		const format = Format.create();
		format.addMarkdown(md);
		results = await send(withButtons(format, event, card, options.paging));
		reason = failure(results);
	}
	if (reason !== "MEDIA_QUOTA_EXCEEDED" && reason !== "MESSAGE_COMBINATION_UNSUPPORTED" && reason !== "MEDIA_TOO_LARGE" && reason !== "MEDIA_USAGE_UNSUPPORTED") return results;
	if (options.stillValid && !options.stillValid()) return [];
	const paging = options.paging;
	const lines = [options.caption];
	if (card === "calabash" && paging && paging.pages > 1) {
		if (paging.page > 1) lines.push("上一页 /mc数据坞 " + (paging.page - 1));
		if (paging.page < paging.pages) lines.push("下一页 /mc数据坞 " + (paging.page + 1));
	}
	return send(imageBody(image, lines.filter(Boolean).join("\n")));
}

export { createCard, createText, sendCard, sendText };