import _lvy_asset_0_default from "../../_virtual/_lvy-asset_0.js";
import HTML from "./HTML.js";
import React from "react";

// src/img/views/TowerCard.tsx
const CSS = `
.tower-sheet{position:relative;
width:1000px;
overflow:hidden;
border-radius:24px;
background:#30364b;
color:#303449;
text-align:left;
font-family:"Microsoft YaHei",
sans-serif}

.tower-sheet *{box-sizing:border-box}

.tower-backdrop{position:absolute;
inset:0;
width:100%;
height:100%;
object-fit:fill;
opacity:.66}

.tower-content{position:relative;
padding:28px 24px 24px;
background:linear-gradient(180deg,
#1b203116,
#20273bb3)}

.tower-brand{font:24px "tttgbnumber",
"SimSun",
serif;
color:#f2e8d1;
letter-spacing:4px;
margin:0 15px}

.tower-brand small{display:block;
font:7px Arial;
letter-spacing:4px;
color:#d9c89e;
margin-top:8px}

.tower-title{font:italic 50px "tttgbnumber",
"SimSun",
serif;
color:#f6ecda;
letter-spacing:5px;
margin:23px 15px}

.tower-title small{display:block;
font:8px Arial;
letter-spacing:5px;
color:#d9c89e;
margin-top:10px}

.tower-profile{display:flex;
align-items:center;
gap:24px;
padding:24px 30px;
min-height:152px;
background:linear-gradient(110deg,
#252b40ee,
#626988aa);
border:1px solid #d9bf8c;
border-radius:24px;
outline:1px solid #f3e5cc66;
outline-offset:-5px;
color:#f3ead7}

.tower-avatar{width:98px;
height:98px;
flex-shrink:0;
border:2px solid #d5b472;
outline:1px solid #eee0bd66;
outline-offset:4px;
border-radius:50%;
background:#60637b;
overflow:hidden;
display:flex;
align-items:center;
justify-content:center;
font:40px "SimSun",
serif}

.tower-avatar img{width:100%;
height:100%;
object-fit:cover}

.tower-identity{flex:1;
min-width:0}

.tower-name{font:31px "tttgbnumber",
"SimSun",
serif;
letter-spacing:2px;
margin:0 0 12px;
overflow-wrap:anywhere}

.tower-uid{font:15px "tttgbnumber",
serif;
display:inline-block;
padding:5px 14px;
border:1px solid #d7c7a888;
border-radius:18px;
letter-spacing:1px}

.tower-levels{display:flex;
gap:18px;
font-size:12px;
color:#cbcbd9;
margin-top:12px}

.tower-emblem{width:86px;
height:100px;
color:#d8bb7e;
opacity:.75}
.tower-highlight{text-align:right;min-width:155px}
.tower-highlight-label{font-size:15px;letter-spacing:2px;color:#e0d4be}
.tower-highlight-score{font:40px "tttgbnumber",serif;color:#f2d495;margin:7px 0}
.tower-highlight-score small{font-size:24px;color:#d3c6b0}
.tower-highlight-note{font-size:11px;color:#c7c5d3}
.tower-navigation{margin-top:18px;
padding:16px 20px;
border:1px solid #d0bd9a88;
border-radius:12px;
background:#30364ccc;
color:#ddd1bd;
font-size:12px;
line-height:1.8}
.tower-navigation b{color:#f0d699;font-weight:500}

.tower-section{margin-top:18px;
padding:20px;
border:1px solid #e1cfa8;
border-radius:21px;
outline:1px solid #ffffff77;
outline-offset:-5px;
background:linear-gradient(120deg,
#f5f4f0ee,
#dedfeced);
box-shadow:0 5px 18px #151a3333}

.tower-section-head{display:flex;
align-items:center;
justify-content:space-between;
gap:15px;
margin-bottom:17px;
padding-bottom:13px;
border-bottom:1px solid #b7b7c988}

.tower-section-title{font:25px "tttgbnumber",
"SimSun",
serif;
letter-spacing:2px;
margin:0;
color:#313b53;
display:flex;
align-items:center;
gap:10px}

.tower-section-title:before{content:"◆";
font:14px serif;
color:#b58a45}

.tower-section-title small{font:7px Arial;
letter-spacing:3px;
color:#85899b}

.tower-section-score{font:24px "tttgbnumber",
serif;
color:#a57931;
white-space:nowrap}

.tower-areas{display:grid;
gap:13px;
align-items:start}

.tower-area{min-width:0;
border:1px solid #afb3ca;
border-radius:13px;
background:#f6f3f8aa;
padding:10px}

.tower-area-head{display:flex;
align-items:center;
justify-content:space-between;
gap:8px;
padding:6px 4px 12px;
border-bottom:1px solid #bec0d077;
margin-bottom:10px}

.tower-area-name{font:19px "tttgbnumber",
"SimSun",
serif;
color:#414a62;
overflow-wrap:anywhere}

.tower-area-number{font:7px Arial;
letter-spacing:2px;
color:#9093a5;
display:block;
margin-bottom:7px}

.tower-area-score{font:21px "tttgbnumber",
serif;
color:#a67b36;
white-space:nowrap}

.tower-area-score small{font-size:13px;
color:#85899e}

.tower-floors{display:grid;
gap:9px}

.tower-floor{min-width:0;
border-radius:8px;
padding:10px 11px;
background:linear-gradient(110deg,
#d3d5e26b,
#bfc3d347);
border:1px solid #ffffff66}

.tower-floor-top{display:flex;
align-items:center;
justify-content:space-between;
gap:6px;
margin-bottom:9px}

.tower-floor-name{font:15px "tttgbnumber",
serif;
color:#49536a;
white-space:nowrap}

.tower-floor-stars{display:flex;
align-items:center;
gap:3px;
font:13px Arial;
color:#bfc0cd;
white-space:nowrap}

.tower-floor-stars .lit{color:#b88b3f;
text-shadow:0 1px 1px #ffffffaa}

.tower-floor-stars small{font:10px "Microsoft YaHei",
sans-serif;
margin-left:4px;
color:#9a7b46}

.tower-unknown-stars{font-size:10px;
color:#888ca0}

.tower-team{display:flex;
flex-wrap:wrap;
align-items:center;
gap:8px;
min-height:44px}

.tower-role{position:relative;
width:44px;
height:44px;
display:flex;
align-items:center;
justify-content:center;
border:1px solid #bba172;
border-radius:8px;
background:linear-gradient(140deg,
#a7a3b4,
#666d86);
overflow:hidden;
color:#eee3c6;
font-size:17px}

.tower-role img{width:100%;
height:100%;
object-fit:cover}

.tower-missing-team{font-size:11px;
color:#8a8e9f;
min-height:44px;
display:flex;
align-items:center}

.tower-empty{padding:30px 15px;
text-align:center;
font-size:16px;
color:#747c91;
line-height:1.9}

.tower-footer{margin-top:20px;
padding:13px 17px;
border:1px solid #c9ae7a88;
border-radius:11px;
background:#2b3147d9;
color:#e6d7b8;
display:flex;
justify-content:space-between;
font-size:12px}

.tower-footer small{font-size:10px;
color:#bfc1d1}

`;
function score(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}
function total(areas, field) {
	return areas.length && areas.every((area) => score(area[field]) !== null && (field !== "maxStar" || area[field] > 0)) ? areas.reduce((sum, area) => sum + area[field], 0) : null;
}
function Stars({ value }) {
	const stars = score(value);
	return stars === null || stars > 3 ? /* @__PURE__ */ React.createElement("span", { className: "tower-unknown-stars" }, "星级未返回") : /* @__PURE__ */ React.createElement("div", { className: "tower-floor-stars" }, [
		1,
		2,
		3
	].map((index) => /* @__PURE__ */ React.createElement("span", {
		className: index <= stars ? "lit" : "",
		key: index
	}, "★")), /* @__PURE__ */ React.createElement("small", null, stars, " 星"));
}
function TowerCard({ data }) {
	const { uid, base, headUrl } = data;
	const tower = data.tower ?? {};
	const locked = tower.isUnlock === false;
	const zone = data.zone ?? "深境区";
	const names = {
		1: "稳定区",
		2: "实验区",
		3: "深境区",
		4: "超载区"
	};
	const difficulties = locked ? [] : (tower.difficultyList ?? []).filter((diff) => !!diff && (diff.difficultyName || names[diff.difficulty]) === zone);
	const selectedAreas = difficulties.flatMap((diff) => (diff.towerAreaList ?? []).filter((area) => !!area));
	const current = total(selectedAreas, "star");
	const maximum = total(selectedAreas, "maxStar");
	return /* @__PURE__ */ React.createElement(HTML, { style: { width: "1000px" } }, /* @__PURE__ */ React.createElement("main", { className: "tower-sheet" }, /* @__PURE__ */ React.createElement("style", null, CSS), /* @__PURE__ */ React.createElement("img", {
		className: "tower-backdrop",
		src: _lvy_asset_0_default,
		alt: ""
	}), /* @__PURE__ */ React.createElement("div", { className: "tower-content" }, /* @__PURE__ */ React.createElement("div", { className: "tower-brand" }, "✦ 鸣潮助手", /* @__PURE__ */ React.createElement("small", null, "WUTHERING WAVES ASSISTANT")), /* @__PURE__ */ React.createElement("h1", { className: "tower-title" }, "逆境深塔", /* @__PURE__ */ React.createElement("small", null, "TOWER OF ADVERSITY · CHALLENGE RECORD")), /* @__PURE__ */ React.createElement("section", { className: "tower-profile" }, /* @__PURE__ */ React.createElement("div", { className: "tower-avatar" }, headUrl ? /* @__PURE__ */ React.createElement("img", {
		src: headUrl,
		alt: ""
	}) : "✦"), /* @__PURE__ */ React.createElement("div", { className: "tower-identity" }, /* @__PURE__ */ React.createElement("h2", { className: "tower-name" }, base?.name || "漂泊者"), /* @__PURE__ */ React.createElement("span", { className: "tower-uid" }, "UID · ", uid), /* @__PURE__ */ React.createElement("div", { className: "tower-levels" }, /* @__PURE__ */ React.createElement("span", null, "联觉等级 ", score(base?.level) ?? "—"), /* @__PURE__ */ React.createElement("span", null, "索拉等级 ", score(base?.worldLevel) ?? "—"))), !!difficulties.length && /* @__PURE__ */ React.createElement("div", { className: "tower-highlight" }, /* @__PURE__ */ React.createElement("div", { className: "tower-highlight-label" }, zone), /* @__PURE__ */ React.createElement("div", { className: "tower-highlight-score" }, current ?? "—", " ", /* @__PURE__ */ React.createElement("small", null, "/ ", maximum ?? "—")), /* @__PURE__ */ React.createElement("div", { className: "tower-highlight-note" }, maximum !== null && current === maximum ? "全星达成" : "本区累计星数")), /* @__PURE__ */ React.createElement("svg", {
		className: "tower-emblem",
		viewBox: "0 0 86 100",
		fill: "none",
		"aria-hidden": "true"
	}, /* @__PURE__ */ React.createElement("path", {
		d: "M43 3 78 24v52L43 97 8 76V24Z",
		stroke: "currentColor"
	}), /* @__PURE__ */ React.createElement("path", {
		d: "M43 13 69 29v42L43 87 17 71V29Z",
		stroke: "currentColor",
		opacity: ".4"
	}), /* @__PURE__ */ React.createElement("path", {
		d: "M28 70h30M32 69V37l11-14 11 14v32M37 69V43h12v26M27 38h32M39 34h8M43 16v9",
		stroke: "currentColor",
		strokeWidth: "2"
	}))), difficulties.map((diff, di) => {
		const areas = (diff.towerAreaList ?? []).filter((area) => !!area);
		const stars = total(areas, "star");
		const maximum = total(areas, "maxStar");
		return /* @__PURE__ */ React.createElement("section", {
			className: "tower-section",
			key: di
		}, /* @__PURE__ */ React.createElement("header", { className: "tower-section-head" }, /* @__PURE__ */ React.createElement("h2", { className: "tower-section-title" }, diff.difficultyName || "挑战分区", /* @__PURE__ */ React.createElement("small", null, "CHALLENGE ZONE")), /* @__PURE__ */ React.createElement("div", { className: "tower-section-score" }, stars ?? "—", " / ", maximum ?? "—", " 星")), /* @__PURE__ */ React.createElement("div", {
			className: "tower-areas",
			style: { gridTemplateColumns: `repeat(${Math.min(Math.max(areas.length, 1), 3)}, minmax(0, 1fr))` }
		}, areas.map((area, ai) => {
			const floors = (area.floorList ?? []).filter((floor) => !!floor);
			return /* @__PURE__ */ React.createElement("article", {
				className: "tower-area",
				key: ai
			}, /* @__PURE__ */ React.createElement("div", { className: "tower-area-head" }, /* @__PURE__ */ React.createElement("div", { className: "tower-area-name" }, /* @__PURE__ */ React.createElement("small", { className: "tower-area-number" }, "TOWER ", String(ai + 1).padStart(2, "0")), area.areaName || "挑战之塔"), /* @__PURE__ */ React.createElement("div", { className: "tower-area-score" }, score(area.star) ?? "—", " ", /* @__PURE__ */ React.createElement("small", null, "/ ", (score(area.maxStar) ?? 0) > 0 ? area.maxStar : "—"))), /* @__PURE__ */ React.createElement("div", {
				className: "tower-floors",
				style: areas.length === 1 ? { gridTemplateColumns: `repeat(${Math.min(Math.max(floors.length, 1), 4)}, minmax(0, 1fr))` } : void 0
			}, floors.map((floor, fi) => {
				const roles = (floor.roleList ?? []).filter((role) => !!role);
				return /* @__PURE__ */ React.createElement("div", {
					className: "tower-floor",
					key: fi
				}, /* @__PURE__ */ React.createElement("div", { className: "tower-floor-top" }, /* @__PURE__ */ React.createElement("span", { className: "tower-floor-name" }, "第 ", score(floor.floor) ?? "—", " 层"), /* @__PURE__ */ React.createElement(Stars, { value: floor.star })), roles.length ? /* @__PURE__ */ React.createElement("div", { className: "tower-team" }, roles.map((role, ri) => /* @__PURE__ */ React.createElement("div", {
					className: "tower-role",
					key: ri
				}, role.iconUrl ? /* @__PURE__ */ React.createElement("img", {
					src: role.iconUrl,
					alt: `出战角色 ${role.roleId}`
				}) : "？"))) : /* @__PURE__ */ React.createElement("div", { className: "tower-missing-team" }, "队伍记录未返回"));
			})), !floors.length && /* @__PURE__ */ React.createElement("div", { className: "tower-empty" }, "楼层记录暂未返回"));
		})), !areas.length && /* @__PURE__ */ React.createElement("div", { className: "tower-empty" }, "挑战记录暂未返回"));
	}), !difficulties.length && /* @__PURE__ */ React.createElement("section", { className: "tower-section" }, /* @__PURE__ */ React.createElement("div", { className: "tower-empty" }, locked ? "逆境深塔尚未解锁" : `${zone}数据暂未返回，请检查库街区展示设置后重新查询`)), /* @__PURE__ */ React.createElement("div", { className: "tower-navigation" }, "默认查询深境区 · 切换分区：", /* @__PURE__ */ React.createElement("b", null, "#mc深塔 超载区"), " / ", /* @__PURE__ */ React.createElement("b", null, "#mc深塔 实验区"), " / ", /* @__PURE__ */ React.createElement("b", null, "#mc深塔 稳定区")), /* @__PURE__ */ React.createElement("footer", { className: "tower-footer" }, /* @__PURE__ */ React.createElement("span", null, "✦ #mc深塔 · 挑战记录"), /* @__PURE__ */ React.createElement("small", null, "鸣潮助手 · 各分区独立统计")))));
}

export { TowerCard as default };