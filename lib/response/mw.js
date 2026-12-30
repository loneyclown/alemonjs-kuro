// src/response/mw.ts
var mw_default = (e) => {
	console.log("[鸣潮]", e.name);
	return true;
};

export { mw_default as default };