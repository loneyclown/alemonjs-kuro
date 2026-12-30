import { sendText } from '@src/model/cardReply';
import { apiRefresh, getCookie } from '@src/model/api';
import { getActiveUid } from '@src/model/db';
import { createEvent, EventsEnum } from 'alemonjs';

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

  const refreshResp = await apiRefresh(uid, cookie, userId);

  const result = refreshResp.success ? '面板数据刷新成功' : `面板刷新失败: ${refreshResp.msg || '未知错误'}`;

  await sendText(event, result, 'refresh');
};
