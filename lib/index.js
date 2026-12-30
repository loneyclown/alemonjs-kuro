import router_default from "./response/router.js";
import { closeLoginServer } from "./model/login-server.js";
import { wavesExpose } from "./model/expose.js";

// src/index.ts
var src_default = defineChildren({
	register() {
		return {
			responseRouter: router_default,
			expose: wavesExpose
		};
	},
	onCreated() {
		logger.info("鸣潮助手 Server Done");
	},
	unMounted: closeLoginServer
});

export { src_default as default };