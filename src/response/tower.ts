import { sendCard } from '@src/model/cardReply';
import TowerCard from '@src/img/views/TowerCard';
import { routeRules } from '@src/constants/kuro';
import { apiBaseInfo, apiMineV2, apiTowerDetail, getCookie } from '@src/model/api';
import { getActiveUid } from '@src/model/db';
import { createEvent, EventsEnum, Format, useMessage } from 'alemonjs';
import { renderComponentIsHtmlToBuffer } from 'jsxp';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });
  const [message] = useMessage(event);
  const userId = event.UserKey;

  const format = Format.create();
  const md = Format.createMarkdown();

  const uid = await getActiveUid(userId);

  if (!uid) {
    md.addText('[鸣潮] 请先绑定特征码: #mc绑定123456789');
    format.addMarkdown(md);
    void message.send({ format });

    return;
  }

  const ckResult = await getCookie(uid, userId);

  if (!ckResult) {
    md.addText('[鸣潮] 未添加Token或Token已失效\n请私聊发送 #mc登录 重新登录');
    format.addMarkdown(md);
    void message.send({ format });

    return;
  }

  const { cookie } = ckResult;

  const [towerResp, baseResp, mineResp] = await Promise.all([apiTowerDetail(uid, cookie, userId), apiBaseInfo(uid, cookie, userId), apiMineV2(cookie)]);

  if (!towerResp.success || !towerResp.data) {
    md.addText(`[鸣潮] 深塔查询失败: ${towerResp.msg || '未知错误'}`);
    format.addMarkdown(md);
    void message.send({ format });

    return;
  }

  if (!baseResp.success || !baseResp.data) {
    md.addText(`[鸣潮] 基础信息查询失败: ${baseResp.msg || '未知错误'}`);
    format.addMarkdown(md);
    void message.send({ format });

    return;
  }

  const img = await renderComponentIsHtmlToBuffer(TowerCard, {
    data: {
      uid,
      base: baseResp.data,
      tower: towerResp.data,
      zone: `${routeRules.tower.exec(event.MessageText)?.[2] ?? '深境'}区`,
      headUrl: mineResp.data?.mine?.headUrl
    }
  });

  if (typeof img === 'boolean') {
    md.addText('[鸣潮] 深塔卡片渲染失败');
    format.addMarkdown(md);
    void message.send({ format });

    return;
  }

  await sendCard(event, img, 'tower');
};
