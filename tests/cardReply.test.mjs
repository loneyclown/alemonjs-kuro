import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import test, { after } from 'node:test';
import { getConfig } from 'alemonjs';
import { createCard } from '../lib/model/cardReply.js';
import router from '../lib/response/router.js';

// QQ 适配器读取配置时会启动文件监听。
after(() => getConfig().dispose());
const adapter = await import(new URL('./sends.js', import.meta.resolve('@alemonjs/qq-bot')).href);
const image = await QRCode.toBuffer('kuro-card-test');
const cards = ['help', 'more', 'stamina', 'charlist', 'chardetail', 'explore', 'sign', 'coin', 'period', 'tower', 'matrix', 'calabash', 'announce', 'pool'];

for (const privateChat of [false, true]) {
  test(`QQ ${privateChat ? '私聊' : '群聊'}每张卡片只发一条包含图片和可用指令的消息`, async () => {
    const route = privateChat ? adapter.C2C_MESSAGE_CREATE : adapter.GROUP_AT_MESSAGE_CREATE;
    const event = {
      Platform: 'qq-bot',
      name: privateChat ? 'private.message.create' : 'message.create',
      UserId: 'alice',
      ChannelId: 'room',
      MessageId: 'source'
    };
    for (const card of privateChat ? [...cards, 'login'] : cards) {
      const bodies = [];
      const upload = async () => ({ file_info: 'mock-image' });
      const post = async (_, body) => {
        bodies.push(body);
        return { id: 'mock-message' };
      };
      const client = privateChat ? { postRichMediaByUser: upload, usersOpenMessages: post } : { postRichMediaByGroup: upload, groupOpenMessages: post };
      const format = createCard(event, image, card);
      await route(client, event, format.value, { replyId: event.MessageId });
      assert.equal(bodies.length, 1, card);
      const [body] = bodies;
      assert.equal(body.msg_type, 7);
      assert.equal(body.msg_id, event.MessageId);
      assert.equal(body.media.file_info, 'mock-image');
      const actions = body.keyboard.content.rows.flatMap(row => row.buttons.map(button => button.action));
      assert.ok(actions.length > 0);
      for (const action of actions) {
        assert.equal(action.type, 2);
        assert.equal(action.enter, true);
        assert.ok(
          router.current[0].children.some(route => route.regular.test(action.data)),
          action.data
        );
      }
      const commands = actions.map(action => action.data);
      assert.ok(commands.includes(card === 'help' ? '#mc更多帮助' : '#mc帮助'));
      assert.equal(commands.includes('#mc登录'), privateChat && card === 'help');
      if (card === 'login') assert.deepEqual(commands, ['#mc查看', '#mc帮助']);
    }
  });
}

test('其他平台保留单张图片', () => {
  const format = createCard({ Platform: 'onebot', name: 'message.create' }, image, 'help');
  assert.deepEqual(
    format.value.map(item => item.type),
    ['Image']
  );
});
