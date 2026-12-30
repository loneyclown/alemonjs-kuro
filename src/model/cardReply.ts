import { Format, useMessage, type EventsEnum } from 'alemonjs';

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

export function createCard(event: Pick<EventsEnum, 'Platform' | 'name'>, image: Buffer, card: Card) {
  const format = Format.create();

  format.addImage(image);
  if (event.Platform !== 'qq-bot') {
    return format;
  }

  const group = Format.createButtonGroup();
  const rows: Action[][] = navigation[card].map(row => [...row]);

  // 登录只在私聊提供，按钮数据不拼接消息原文或登录链接。
  if (card === 'help' && event.name.startsWith('private.')) {
    rows.push(['登录', '我的账号']);
  }
  for (const [index, row] of rows.entries()) {
    group.addRow();
    for (const action of row) {
      group.addButton(action, '#mc' + (commands[action] ?? action), {
        type: 'command',
        autoEnter: true,
        commandTarget: false,
        style: index === 0 ? 'blue' : 'gray'
      });
    }
  }

  return format.addButtonGroup(group);
}

export async function sendCard(event: EventsEnum, image: Buffer, card: Card) {
  const [message] = useMessage(event);

  await message.send({ format: createCard(event, image, card), replyId: event.MessageId });
}
