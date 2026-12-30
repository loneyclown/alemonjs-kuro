import { Format, ResultCode, getConfigValue, logger, useMessage } from "alemonjs";

// src/model/markdown.ts
/** 使用框架原生 Markdown 按钮，指令前缀不参与宿主的二次改写。 */
function createCommandMarkdown(content) {
	const markdown = Format.createMarkdown();
	markdown.addTitle(content.title).addNewline();
	for (const section of content.sections) {
		markdown.addSubtitle(section.title).addNewline();
		for (const command of section.commands) {
			markdown.addText(`${command.label}：`);
			markdown.addButton(command.display ?? command.command, {
				type: "command",
				data: command.command,
				autoEnter: command.autoEnter ?? true,
				commandTarget: false
			});
			markdown.addNewline();
		}
		markdown.addNewline();
	}
	if (content.navigation?.length) {
		markdown.addDivider();
		for (const command of content.navigation) {
			markdown.addButton(command.label, {
				type: "command",
				data: command.command,
				autoEnter: command.autoEnter ?? true,
				commandTarget: false
			});
			markdown.addNewline();
		}
	}
	if (content.note) markdown.addNewline().addText(content.note);
	return Format.create().addMarkdown(markdown);
}
/** 返回 false 时由调用方继续发送图片；目前只启用已对接点击协议的 QQ 平台。 */
async function trySendCommandMarkdown(event, content) {
	const config = getConfigValue();
	if (config["alemonjs-kuro"]?.markdown?.enabled !== true || event.Platform !== "qq-bot") return false;
	const [message] = useMessage(event);
	if (config["qq-bot"]?.markdownToText === true) {
		const format = Format.create().addText("[鸣潮] Markdown帮助已开启，请先将 qq-bot.markdownToText 改为 false 后重试。");
		await message.send({ format });
		return true;
	}
	try {
		if ((await message.send({ format: createCommandMarkdown(content) })).some((result) => result.code === ResultCode.Ok)) return true;
	} catch {}
	logger.warn("[鸣潮] Markdown帮助发送失败，回退图片；请检查QQ自定义Markdown权限。");
	return false;
}

export { createCommandMarkdown, trySendCommandMarkdown };