import { sendText } from "./cardReply.js";
import { createEvent } from "alemonjs";

// src/model/processing.ts
async function withProcessingFeedback(work, notify, delayMs = 2e3) {
	const timer = setTimeout(() => {
		Promise.resolve().then(notify).catch(() => {});
	}, delayMs);
	try {
		return await work();
	} finally {
		clearTimeout(timer);
	}
}
function processingLazy(loader, text = "正在处理，请稍候…") {
	return () => {
		return Promise.resolve(async (e) => {
			const event = createEvent({
				event: e,
				selects: [
					"private.message.create",
					"message.create",
					"interaction.create",
					"private.interaction.create"
				]
			});
			return await withProcessingFeedback(async () => (await loader()).default(e), async () => {
				await sendText(event, `${text}`, "processing");
			});
		});
	};
}

export { processingLazy, withProcessingFeedback };