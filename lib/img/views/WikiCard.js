import { WAVES_ECHO_COLORS } from "../../constants/kuro.js";
import { C, DarkContainer, Footer, Section } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/WikiCard.tsx
function WikiCard({ data }) {
	const { detail, queryType } = data;
	const { role, level, chainList, weaponData, skillList } = detail;
	const attrColor = WAVES_ECHO_COLORS[role.attributeName ?? ""] ?? C.gold;
	const unlockedChains = chainList?.filter((c) => c.unlocked).length ?? 0;
	return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement(DarkContainer, null, /* @__PURE__ */ React.createElement("div", { style: {
		background: `radial-gradient(circle at 0% 50%, ${attrColor}25 0%, transparent 50%),
                         radial-gradient(circle at 100% 0%, ${C.goldDim} 0%, transparent 40%),
                         linear-gradient(180deg, rgba(30,34,42,0.9) 0%, rgba(15,17,21,0.95) 100%)`,
		borderRadius: "16px",
		padding: "25px 40px",
		display: "flex",
		alignItems: "center",
		gap: "24px",
		border: `1px solid ${C.panelBorder}`,
		position: "relative"
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		position: "absolute",
		top: "20px",
		right: "30px",
		fontSize: "20px",
		letterSpacing: "4px",
		color: "rgba(255,255,255,0.1)",
		fontWeight: "bold"
	} }, "WIKI"), role.roleIconUrl && /* @__PURE__ */ React.createElement("img", {
		src: role.roleIconUrl,
		style: {
			width: "100px",
			height: "100px",
			display: "block",
			borderRadius: "50%",
			border: `3px solid ${attrColor}`,
			objectFit: "cover",
			flexShrink: 0
		}
	}), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		alignItems: "baseline",
		gap: "12px",
		marginBottom: "8px"
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "42px",
		fontWeight: 800,
		color: "#fff",
		textShadow: "0 4px 10px rgba(0,0,0,0.5)"
	} }, role.roleName), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "22px",
		color: C.textDim
	} }, queryType)), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "22px",
		color: C.textSecondary,
		marginBottom: "6px"
	} }, "Lv.", level, " · ", /* @__PURE__ */ React.createElement("span", { style: { color: C.star5 } }, "★".repeat(role.starLevel)), " · 共鸣链 ", unlockedChains, "/", chainList?.length ?? 0), /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		gap: "16px",
		alignItems: "center"
	} }, /* @__PURE__ */ React.createElement("span", { style: {
		color: attrColor,
		fontSize: "20px"
	} }, "◆ ", role.attributeName), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "22px",
		color: C.gold,
		background: "rgba(0,0,0,0.4)",
		padding: "4px 12px",
		borderRadius: "6px",
		border: `1px solid ${C.goldDim}`,
		fontWeight: "bold"
	} }, "UID ", data.uid)))), (queryType === "技能" || queryType === "概览") && skillList && skillList.length > 0 && /* @__PURE__ */ React.createElement(Section, { title: "技能" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "2px"
	} }, skillList.map((entry, i) => {
		const sk = entry.skill;
		return /* @__PURE__ */ React.createElement("div", {
			key: i,
			style: {
				display: "flex",
				alignItems: "center",
				gap: "12px",
				padding: "10px 0",
				borderBottom: i < skillList.length - 1 ? `1px solid ${C.panelBorder}` : "none"
			}
		}, sk?.iconUrl && /* @__PURE__ */ React.createElement("img", {
			src: sk.iconUrl,
			style: {
				width: "40px",
				height: "40px",
				display: "block",
				borderRadius: "8px"
			}
		}), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "22px",
			fontWeight: "bold",
			color: "#fff"
		} }, sk?.name), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			color: C.textDim
		} }, sk?.type)), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			fontWeight: "bold",
			color: entry.level >= 10 ? C.gold : "#fff"
		} }, "Lv.", entry.level));
	}))), (queryType === "共鸣链" || queryType === "概览") && chainList && chainList.length > 0 && /* @__PURE__ */ React.createElement(Section, { title: "共鸣链" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "2px"
	} }, chainList.map((chain, i) => /* @__PURE__ */ React.createElement("div", {
		key: i,
		style: {
			display: "flex",
			alignItems: "center",
			gap: "12px",
			padding: "10px 0",
			borderBottom: i < chainList.length - 1 ? `1px solid ${C.panelBorder}` : "none",
			opacity: chain.unlocked ? 1 : .4
		}
	}, chain.iconUrl && /* @__PURE__ */ React.createElement("img", {
		src: chain.iconUrl,
		style: {
			width: "40px",
			height: "40px",
			display: "block",
			borderRadius: "8px",
			filter: chain.unlocked ? "none" : "grayscale(1)"
		}
	}), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "22px",
		fontWeight: "bold",
		color: "#fff"
	} }, "第", chain.order, "链 · ", chain.name)), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		padding: "4px 12px",
		borderRadius: "6px",
		background: chain.unlocked ? "rgba(102,187,106,0.15)" : "rgba(0,0,0,0.3)",
		color: chain.unlocked ? "#66bb6a" : C.textDim,
		fontWeight: "bold"
	} }, chain.unlocked ? "已解锁" : "未解锁"))))), queryType === "概览" && weaponData && /* @__PURE__ */ React.createElement(Section, { title: "装备武器" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		gap: "16px"
	} }, weaponData.weapon?.weaponIcon && /* @__PURE__ */ React.createElement("img", {
		src: weaponData.weapon.weaponIcon,
		style: {
			width: "64px",
			height: "64px",
			display: "block",
			borderRadius: "10px"
		}
	}), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		fontWeight: "bold",
		color: "#fff"
	} }, weaponData.weapon?.weaponName, /* @__PURE__ */ React.createElement("span", { style: {
		color: C.star5,
		marginLeft: "8px",
		fontSize: "20px"
	} }, "★".repeat(weaponData.weapon?.weaponStarLevel ?? 0))), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		color: C.textDim,
		marginTop: "4px"
	} }, "Lv.", weaponData.level, " · 精炼 ", weaponData.resonLevel)))), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { WikiCard as default };