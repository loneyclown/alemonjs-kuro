import { sendCard, sendText } from '@src/model/cardReply';
import TowerCard from '@src/img/views/TowerCard';
import { routeRules } from '@src/constants/kuro';
import { apiBaseInfo, apiMineV2, apiTowerDetail, getCookie } from '@src/model/api';
import { getActiveUid } from '@src/model/db';
import { createEvent, EventsEnum } from 'alemonjs';
import { renderComponentIsHtmlToBuffer } from '@src/model/renderCard';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });
  const userId = event.UserKey;

  const uid = await getActiveUid(userId);

  if (!uid) {
    await sendText(event, '请先绑定特征码: /mc绑定123456789', 'credentials');

    return;
  }

  const ckResult = await getCookie(uid, userId);

  if (!ckResult) {
    await sendText(event, '未添加Token或Token已失效\n请私聊发送 /mc登录 重新登录', 'credentials');

    return;
  }

  const { cookie } = ckResult;

  const [towerResp, baseResp, mineResp] = await Promise.all([apiTowerDetail(uid, cookie, userId), apiBaseInfo(uid, cookie, userId), apiMineV2(cookie)]);

  if (!towerResp.success || !towerResp.data) {
    await sendText(event, `深塔查询失败: ${towerResp.msg || '未知错误'}`, 'tower');

    return;
  }

  if (!baseResp.success || !baseResp.data) {
    await sendText(event, `基础信息查询失败: ${baseResp.msg || '未知错误'}`, 'tower');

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
    await sendText(event, '深塔卡片渲染失败', 'tower');

    return;
  }

  await sendCard(event, img, 'tower');
};
