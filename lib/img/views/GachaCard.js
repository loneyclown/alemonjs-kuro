import { LUCK_TAGS } from "../../model/types.js";
import { C, DarkContainer, Footer, Section } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/GachaCard.tsx
const STAR_COLORS = {
	5: C.star5,
	4: C.star4,
	3: "#4a9ed6"
};
const LUCK_COLORS = [
	"#ef5350",
	"#ff8a80",
	"#9e9e9e",
	"#66bb6a",
	C.gold
];
function GachaCard({ data }) {
	return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement(DarkContainer, null, /* @__PURE__ */ React.createElement("div", { style: {
		background: `radial-gradient(circle at 100% 0%, ${C.goldDim} 0%, transparent 40%),
                         linear-gradient(180deg, rgba(30,34,42,0.9) 0%, rgba(15,17,21,0.95) 100%)`,
		borderRadius: "16px",
		padding: "25px 40px",
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		border: `1px solid ${C.panelBorder}`
	} }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "36px",
		fontWeight: 800,
		color: "#fff",
		textShadow: "0 4px 10px rgba(0,0,0,0.5)"
	} }, "抽卡记录"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textSecondary,
		marginTop: "6px"
	} }, "UID ", data.uid)), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		letterSpacing: "4px",
		color: "rgba(255,255,255,0.1)",
		fontWeight: "bold"
	} }, "GACHA LOG")), data.pools.map((pool, i) => /* @__PURE__ */ React.createElement(Section, {
		key: i,
		title: pool.poolName,
		extra: `${pool.total} 抽`
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		gap: "12px",
		marginBottom: "16px",
		flexWrap: "wrap"
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		padding: "4px 14px",
		borderRadius: "20px",
		background: `${LUCK_COLORS[pool.luckLevel] ?? LUCK_COLORS[2]}30`,
		color: LUCK_COLORS[pool.luckLevel] ?? LUCK_COLORS[2],
		fontWeight: "bold",
		border: `1px solid ${LUCK_COLORS[pool.luckLevel] ?? LUCK_COLORS[2]}50`
	} }, LUCK_TAGS[pool.luckLevel] ?? "平稳保底"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		color: C.textDim
	} }, "距上次5★: ", /* @__PURE__ */ React.createElement("span", { style: {
		color: C.gold,
		fontWeight: "bold"
	} }, pool.pity), " 抽"), pool.avg !== null && /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		color: C.textDim
	} }, "平均: ", /* @__PURE__ */ React.createElement("span", { style: {
		color: "#fff",
		fontWeight: "bold"
	} }, pool.avg), " 抽/5★"), pool.avgUp !== null && /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		color: C.textDim
	} }, "UP均: ", /* @__PURE__ */ React.createElement("span", { style: {
		color: "#fff",
		fontWeight: "bold"
	} }, pool.avgUp), " 抽")), pool.star5Items.length > 0 && /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "8px",
		marginBottom: "16px"
	} }, pool.star5Items.map((s, j) => /* @__PURE__ */ React.createElement("div", {
		key: j,
		style: {
			background: s.isUp ? C.goldDim : "rgba(0,0,0,0.3)",
			border: `1px solid ${s.isUp ? C.goldBorder : C.panelBorder}`,
			borderRadius: "8px",
			padding: "6px 12px",
			fontSize: "20px",
			display: "flex",
			alignItems: "center",
			gap: "6px"
		}
	}, /* @__PURE__ */ React.createElement("span", { style: {
		color: C.gold,
		fontWeight: "bold"
	} }, "★"), /* @__PURE__ */ React.createElement("span", { style: { color: "#fff" } }, s.name), s.isUp && /* @__PURE__ */ React.createElement("span", { style: {
		color: C.gold,
		fontSize: "18px",
		fontWeight: "bold"
	} }, "UP"), /* @__PURE__ */ React.createElement("span", { style: {
		color: s.count <= 70 ? "#4fc3f7" : "#ef5350",
		fontSize: "18px"
	} }, "(", s.count, ")")))), /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		gap: "20px",
		fontSize: "20px"
	} }, /* @__PURE__ */ React.createElement("span", { style: { color: STAR_COLORS[5] } }, "★5: ", pool.star5Items.length), /* @__PURE__ */ React.createElement("span", { style: { color: STAR_COLORS[4] } }, "★4: ", pool.star4Count), /* @__PURE__ */ React.createElement("span", { style: { color: STAR_COLORS[3] } }, "★3: ", pool.star3Count)))), data.pools.length === 0 && /* @__PURE__ */ React.createElement(Section, { title: "暂无数据" }, /* @__PURE__ */ React.createElement("div", { style: {
		textAlign: "center",
		padding: "40px",
		color: C.textDim,
		fontSize: "18px"
	} }, "暂无抽卡记录")), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { GachaCard as default };