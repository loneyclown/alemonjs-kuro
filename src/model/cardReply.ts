import { Format, Media, ResultCode, useMessage, type EventsEnum } from 'alemonjs';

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
    group.addButton(label, '/mc' + command, {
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

export async function sendCard(event: EventsEnum, image: Buffer, card: Card, options: CardOptions = {}) {
  const [message] = useMessage(event);
  const replyId = event.MessageId;

  if (event.Platform !== 'qq-bot') {
    return message.send({ format: createCard(event, image, card, options), replyId });
  }

  // 禁止框架在素材不足时自动分两条投递。只有确认未投递，才尝试下一种格式。
  const send = (format: Format) => message.send({ format, replyId, strategy: 'strict' });
  const failure = (results: Awaited<ReturnType<typeof send>>) => {
    const result = results?.length === 1 ? results[0] : undefined;
    const media = result?.media;

    if (result?.code !== ResultCode.Fail || !media) {
      return;
    }
    if (media.stage === 'prepare') {
      // 旧宿主可能只保留 QQ 原始错误码。
      const raw = media.failure as { data?: { code?: number; err_code?: number } } | undefined;

      return raw?.data?.code === 40035007 || raw?.data?.err_code === 40035007 ? 'MEDIA_QUOTA_EXCEEDED' : media.reason;
    }
    if ('rejectedBeforeDelivery' in media && media.rejectedBeforeDelivery === true) {
      return media.reason;
    }
  };

  let results = await send(createCard(event, image, card, options));
  let reason = failure(results);

  if (reason === 'MESSAGE_COMBINATION_UNSUPPORTED') {
    if (options.stillValid && !options.stillValid()) {
      return [];
    }
    const md = Format.createMarkdown();

    md.addImage(Media.image({ data: image.toString('base64') }));
    if (options.caption) {
      md.addNewline().addText(options.caption);
    }
    const format = Format.create();

    format.addMarkdown(md);
    results = await send(withButtons(format, event, card, options.paging));
    reason = failure(results);
  }

  if (
    reason !== 'MEDIA_QUOTA_EXCEEDED' &&
    reason !== 'MESSAGE_COMBINATION_UNSUPPORTED' &&
    reason !== 'MEDIA_TOO_LARGE' &&
    reason !== 'MEDIA_USAGE_UNSUPPORTED'
  ) {
    return results;
  }
  if (options.stillValid && !options.stillValid()) {
    return [];
  }

  // 两种组合都不可用时，将翻页指令和说明随原图一起发送。
  const paging = options.paging;
  const lines = [options.caption];

  if (card === 'calabash' && paging && paging.pages > 1) {
    if (paging.page > 1) {
      lines.push('上一页 /mc数据坞 ' + (paging.page - 1));
    }
    if (paging.page < paging.pages) {
      lines.push('下一页 /mc数据坞 ' + (paging.page + 1));
    }
  }

  return send(imageBody(image, lines.filter(Boolean).join('\n')));
}
