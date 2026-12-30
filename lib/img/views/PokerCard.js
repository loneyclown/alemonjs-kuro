import { C, DarkContainer, Footer, Section, UserHeader } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/PokerCard.tsx
function ProgressBar({ label, current, max, color }) {
	const pct = max > 0 ? Math.min(100, current / max * 100) : 0;
	return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: "10px" } }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: "8px"
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		fontWeight: "bold",
		color: "#fff"
	} }, label), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "22px",
		color: C.textSecondary
	} }, /* @__PURE__ */ React.createElement("span", { style: {
		color,
		fontWeight: "bold",
		fontSize: "20px"
	} }, current), " / ", max)), /* @__PURE__ */ React.createElement("div", { style: {
		background: "rgba(255,255,255,0.08)",
		borderRadius: "6px",
		height: "10px",
		overflow: "hidden"
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		background: color,
		height: "100%",
		width: `${pct}%`,
		borderRadius: "6px",
		boxShadow: `0 0 10px ${color}`
	} })));
}
function PokerCard({ data }) {
	const { battle, base } = data;
	return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement(DarkContainer, null, base ? /* @__PURE__ */ React.createElement(UserHeader, {
		name: base.name,
		uid: data.uid,
		level: base.level,
		avatarUrl: data.headUrl,
		decoText: "PHANTOM POKER"
	}) : /* @__PURE__ */ React.createElement("div", { style: {
		background: `radial-gradient(circle at 100% 0%, ${C.goldDim} 0%, transparent 40%),
                           linear-gradient(180deg, rgba(30,34,42,0.9) 0%, rgba(15,17,21,0.95) 100%)`,
		borderRadius: "16px",
		padding: "25px 40px",
		border: `1px solid ${C.panelBorder}`
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "36px",
		fontWeight: 800,
		color: "#fff"
	} }, "激斗 · 牌局"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textSecondary,
		marginTop: "6px"
	} }, "UID ", data.uid)), /* @__PURE__ */ React.createElement(Section, { title: "等级信息" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		alignItems: "baseline",
		gap: "12px",
		marginBottom: "16px"
	} }, /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "36px",
		fontWeight: 800,
		color: C.gold
	} }, battle.level), /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "20px",
		color: C.textSecondary
	} }, battle.levelName)), /* @__PURE__ */ React.createElement(ProgressBar, {
		label: "经验",
		current: battle.exp,
		max: battle.expLimit,
		color: C.gold
	})), /* @__PURE__ */ React.createElement(Section, { title: "收集进度" }, /* @__PURE__ */ React.createElement(ProgressBar, {
		label: "卡片收集",
		current: battle.cardNum,
		max: battle.maxCardNum,
		color: "#4fc3f7"
	}), /* @__PURE__ */ React.createElement(ProgressBar, {
		label: "徽章收集",
		current: battle.badgeNum,
		max: battle.maxBadgeNum,
		color: "#ffb74d"
	})), battle.badgeList.length > 0 && /* @__PURE__ */ React.createElement(Section, { title: "徽章一览" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "10px"
	} }, battle.badgeList.map((badge, i) => /* @__PURE__ */ React.createElement("div", {
		key: i,
		style: {
			width: "110px",
			padding: "10px",
			borderRadius: "10px",
			background: badge.unlock ? C.goldDim : "rgba(0,0,0,0.3)",
			border: `1px solid ${badge.unlock ? C.goldBorder : C.panelBorder}`,
			textAlign: "center",
			opacity: badge.unlock ? 1 : .4,
			boxSizing: "border-box"
		}
	}, badge.iconUrl && /* @__PURE__ */ React.createElement("img", {
		src: badge.iconUrl,
		style: {
			width: "52px",
			height: "52px",
			display: "block",
			margin: "0 auto",
			objectFit: "contain",
			filter: badge.unlock ? "none" : "grayscale(1)"
		}
	}), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		marginTop: "6px",
		lineHeight: 1.3,
		color: badge.unlock ? "#fff" : C.textDim
	} }, badge.name))))), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { PokerCard as default };