import { Format, ResultCode, useMedia, type MediaResource, useMessage, type EventsEnum } from 'alemonjs';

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

function cardActions(event: ReplyEvent, card: Card, paging?: Pagination) {
  const rows: Action[][] = navigation[card].map(row => [...row]);

  if (event.name.startsWith('private.')) {
    if (card === 'help') {
      rows.push(['登录', '我的账号']);
    } else if (card === 'credentials' || card === 'profile') {
      rows[0].unshift('登录');
    }
  }
  const buttons: [string, string][][] = rows.map(row => row.map(action => [action, commands[action] ?? action]));

  if (card === 'calabash' && paging && paging.pages > 1) {
    const pages: [string, string][] = [];

    if (paging.page > 1) {
      pages.push(['上一页', '数据坞 ' + (paging.page - 1)]);
    }
    if (paging.page < paging.pages) {
      pages.push(['下一页', '数据坞 ' + (paging.page + 1)]);
    }
    buttons.unshift(pages);
  }

  return buttons;
}

function withButtons(format: Format, event: ReplyEvent, card: Card, paging?: Pagination) {
  if (event.Platform !== 'qq-bot') {
    return format;
  }

  const group = Format.createButtonGroup();
  const buttons = cardActions(event, card, paging);
  const layout: [string, string][][] = [];

  for (const row of buttons) {
    let width = 0;

    for (const item of row) {
      const size = Array.from(item[0]).length;

      if (!width || width + size > 8 || layout[layout.length - 1].length === 5) {
        layout.push([]);
        width = 0;
      }
      layout[layout.length - 1].push(item);
      width += size;
    }
  }
  if (layout.length > 5) {
    throw new RangeError('操作过多，请分页');
  }
  for (const [index, row] of layout.entries()) {
    group.addRow();
    for (const [label, command] of row) {
      group.addButton(label, '/mc' + command, {
        type: 'command',
        autoEnter: true,
        commandTarget: false,
        style: index === 0 ? 'blue' : 'gray'
      });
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

function imageBody(image: Buffer | MediaResource, caption?: string) {
  const format = Format.create();

  format.addImage(image);
  if (caption) {
    format.addText(caption);
  }

  return format;
}

export function createCard(event: ReplyEvent, image: Buffer | MediaResource, card: Card, options: CardOptions = {}) {
  return withButtons(imageBody(image, options.caption), event, card, options.paging);
}

export async function sendCard(event: EventsEnum, image: Buffer, card: Card, options: CardOptions = {}) {
  const [message] = useMessage(event);
  const replyId = event.MessageId;

  if (event.Platform !== 'qq-bot' && card !== 'login') {
    return message.send({ format: createCard(event, image, card, options), replyId });
  }

  // 仅在确认未投递时由插件尝试下一种格式。
  const send = (format: Format, strategy?: 'strict') => message.send({ format, replyId, strategy });
  const failure = (results: Awaited<ReturnType<typeof send>>) => {
    const result = results?.length === 1 ? results[0] : undefined;
    const media = result?.media;

    if (!result || result.code === ResultCode.Ok) {
      return;
    }
    if (result.message === '媒体上传失败') {
      return 'upload';
    }
    if (!media) {
      return;
    }
    if (media.stage === 'prepare') {
      // 旧宿主可能只保留 QQ 原始错误码。
      const raw = media.failure as { data?: { code?: number; err_code?: number } } | undefined;

      return raw?.data?.code === 40035007 || raw?.data?.err_code === 40035007 ? 'MEDIA_QUOTA_EXCEEDED' : (media.reason ?? 'prepare');
    }
    if ('rejectedBeforeDelivery' in media && media.rejectedBeforeDelivery === true) {
      return media.reason ?? 'rejected';
    }
  };

  if (options.stillValid && !options.stillValid()) {
    return [];
  }
  let picture: Buffer | MediaResource = image;

  if (event.Platform === 'qq-bot' && card === 'login') {
    // 登录码仅上传为当前会话的临时附件。
    const [media] = useMedia(event);
    const uploaded = await media.upload({ type: 'image', usage: 'message', data: image.toString('base64') }).catch(() => null);

    if (options.stillValid && !options.stillValid()) {
      return [];
    }
    if (uploaded?.code !== ResultCode.Ok || !uploaded.data) {
      return send(createText(event, options.caption ?? '二维码上传失败，请重新登录。', card));
    }
    picture = uploaded.data;
  }
  // QQ 自动策略在素材超额时会拆发按钮。按原生图文、Markdown、图文指令的顺序逐次尝试单条消息。
  const native = createCard(event, picture, card, options);
  let results = await send(native, event.Platform === 'qq-bot' ? 'strict' : undefined);
  let reason = failure(results);

  if (event.Platform === 'qq-bot' && card !== 'login' && reason === 'MESSAGE_COMBINATION_UNSUPPORTED') {
    if (options.stillValid && !options.stillValid()) {
      return results;
    }
    const part = native.value.find(item => item.type === 'Image');
    const markdown = Format.createMarkdown().addImage({ kind: 'media-source', type: 'image', source: { data: image.toString('base64') } }, part?.options);

    if (options.caption) {
      markdown.addNewline().addText(options.caption);
    }
    results = await send(withButtons(Format.create().addMarkdown(markdown), event, card, options.paging), 'strict');
    reason = failure(results);
  }

  if (!reason || (options.stillValid && !options.stillValid())) {
    return results;
  }

  // 组合受限时，保留原图和本页实际可用的指令。
  if (
    event.Platform === 'qq-bot' &&
    ['MEDIA_QUOTA_EXCEEDED', 'MESSAGE_COMBINATION_UNSUPPORTED', 'MEDIA_USAGE_UNSUPPORTED', 'MEDIA_TOO_LARGE'].includes(reason)
  ) {
    const commands = cardActions(event, card, options.paging)
      .flat()
      .map(([, cmd]) => '/mc' + cmd);

    results = await send(imageBody(picture, [options.caption, ...commands].filter(Boolean).join('\n')));
    if (!failure(results) || (options.stillValid && !options.stillValid())) {
      return results;
    }
  }
  const text = options.caption ?? '图片加载失败，请稍后重试。';
  const format = Format.create();

  format.addText(text);

  return send(withButtons(format, event, card, options.paging));
}
