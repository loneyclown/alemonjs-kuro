import { sendCard, sendText } from '@src/model/cardReply';
import AnnCard from '@src/img/views/AnnCard';
import { routeRules } from '@src/constants/kuro';
import { apiAnnList } from '@src/model/api';
import { ANN_CATEGORIES, annPostUrl, getAnnList, parseAnnQuery, rememberAnnList, sortedAnnouncements } from '@src/model/announcements';
import { conversationIdentity, createEvent, type EventsEnum } from 'alemonjs';
import { renderComponentIsHtmlToBuffer } from '@src/model/renderCard';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });
  const query = parseAnnQuery(routeRules.announce.exec(event.MessageText)?.[2] ?? '');

  if (!query) {
    await sendText(event, '用法：/mc公告、/mc公告 活动、/mc公告 资讯\n查看原文：先查询列表，再发送 /mc公告 1 或 /mc公告 活动 1', 'announce');

    return;
  }
  const meta = ANN_CATEGORIES[query.category];
  const scope = `${conversationIdentity(event)}:${event.UserKey}`;

  if (query.index !== undefined) {
    const items = getAnnList(scope, query.category);

    if (!items) {
      await sendText(event, `列表尚未查询或已过期，请先发送 ${meta.command}，再按图中编号查看原文（编号保留10分钟）。`, 'announce');

      return;
    }
    const selected = items[query.index - 1];

    if (!selected) {
      await sendText(event, `没有这个编号，请按最近一次 ${meta.command} 图片中的编号查询。`, 'announce');

      return;
    }
    const url = annPostUrl(selected.postId);

    await sendText(event, url ? `${selected.postTitle}\n${url}` : '这条内容未返回有效的原文地址，请在库街区查看。', 'announce');

    return;
  }

  const response = await apiAnnList(meta.eventType, 6);

  if (!response.success || !Array.isArray(response.data?.list)) {
    await sendText(event, `${meta.title}获取失败，请稍后重试。`, 'announce');

    return;
  }
  const items = sortedAnnouncements(response.data.list);
  const image = await renderComponentIsHtmlToBuffer(AnnCard, {
    data: { activities: [], infos: [], notices: [], [meta.key]: items, category: query.category }
  });

  if (typeof image === 'boolean') {
    await sendText(event, '公告卡片渲染失败，请稍后重试。', 'announce');

    return;
  }
  await sendCard(event, image, 'announce');
  rememberAnnList(scope, query.category, items);
};
