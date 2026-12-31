import { sendCard, sendText } from '@src/model/cardReply';
import CharlistCard from '@src/img/views/CharlistCard';
import { apiBaseInfo, apiMineV2, apiRoleData, getCookie } from '@src/model/api';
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

  const [roleResp, baseResp, mineResp] = await Promise.all([apiRoleData(uid, cookie, userId), apiBaseInfo(uid, cookie, userId), apiMineV2(cookie)]);

  if (!roleResp.success || !roleResp.data) {
    await sendText(event, `角色列表查询失败: ${roleResp.msg || '未知错误'}`, 'charlist');

    return;
  }

  if (!baseResp.success || !baseResp.data) {
    await sendText(event, `基础信息查询失败: ${baseResp.msg || '未知错误'}`, 'charlist');

    return;
  }

  const img = await renderComponentIsHtmlToBuffer(CharlistCard, {
    data: {
      uid,
      base: baseResp.data,
      roles: roleResp.data.roleList || [],
      headUrl: mineResp.data?.mine?.headUrl
    }
  });

  if (typeof img === 'boolean') {
    await sendText(event, '练度统计卡片渲染失败', 'charlist');

    return;
  }

  await sendCard(event, img, 'charlist');
};
