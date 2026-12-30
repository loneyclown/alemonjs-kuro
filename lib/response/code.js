import { Format, createEvent, useMessage } from "alemonjs";

// src/response/code.ts
const CODE_URL = "https://wiki.kurobbs.com/mc/home/activity";
var code_default = async (e) => {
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
	const format = Format.create();
	const md = Format.createMarkdown();
	let codes = [];
	try {
		const codeMatches = (await (await fetch(CODE_URL, { headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15" } })).text()).match(/[A-Z0-9]{10,20}/g);
		if (codeMatches) codes = [...new Set(codeMatches)].map((code) => ({
			code,
			rewards: "游戏兑换码"
		}));
	} catch {}
	if (codes.length === 0) {
		md.addText("[鸣潮] 当前暂无可用兑换码\n请访问库街区查看最新活动");
		format.addMarkdown(md);
		message.send({ format });
		return;
	}
	let text = "[鸣潮] 可用兑换码:\n";
	for (const c of codes) text += `\n${c.code}`;
	text += "\n\n前往游戏内兑换或访问官网兑换";
	md.addText(text);
	format.addMarkdown(md);
	message.send({ format });
};

export { code_default as default };