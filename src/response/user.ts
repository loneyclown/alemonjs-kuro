import { sendText } from '@src/model/cardReply';
import { bindUid, switchUid, unbindUid, viewUids } from '@src/model/db';
import { createEvent, EventsEnum } from 'alemonjs';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });
  const userId = event.UserKey;
  const text = e.MessageText;

  try {
    let result = '';

    // 绑定特征码
    const bindMatch = text.match(/绑定(?:特征码|uid)?\s*(\d+)/i);

    if (bindMatch) {
      result = await bindUid(userId, bindMatch[1]);
      await sendText(event, `${result}`, 'account');

      return;
    }

    // 切换特征码
    const switchMatch = text.match(/切换(?:特征码|uid)?\s*(\d+)/i);

    if (switchMatch) {
      result = await switchUid(userId, switchMatch[1]);
      await sendText(event, `${result}`, 'account');

      return;
    }

    // 解绑/删除特征码
    const unbindMatch = text.match(/(?:解绑|删除)(?:特征码|uid)?\s*(\d+)/i);

    if (unbindMatch) {
      result = await unbindUid(userId, unbindMatch[1]);
      await sendText(event, `${result}`, 'account');

      return;
    }

    // 查看/我的特征码
    if (/(?:查看|我的)(?:特征码|uid)?/i.test(text)) {
      result = await viewUids(userId);
      await sendText(event, `${result}`, 'profile');

      return;
    }

    // 默认提示
    await sendText(event, '绑定指令用法:\n#mc绑定123456789\n#mc切换123456789\n#mc解绑123456789\n#mc查看', 'account');
  } catch (err) {
    await sendText(event, `绑定操作出错: ${err instanceof Error ? err.message : String(err)}`, 'account');
  }
};
