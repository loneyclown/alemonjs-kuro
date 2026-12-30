import { C, DarkContainer, Footer, Section } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/DevelopCard.tsx
const QUALITY_COLORS = {
	5: C.star5,
	4: C.star4,
	3: "#4a9ed6",
	2: "#66bb6a",
	1: "#9e9e9e"
};
function DevelopCard({ data }) {
	return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement(DarkContainer, null, /* @__PURE__ */ React.createElement("div", { style: {
		background: `radial-gradient(circle at 100% 0%, ${C.goldDim} 0%, transparent 40%),
                         linear-gradient(180deg, rgba(30,34,42,0.9) 0%, rgba(15,17,21,0.95) 100%)`,
		borderRadius: "16px",
		padding: "25px 40px",
		border: `1px solid ${C.panelBorder}`
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "36px",
		fontWeight: 800,
		color: "#fff",
		textShadow: "0 4px 10px rgba(0,0,0,0.5)"
	} }, "角色培养计算"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textSecondary,
		marginTop: "6px"
	} }, "UID ", data.uid, " · 共 ", data.roles.length, " 个角色")), /* @__PURE__ */ React.createElement(Section, { title: "计算角色" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "8px"
	} }, data.roles.map((r, i) => /* @__PURE__ */ React.createElement("div", {
		key: i,
		style: {
			background: "rgba(0,0,0,0.3)",
			borderRadius: "8px",
			padding: "6px 14px",
			fontSize: "20px",
			color: "#fff",
			border: `1px solid ${C.panelBorder}`
		}
	}, r.roleName)))), /* @__PURE__ */ React.createElement(Section, {
		title: "总计所需材料",
		extra: `${data.costs.length} 种`
	}, data.costs.length > 0 ? /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "10px"
	} }, data.costs.map((cost, i) => {
		const qColor = QUALITY_COLORS[cost.quality] ?? "#9e9e9e";
		return /* @__PURE__ */ React.createElement("div", {
			key: i,
			style: {
				background: "rgba(0,0,0,0.3)",
				border: `1px solid ${qColor}40`,
				borderRadius: "10px",
				padding: "12px",
				width: "150px",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: "6px",
				boxSizing: "border-box"
			}
		}, cost.iconUrl && /* @__PURE__ */ React.createElement("img", {
			src: cost.iconUrl,
			style: {
				width: "52px",
				height: "52px",
				display: "block",
				objectFit: "contain"
			}
		}), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			textAlign: "center",
			color: qColor,
			lineHeight: 1.3
		} }, cost.name), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "20px",
			fontWeight: "bold",
			color: "#fff"
		} }, "×", cost.num.toLocaleString()));
	})) : /* @__PURE__ */ React.createElement("div", { style: {
		textAlign: "center",
		padding: "40px",
		color: C.textDim,
		fontSize: "18px"
	} }, "所有角色已满级")), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { DevelopCard as default };