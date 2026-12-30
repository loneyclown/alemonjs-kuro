import { sendText } from '@src/model/cardReply';
import { addToken, deleteToken, getActiveUid } from '@src/model/db';
import { createEvent, EventsEnum } from 'alemonjs';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });
  const userId = event.UserKey;
  const text = e.MessageText;

  if (!event.name.startsWith('private.')) {
    await sendText(event, '请私聊机器人进行Token操作', 'credentials');

    return;
  }

  // 添加 token
  if (/添加/i.test(text)) {
    const tokenText = text.replace(/^(?:!|！|\/|#|＃)(?:库洛|kuro|mc|鸣潮)(?:添加)(?:token|Token|TOKEN|ck|CK)\s*/i, '').trim();

    if (!tokenText) {
      await sendText(event, '请输入Token\n格式: #mc添加token <token> 或 #mc添加token <token>,<did>', 'credentials');

      return;
    }

    let cookie = tokenText;
    let did = '';
    const normalized = tokenText.replace('，', ',');

    if (normalized.includes(',')) {
      const parts = normalized.split(',');

      cookie = parts[0].trim();
      did = parts[1]?.trim() ?? '';
    }

    if (did && ![32, 36, 40].includes(did.length)) {
      await sendText(event, 'DID位数不正确(需32/36/40位)，如无DID则不需要加逗号', 'credentials');

      return;
    }

    // 获取用户当前绑定的 uid
    const uid = await getActiveUid(userId);

    if (!uid) {
      await sendText(event, '请先绑定特征码: #mc绑定123456789', 'credentials');

      return;
    }

    await addToken(userId, uid, cookie, did);
    await sendText(event, `Token添加成功 (UID: ${uid})`, 'account');

    return;
  }

  // 删除 token
  if (/删除/i.test(text)) {
    const uidMatch = text.match(/(\d{9})/);

    if (!uidMatch) {
      await sendText(event, '请指定特征码: #mc删除token123456789', 'credentials');

      return;
    }

    const deleted = await deleteToken(uidMatch[1], userId);

    await sendText(event, deleted ? `UID ${uidMatch[1]} 的Token已删除` : '你未保存该UID的Token', 'credentials');

    return;
  }

  // 暂停状态查询；即使绕过路由直接调用，也不再读取凭据。
  if (/获取/i.test(text)) {
    await sendText(event, 'Token状态查询已停用，账号绑定请使用 #mc查看', 'credentials');

    return;
  }

  await sendText(event, 'Token指令:\n#mc添加token <token>\n#mc删除token <uid>', 'credentials');
};
