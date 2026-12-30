import { C, DarkContainer, Footer, Section, UserHeader } from "./CardBase.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/ChallengeCard.tsx
function ChallengeCard({ data }) {
	const { uid, base, challenge, title, icon } = data;
	if (!challenge.isUnlock) return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement(DarkContainer, null, /* @__PURE__ */ React.createElement(UserHeader, {
		name: base.name,
		uid,
		avatarUrl: data.headUrl,
		decoText: "CHALLENGE"
	}), /* @__PURE__ */ React.createElement(Section, { title: `${icon} ${title}` }, /* @__PURE__ */ React.createElement("div", { style: {
		fontSize: "18px",
		color: C.gold,
		textAlign: "center",
		padding: "20px"
	} }, title, "尚未解锁"))));
	const difficulties = challenge.difficultyList ?? [];
	return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement(DarkContainer, null, /* @__PURE__ */ React.createElement(UserHeader, {
		name: base.name,
		uid,
		level: base.level,
		worldLevel: base.worldLevel,
		avatarUrl: data.headUrl,
		decoText: "CHALLENGE MODE"
	}), difficulties.map((diff, di) => /* @__PURE__ */ React.createElement(Section, {
		key: di,
		title: `${icon} ${diff.difficultyName}`
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "12px"
	} }, (diff.towerAreaList ?? []).map((area, ai) => /* @__PURE__ */ React.createElement("div", {
		key: ai,
		style: {
			background: "rgba(0,0,0,0.3)",
			borderRadius: "10px",
			padding: "14px 16px",
			borderLeft: `2px solid ${area.star >= area.maxStar ? C.gold : "rgba(255,255,255,0.15)"}`
		}
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: "10px"
	} }, /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "18px",
		fontWeight: "bold",
		color: "#fff"
	} }, area.areaName), /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		alignItems: "baseline",
		gap: "4px"
	} }, /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "28px",
		fontWeight: "bold",
		color: C.gold,
		lineHeight: 1
	} }, area.star), /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "18px",
		color: C.textDim
	} }, "/", area.maxStar))), (area.floorList ?? []).map((floor, fi) => /* @__PURE__ */ React.createElement("div", {
		key: fi,
		style: {
			display: "flex",
			justifyContent: "space-between",
			alignItems: "center",
			padding: "8px 0",
			borderTop: fi > 0 ? `1px solid ${C.panelBorder}` : "none"
		}
	}, /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		gap: "10px"
	} }, /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "20px",
		color: C.textSecondary
	} }, "第", floor.floor, "层"), /* @__PURE__ */ React.createElement("span", { style: {
		fontSize: "20px",
		color: C.gold
	} }, "★".repeat(floor.star))), floor.roleList && floor.roleList.length > 0 && /* @__PURE__ */ React.createElement("div", { style: {
		display: "flex",
		gap: "6px"
	} }, floor.roleList.map((role, ri) => /* @__PURE__ */ React.createElement("div", {
		key: ri,
		style: {
			width: "40px",
			height: "40px",
			borderRadius: "20px",
			overflow: "hidden",
			border: `2px solid ${C.gold}`
		}
	}, role.iconUrl ? /* @__PURE__ */ React.createElement("img", {
		src: role.iconUrl,
		style: {
			width: "100%",
			height: "100%",
			display: "block",
			objectFit: "cover"
		}
	}) : /* @__PURE__ */ React.createElement("div", { style: {
		width: "100%",
		height: "100%",
		background: C.bg,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		fontSize: "20px",
		color: C.gold
	} }, "?"))))))))))), /* @__PURE__ */ React.createElement(Footer, null)));
}

export { ChallengeCard as default };