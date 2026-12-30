import { Format, ResultCode, useMessage, type EventsEnum } from 'alemonjs';

const navigation = {
  help: [
    ['体力', '练度', '探索度'],
    ['公告', '卡池', '更多帮助']
  ],
  more: [
    ['深塔', '矩阵', '数据坞'],
    ['签到日历', '库洛币', '帮助']
  ],
  login: [['我的账号', '帮助']],
  account: [['我的账号', '体力', '帮助']],
  profile: [['体力', '练度', '帮助']],
  credentials: [['我的账号', '更多帮助']],
  refresh: [['练度', '体力', '帮助']],
  signed: [['签到日历', '库洛币', '帮助']],
  processing: [['帮助']],
  stamina: [
    ['练度', '探索度', '星声'],
    ['签到日历', '库洛币', '帮助']
  ],
  charlist: [['体力', '数据坞', '帮助']],
  chardetail: [['练度', '数据坞', '帮助']],
  explore: [['体力', '星声', '帮助']],
  sign: [['库洛币', '体力', '帮助']],
  coin: [['签到日历', '体力', '帮助']],
  period: [['探索度', '卡池', '帮助']],
  tower: [
    ['超载区', '实验区', '稳定区'],
    ['矩阵', '练度', '帮助']
  ],
  matrix: [
    ['奇点扩张', '稳态协议'],
    ['深塔', '帮助']
  ],
  calabash: [['练度', '探索度', '帮助']],
  announce: [
    ['公告', '活动', '资讯'],
    ['卡池', '帮助']
  ],
  pool: [['星声', '公告', '帮助']]
} as const;

type Card = keyof typeof navigation;
type Action = '登录' | (typeof navigation)[Card][number][number];
const commands: Partial<Record<Action, string>> = {
  我的账号: '查看',
  超载区: '深塔 超载区',
  实验区: '深塔 实验区',
  稳定区: '深塔 稳定区',
  活动: '公告 活动',
  资讯: '公告 资讯'
};

type ReplyEvent = Pick<EventsEnum, 'Platform' | 'name'>;
type Pagination = { page: number; pages: number };

function withButtons(format: Format, event: ReplyEvent, card: Card, paging?: Pagination) {
  if (event.Platform !== 'qq-bot') {
    return format;
  }

  const group = Format.createButtonGroup();
  const rows: Action[][] = navigation[card].map(row => [...row]);

  if (event.name.startsWith('private.')) {
    if (card === 'help') {
      rows.push(['登录', '我的账号']);
    } else if (card === 'credentials' || card === 'profile') {
      rows[0].unshift('登录');
    }
  }
  const addButton = (label: string, command: string, primary: boolean) => {
    group.addButton(label, '#mc' + command, {
      type: 'command',
      autoEnter: true,
      commandTarget: false,
      style: primary ? 'blue' : 'gray'
    });
  };

  if (card === 'calabash' && paging && paging.pages > 1) {
    group.addRow();
    if (paging.page > 1) {
      addButton('上一页', '数据坞 ' + (paging.page - 1), true);
    }
    if (paging.page < paging.pages) {
      addButton('下一页', '数据坞 ' + (paging.page + 1), true);
    }
  }
  for (const [index, row] of rows.entries()) {
    group.addRow();
    for (const action of row) {
      addButton(action, commands[action] ?? action, index === 0);
    }
  }

  return format.addButtonGroup(group);
}

export function createText(event: ReplyEvent, text: string, card: Card) {
  const format = Format.create();

  format.addText(text);

  return withButtons(format, event, card);
}

export function sendText(event: EventsEnum, text: string, card: Card) {
  const [message] = useMessage(event);

  return message.send({ format: createText(event, text, card), replyId: event.MessageId });
}

type CardOptions = { caption?: string; paging?: Pagination; stillValid?: () => boolean };

function imageBody(image: Buffer, caption?: string) {
  const format = Format.create();

  format.addImage(image);
  if (caption) {
    format.addText(caption);
  }

  return format;
}

export function createCard(event: ReplyEvent, image: Buffer, card: Card, options: CardOptions = {}) {
  return withButtons(imageBody(image, options.caption), event, card, options.paging);
}

// QQ 图片与键盘的组合可能被宿主转成 Markdown。配额按机器人共享，短暂避开重复上传。
const quotaUntil = new Map<string, number>();

export async function sendCard(event: EventsEnum, image: Buffer, card: Card, options: CardOptions = {}) {
  const [message] = useMessage(event);
  const send = (format: Format) => message.send({ format, replyId: event.MessageId });
  const bot = event.BotId;

  if (event.Platform !== 'qq-bot' || !bot || (quotaUntil.get(bot) ?? 0) <= Date.now()) {
    const results = await send(createCard(event, image, card, options));
    const result = results?.length === 1 ? results[0] : undefined;
    const media = result?.media;

    // 只重试尚未投递的准备失败，网络超时或回执不明确时不重发。
    if (event.Platform !== 'qq-bot' || result?.code !== ResultCode.Fail || media?.stage !== 'prepare') {
      return results;
    }
    // 部分宿主只在原始失败回执中保留 QQ 错误码。
    const failure = media.failure as { data?: { code?: number; err_code?: number } } | undefined;

    if (media.reason === 'MEDIA_QUOTA_EXCEEDED' || failure?.data?.code === 40035007 || failure?.data?.err_code === 40035007) {
      if (bot) {
        quotaUntil.set(bot, Date.now() + 60000);
      }
    } else if (media.reason !== 'MESSAGE_COMBINATION_UNSUPPORTED' && media.reason !== 'MEDIA_TOO_LARGE' && media.reason !== 'MEDIA_USAGE_UNSUPPORTED') {
      return results;
    }
  }

  if (options.stillValid && !options.stillValid()) {
    return [];
  }
  const delivered = await send(imageBody(image, options.caption));

  // 原图和说明仍在同一条消息里。只有确认成功才补发不含素材的操作栏。
  if (delivered?.length === 1 && delivered[0].code === ResultCode.Ok) {
    const actions = Format.create();

    actions.addText(card === 'calabash' && (options.paging?.pages ?? 0) > 1 ? '数据坞翻页与快捷操作' : '鸣潮快捷操作');
    await send(withButtons(actions, event, card, options.paging)).catch(() => {});
  }

  return delivered;
}
