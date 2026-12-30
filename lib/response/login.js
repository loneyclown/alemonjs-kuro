import { sendCard, sendText } from "../model/cardReply.js";
import LoginHelpCard, { generateQrDataUrl } from "../img/views/LoginHelpCard.js";
import { LoginError, loginWithCode } from "../model/login.js";
import { createLoginSession, isLoginSessionActive, revokeLoginSessions } from "../model/login-server.js";
import { createEvent } from "alemonjs";
import { renderComponentIsHtmlToBuffer } from "jsxp";

// src/response/login.ts
var login_default = async (e) => {
	const event = createEvent({
		event: e,
		selects: [
			"private.message.create",
			"message.create",
			"interaction.create",
			"private.interaction.create"
		]
	});
	if (!event.name.startsWith("private.")) {
		await sendText(event, "请私聊机器人发送 #mc登录，获取专属登录链接", "credentials");
		return;
	}
	const userId = event.UserKey;
	const text = event.MessageText.replace(/^[!！/#＃](?:库洛|kuro|mc|鸣潮)(?:登录|登陆|登入|login|dl)\s*/, "").trim();
	if (!text) {
		let loginUrl;
		try {
			loginUrl = await createLoginSession(userId, (notice) => sendText(event, notice, "account"));
		} catch (error) {
			await sendText(event, `${error instanceof LoginError ? error.message : "登录页创建失败，请检查登录服务配置后重试"}`, "credentials");
			return;
		}
		const caption = `打开专属登录页，完成滑块和短信验证。\n${loginUrl}\n链接自生成起 3 分钟有效，请勿转发。`;
		const image = await generateQrDataUrl(loginUrl).then((qrDataUrl) => renderComponentIsHtmlToBuffer(LoginHelpCard, { data: {
			qrDataUrl,
			loginUrl
		} })).catch(() => false);
		if (!isLoginSessionActive(userId, loginUrl)) return;
		if (Buffer.isBuffer(image) && image.length) {
			const results = await sendCard(event, image, "login", {
				caption,
				stillValid: () => isLoginSessionActive(userId, loginUrl)
			});
			const result = results?.length === 1 ? results[0] : void 0;
			const media = result?.media;
			const rejected = media && "rejectedBeforeDelivery" in media && media.rejectedBeforeDelivery === true;
			if (media?.stage !== "prepare" && !rejected && result?.message !== "媒体上传失败") return;
		}
		if (isLoginSessionActive(userId, loginUrl)) await sendText(event, caption, "login");
		return;
	}
	try {
		const parts = text.split(/[\s,，]+/);
		if (parts.length !== 2) {
			await sendText(event, "请发送 #mc登录 获取登录页，或使用 #mc登录 手机号 验证码", "credentials");
			return;
		}
		revokeLoginSessions(userId);
		const result = await loginWithCode(userId, parts[0], parts[1]);
		await sendText(event, `登录成功！\n特征码：${result.uid}\n服务器：${result.serverName}\n发送 #mc体力 开始查询`, "account");
	} catch (error) {
		await sendText(event, `${error instanceof LoginError ? error.message : "登录失败，请检查 Redis 和登录服务配置后重试"}`, "credentials");
	}
};

export { login_default as default };