import { WAVES_ECHO_COLORS } from "../../constants/kuro.js";
import { C, DarkContainer, Footer, Section } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/RankCard.tsx
function RankCard({ data }) {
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
	} }, "练度排行"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textSecondary,
		marginTop: "6px"
	} }, data.playerName, " · UID ", data.uid)), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		letterSpacing: "4px",
		color: "rgba(255,255,255,0.1)",
		fontWeight: "bold"
	} }, "RANK")), /* @__PURE__ */ React.createElement(Section, { title: "排行" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "10px"
	} }, data.entries.map((entry, i) => {
		const attrColor = WAVES_ECHO_COLORS[entry.attributeName] ?? C.gold;
		const chainColor = C.chain[entry.chainUnlockNum] ?? C.chain[0];
		return /* @__PURE__ */ React.createElement("div", {
			key: i,
			style: {
				background: "rgba(0,0,0,0.3)",
				borderRadius: "10px",
				padding: "14px 20px",
				display: "flex",
				alignItems: "center",
				gap: "16px",
				borderLeft: i < 3 ? `3px solid ${C.gold}` : `3px solid ${C.panelBorder}`
			}
		}, /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "24px",
			fontWeight: "bold",
			color: i < 3 ? C.gold : C.textDim,
			width: "36px",
			textAlign: "center"
		} }, i + 1), entry.roleIconUrl && /* @__PURE__ */ React.createElement("img", {
			src: entry.roleIconUrl,
			style: {
				width: "52px",
				height: "52px",
				display: "block",
				borderRadius: "50%",
				border: `2px solid ${attrColor}`,
				objectFit: "cover"
			}
		}), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: {
			display: "flex",
			alignItems: "center",
			gap: "8px"
		} }, /* @__PURE__ */ React.createElement("span", { style: {
			fontSize: "18px",
			fontWeight: "bold",
			color: "#fff"
		} }, entry.roleName), /* @__PURE__ */ React.createElement("span", { style: {
			fontSize: "18px",
			padding: "2px 8px",
			borderRadius: "4px",
			background: `${chainColor}25`,
			color: chainColor,
			fontWeight: "bold"
		} }, entry.chainUnlockNum, "链"), /* @__PURE__ */ React.createElement("span", { style: {
			fontSize: "18px",
			color: C.textDim
		} }, "Lv.", entry.level)), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			color: C.textDim,
			marginTop: "4px"
		} }, /* @__PURE__ */ React.createElement("span", { style: { color: attrColor } }, "◆ ", entry.attributeName), entry.weaponName !== "-" && /* @__PURE__ */ React.createElement("span", { style: { marginLeft: "12px" } }, entry.weaponName, " Lv.", entry.weaponLevel, entry.resonLevel > 0 && ` 精${entry.resonLevel}`))), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "right" } }, /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "24px",
			fontWeight: "bold",
			color: C.gold
		} }, entry.score.toFixed(0)), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			color: C.textDim
		} }, "练度分")));
	})), data.entries.length === 0 && /* @__PURE__ */ React.createElement("div", { style: {
		textAlign: "center",
		padding: "40px",
		color: C.textDim,
		fontSize: "18px"
	} }, "暂无排行数据")), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { RankCard as default };