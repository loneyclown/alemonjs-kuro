import { sendCard, sendText } from '@src/model/cardReply';
import PoolCard from '@src/img/views/PoolCard';
import { apiWikiHome } from '@src/model/api';
import { readPoolRounds } from '@src/model/pools';
import { createEvent, EventsEnum } from 'alemonjs';
import { renderComponentIsHtmlToBuffer } from '@src/model/renderCard';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });

  const resp = await apiWikiHome();

  if (!resp.success || !resp.data) {
    await sendText(event, `卡池信息获取失败: ${resp.msg || '未知错误'}`, 'pool');

    return;
  }

  let rounds;

  try {
    rounds = readPoolRounds(resp.data.contentJson);
  } catch {
    await sendText(event, '卡池数据格式异常，请稍后重试。', 'pool');

    return;
  }

  const img = await renderComponentIsHtmlToBuffer(PoolCard, { data: { rounds } });

  if (typeof img === 'boolean') {
    await sendText(event, '卡池信息渲染失败', 'pool');

    return;
  }

  await sendCard(event, img, 'pool');
};
