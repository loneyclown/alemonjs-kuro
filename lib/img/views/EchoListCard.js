import { WAVES_ECHO_COLORS } from "../../constants/kuro.js";
import { C, DarkContainer, Footer, Section } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/EchoListCard.tsx
function EchoListCard({ data }) {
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
	} }, "声骸列表"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textSecondary,
		marginTop: "6px"
	} }, data.playerName, " · UID ", data.uid)), data.totalPages > 1 && /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textDim,
		fontWeight: "bold"
	} }, data.page, " / ", data.totalPages)), /* @__PURE__ */ React.createElement(Section, { title: "声骸" }, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "12px"
	} }, data.echoes.map((echo, i) => {
		const fetterColor = WAVES_ECHO_COLORS[echo.fetterName] ?? C.gold;
		return /* @__PURE__ */ React.createElement("div", {
			key: i,
			style: {
				background: "rgba(0,0,0,0.3)",
				borderRadius: "10px",
				padding: "14px",
				width: "calc(50% - 6px)",
				borderLeft: `3px solid ${fetterColor}`,
				boxSizing: "border-box"
			}
		}, /* @__PURE__ */ React.createElement("div", { style: {
			display: "flex",
			alignItems: "center",
			gap: "10px",
			marginBottom: "10px"
		} }, echo.phantomIconUrl && /* @__PURE__ */ React.createElement("img", {
			src: echo.phantomIconUrl,
			style: {
				width: "44px",
				height: "44px",
				display: "block",
				borderRadius: "8px"
			}
		}), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "20px",
			fontWeight: "bold",
			color: "#fff",
			lineHeight: 1.3
		} }, echo.phantomName), /* @__PURE__ */ React.createElement("div", { style: {
			display: "flex",
			gap: "6px",
			marginTop: "4px",
			flexWrap: "wrap"
		} }, /* @__PURE__ */ React.createElement("span", { style: {
			fontSize: "18px",
			padding: "2px 6px",
			borderRadius: "4px",
			background: "rgba(0,0,0,0.4)",
			color: "#fff"
		} }, "Lv.", echo.level), /* @__PURE__ */ React.createElement("span", { style: {
			fontSize: "18px",
			padding: "2px 6px",
			borderRadius: "4px",
			background: `${fetterColor}25`,
			color: fetterColor
		} }, echo.fetterName), /* @__PURE__ */ React.createElement("span", { style: {
			fontSize: "18px",
			color: C.gold
		} }, "◆".repeat(echo.cost)))), echo.roleIconUrl && /* @__PURE__ */ React.createElement("img", {
			src: echo.roleIconUrl,
			style: {
				width: "36px",
				height: "36px",
				display: "block",
				borderRadius: "50%",
				border: `2px solid ${C.panelBorderTop}`
			}
		})), echo.mainProps.map((prop, j) => /* @__PURE__ */ React.createElement("div", {
			key: `m${j}`,
			style: {
				display: "flex",
				justifyContent: "space-between",
				fontSize: "18px",
				padding: "2px 0",
				color: C.gold
			}
		}, /* @__PURE__ */ React.createElement("span", null, prop.attributeName), /* @__PURE__ */ React.createElement("span", { style: { fontWeight: "bold" } }, prop.attributeValue))), echo.subProps.length > 0 && /* @__PURE__ */ React.createElement("div", { style: {
			borderTop: `1px solid ${C.panelBorder}`,
			margin: "6px 0"
		} }), echo.subProps.map((prop, j) => /* @__PURE__ */ React.createElement("div", {
			key: `s${j}`,
			style: {
				display: "flex",
				justifyContent: "space-between",
				fontSize: "18px",
				padding: "2px 0",
				color: C.textSecondary
			}
		}, /* @__PURE__ */ React.createElement("span", null, prop.attributeName), /* @__PURE__ */ React.createElement("span", null, prop.attributeValue))), /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			color: C.textDim,
			marginTop: "6px",
			textAlign: "right"
		} }, echo.roleName));
	})), data.echoes.length === 0 && /* @__PURE__ */ React.createElement("div", { style: {
		textAlign: "center",
		padding: "40px",
		color: C.textDim,
		fontSize: "18px"
	} }, "暂无声骸数据")), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { EchoListCard as default };