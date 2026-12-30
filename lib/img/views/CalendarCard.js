import { C, DarkContainer, Footer, Section } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";
import dayjs from "dayjs";

// src/img/views/CalendarCard.tsx
const TYPE_COLORS = {
	gacha: C.gold,
	activity: "#4fc3f7",
	tower: "#9c6cdb"
};
const TYPE_LABELS = {
	gacha: "唤取",
	activity: "活动",
	tower: "挑战"
};
function formatDateRange(dr) {
	if (!dr || dr.length < 2) return "";
	const fmt = (s) => dayjs(s).format("M.DD HH:mm");
	return `${fmt(dr[0])} ~ ${fmt(dr[1])}`;
}
function getProgress(dr) {
	if (!dr || dr.length < 2) return 0;
	const start = dayjs(dr[0]).valueOf();
	const end = dayjs(dr[1]).valueOf();
	const now = Date.now();
	if (now >= end) return 1;
	if (now <= start) return 0;
	return (now - start) / (end - start);
}
function CalendarCard({ data }) {
	const activeEvents = data.events.filter((e) => e.isActive);
	const inactiveEvents = data.events.filter((e) => !e.isActive);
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
	} }, "活动日历"), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.textSecondary,
		marginTop: "6px"
	} }, "进行中 ", activeEvents.length, " · 共 ", data.events.length, " 项")), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		letterSpacing: "4px",
		color: "rgba(255,255,255,0.1)",
		fontWeight: "bold"
	} }, "CALENDAR")), activeEvents.length > 0 && /* @__PURE__ */ React.createElement(Section, {
		title: "进行中",
		extra: `${activeEvents.length}`
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "10px"
	} }, activeEvents.map((evt, i) => {
		const color = TYPE_COLORS[evt.type] ?? "#9e9e9e";
		const progress = getProgress(evt.dateRange);
		const progressColor = evt.timeLeft.includes("剩余") && parseInt(evt.timeLeft) <= 3 ? "#ef5350" : color;
		return /* @__PURE__ */ React.createElement("div", {
			key: i,
			style: {
				background: "rgba(0,0,0,0.3)",
				border: `1px solid ${C.panelBorder}`,
				borderLeft: `3px solid ${color}`,
				borderRadius: "8px",
				padding: "14px 18px",
				display: "flex",
				flexDirection: "column",
				gap: "6px"
			}
		}, /* @__PURE__ */ React.createElement("div", { style: {
			display: "flex",
			justifyContent: "space-between",
			alignItems: "center"
		} }, /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "22px",
			fontWeight: "bold",
			color: "#fff",
			flex: 1
		} }, evt.title), /* @__PURE__ */ React.createElement("div", { style: {
			display: "flex",
			gap: "8px",
			alignItems: "center"
		} }, /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			background: `${color}30`,
			borderRadius: "4px",
			padding: "3px 10px",
			color,
			fontWeight: "bold"
		} }, TYPE_LABELS[evt.type] ?? "其他"))), evt.dateRange && /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			color: C.textDim
		} }, formatDateRange(evt.dateRange)), /* @__PURE__ */ React.createElement("div", { style: {
			display: "flex",
			alignItems: "center",
			gap: "10px"
		} }, /* @__PURE__ */ React.createElement("div", { style: {
			flex: 1,
			height: "6px",
			background: "rgba(100,100,100,0.5)",
			borderRadius: "3px",
			overflow: "hidden"
		} }, /* @__PURE__ */ React.createElement("div", { style: {
			width: `${Math.round(progress * 100)}%`,
			height: "100%",
			background: progressColor,
			borderRadius: "3px"
		} })), evt.timeLeft && /* @__PURE__ */ React.createElement("div", { style: {
			fontSize: "18px",
			color: progressColor,
			fontWeight: "bold",
			whiteSpace: "nowrap"
		} }, evt.timeLeft)));
	}))), inactiveEvents.length > 0 && /* @__PURE__ */ React.createElement(Section, {
		title: "未开始 / 已结束",
		extra: `${inactiveEvents.length}`
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "8px"
	} }, inactiveEvents.map((evt, i) => /* @__PURE__ */ React.createElement("div", {
		key: i,
		style: {
			background: "rgba(0,0,0,0.2)",
			border: `1px solid ${C.panelBorder}`,
			borderLeft: "3px solid #555",
			borderRadius: "8px",
			padding: "12px 16px",
			opacity: .6
		}
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center"
	} }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "20px",
		fontWeight: "bold",
		color: "#aaa"
	} }, evt.title), /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: "#888"
	} }, evt.status)), evt.dateRange && /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: "#666",
		marginTop: "4px"
	} }, formatDateRange(evt.dateRange)))))), data.events.length === 0 && /* @__PURE__ */ React.createElement(Section, { title: "暂无活动" }, /* @__PURE__ */ React.createElement("div", { style: {
		textAlign: "center",
		padding: "40px",
		color: C.textDim,
		fontSize: "18px"
	} }, "暂无活动信息")), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { CalendarCard as default };