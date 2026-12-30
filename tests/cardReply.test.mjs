import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import test, { after } from 'node:test';
import { getConfig, ResultCode } from 'alemonjs';
import { calabashPage } from '../lib/img/views/CalabashCard.js';
import { createTestApp } from 'alemonjs/testing';
import { createCard, createText, sendCard } from '../lib/model/cardReply.js';
import router from '../lib/response/router.js';

// QQ 适配器读取配置时会启动文件监听。
after(() => getConfig().dispose());
const adapter = await import(new URL('./sends.js', import.meta.resolve('@alemonjs/qq-bot')).href);
const image = await QRCode.toBuffer('kuro-card-test');
const resource = botId => ({
  kind: 'media-resource',
  type: 'image',
  id: 'image-1',
  reference: 'qqbot-media://image/v1/token',
  owner: { platform: 'qq-bot', botId },
  usage: 'markdown',
  expiration: { mode: 'sliding', windowSeconds: 7776000 }
});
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
      const caption = card === 'login' ? '打开专属登录页，完成验证。\nhttps://login.example.com/kuro/login/test\n请勿转发。' : undefined;
      const format = createCard(event, image, card, { caption });
      await route(client, event, format.value, { replyId: event.MessageId });
      assert.equal(bodies.length, 1, card);
      const [body] = bodies;
      assert.equal(body.msg_type, 7);
      if (caption) assert.equal(body.content, caption);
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
      assert.ok(commands.includes(card === 'help' ? '/mc更多帮助' : '/mc帮助'));
      assert.equal(commands.includes('/mc登录'), privateChat && card === 'help');
      if (card === 'login') assert.deepEqual(commands, ['/mc查看', '/mc帮助']);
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

async function submit(event, format) {
  const bodies = [];
  const post = async (_, body) => {
    bodies.push(body);
    return { id: 'mock-message' };
  };
  const upload = async () => ({ file_info: 'mock-image' });
  const route = event.name.startsWith('private.') ? adapter.C2C_MESSAGE_CREATE : adapter.GROUP_AT_MESSAGE_CREATE;
  await route({ groupOpenMessages: post, usersOpenMessages: post, postRichMediaByUser: upload, postRichMediaByGroup: upload }, event, format.value, {
    replyId: event.MessageId
  });
  assert.equal(bodies.length, 1);
  const body = bodies[0];
  const actions = body.keyboard.content.rows.flatMap(row => row.buttons.map(button => button.action.data));
  for (const command of actions)
    assert.ok(
      router.current[0].children.some(route => route.regular.test(command)),
      command
    );
  return { body, actions };
}

const groupEvent = { Platform: 'qq-bot', name: 'message.create', UserId: 'alice', ChannelId: 'room', MessageId: 'source' };

test('QQ 文本与快捷按钮同条，群聊不暴露登录入口', async () => {
  for (const name of ['private.message.create', 'message.create']) {
    const event = { ...groupEvent, name };
    for (const card of ['credentials', 'account', 'profile', 'signed', 'refresh', 'announce', 'login']) {
      const text = '结果通知\n第二行';
      const { body, actions } = await submit(event, createText(event, text, card));
      assert.equal(body.content ?? body.markdown?.content, text);
      assert.equal(actions.includes('/mc登录'), name.startsWith('private.') && ['credentials', 'profile'].includes(card));
      assert.ok(actions.length);
      if (card === 'signed') assert.ok(actions.includes('/mc签到日历'));
      if (card === 'refresh') assert.ok(actions.includes('/mc练度'));
    }
  }
});

test('数据坞翻页跟随卡片的有效条数和截断后的页码', async () => {
  const locked = calabashPage({ uid: '123456789', calabash: { isUnlock: false, phantomList: Array(31).fill({ phantom: { name: '未解锁' } }) }, page: 2 });
  assert.equal(locked.pages, 1);
  for (const [count, page, expected] of [
    [0, 1, []],
    [30, 1, []],
    [31, 1, [2]],
    [61, 2, [1, 3]],
    [61, 3, [2]],
    [61, 999, [2]]
  ]) {
    const phantomList = [null, ...Array.from({ length: count }, () => ({ phantom: { name: '声骸' } }))];
    const paging = calabashPage({ uid: '123456789', calabash: { phantomList }, page });
    const { actions } = await submit(groupEvent, createCard(groupEvent, image, 'calabash', { paging }));
    assert.deepEqual(
      actions.filter(command => command.startsWith('/mc数据坞')),
      expected.map(n => '/mc数据坞 ' + n)
    );
  }
});

test('QQ 素材超额只发一条图文，下一条立即重试组合，不跨群或私聊拆发', async t => {
  const app = createTestApp();
  t.after(() => app.dispose());
  const ok = data => [{ code: ResultCode.Ok, message: 'ok', data }];
  const bodies = [];
  let uploads = 0;
  let privateChat = true;
  app.actions.on('media.resource.capabilities', () =>
    ok({
      usages: { message: { available: true }, markdown: { available: true, compatibleWith: ['message'] } },
      combinations: {
        text: { buttonGroup: false },
        image: { buttonGroup: false, markdown: false },
        markdown: { buttonGroup: true },
        buttonGroup: { placement: 'markdown' }
      }
    })
  );
  app.actions.on('media.resource.resolve', request => {
    uploads++;
    assert.equal(request.payload.params.usage, 'markdown');
    if (uploads === 2) return [{ code: ResultCode.Fail, message: 'quota', data: { err_code: 40035007 } }];
    if (uploads > 2) return ok(resource('quota-a'));
    return [
      { code: ResultCode.Fail, message: '请求失败', data: { code: 40035007 }, media: { stage: 'prepare', reason: 'MEDIA_QUOTA_EXCEEDED', resources: [] } }
    ];
  });
  const post = async (_, body) => {
    bodies.push(body);
    return { id: 'ok' };
  };
  const upload = async () => ({ file_info: 'normal-image' });
  const client = { postRichMediaByGroup: upload, postRichMediaByUser: upload, groupOpenMessages: post, usersOpenMessages: post };
  app.actions.on('message.send', request => {
    const { format, replyId } = request.payload.params;
    return (privateChat ? adapter.C2C_MESSAGE_CREATE : adapter.GROUP_AT_MESSAGE_CREATE)(client, groupEvent, format, { replyId });
  });
  const caption = '帮助说明';
  async function run(botId) {
    const base = { platform: 'qq-bot', botId, userId: 'u' };
    const event = privateChat ? app.events.privateMessage(base) : app.events.groupMessage({ ...base, groupId: 'g' });
    const result = await app.runHandler(
      e => (privateChat ? sendCard(e, image, 'help', { caption }) : sendCard(e, image, 'calabash', { paging: { page: 2, pages: 3 } })),
      event
    );
    if (result.errors.length) throw result.errors[0];
  }
  await run('quota-a');
  assert.equal(uploads, 1);
  assert.equal(bodies.length, 1);
  assert.equal(bodies[0].media.file_info, 'normal-image');
  assert.ok(bodies[0].content.startsWith(caption + '\n'));
  assert.match(bodies[0].content, /\/mc更多帮助/);
  assert.match(bodies[0].content, /\/mc登录/);
  assert.equal(bodies[0].msg_type, 7);
  privateChat = false;
  await run('quota-a');
  assert.equal(uploads, 2);
  assert.equal(bodies.length, 2);
  assert.equal(bodies[1].media.file_info, 'normal-image');
  assert.equal(bodies[1].content, '/mc数据坞 1\n/mc数据坞 3\n/mc练度\n/mc探索度\n/mc帮助');
  await run('quota-a');
  privateChat = true;
  await run('quota-a');
  assert.equal(bodies.length, 4);
  for (const body of bodies.slice(2)) {
    assert.equal(body.msg_type, 2);
    assert.match(body.markdown.content, /qqbot-media/);
    assert.ok(body.keyboard.content.rows.length);
  }
  assert.deepEqual(
    bodies[2].keyboard.content.rows[0].buttons.map(b => b.action.data),
    ['/mc数据坞 1', '/mc数据坞 3']
  );
  assert.ok(bodies[3].markdown.content.includes(caption));
});

test('发送阶段超时没有明确拒绝，不重发图片或补发按钮', async t => {
  const app = createTestApp();
  t.after(() => app.dispose());
  const event = app.events.groupMessage({ platform: 'qq-bot', botId: 'timeout', groupId: 'group' });
  let attempts = 0;
  app.actions.on('media.resource.resolve', () => [{ code: ResultCode.Ok, message: 'ok', data: resource('timeout') }]);
  app.actions.on('media.resource.capabilities', () => [
    { code: ResultCode.Ok, message: 'ok', data: { usages: { message: { available: true } }, combinations: { image: { buttonGroup: true } } } }
  ]);
  app.actions.on('message.send', () => {
    attempts++;
    return [{ code: ResultCode.Fail, message: 'timeout', data: null, media: { stage: 'send', resources: [] } }];
  });
  const result = await app.runHandler(e => sendCard(e, image, 'help'), event);
  if (result.errors.length) throw result.errors[0];
  assert.equal(attempts, 1);
  assert.equal(result.value[0].message, 'timeout');
});

test('登录码仅用临时附件，上传时会话被替换则不发送', async t => {
  const app = createTestApp();
  t.after(() => app.dispose());
  const event = app.events.privateMessage({ platform: 'qq-bot', botId: 'login', userId: 'u' });
  let active = true;
  let uploads = 0;
  app.actions.on('media.resource.upload', ({ payload }) => {
    assert.equal(payload.params.usage, 'message');
    uploads++;
    active = false;
    return [{ code: ResultCode.Ok, data: { ...resource('login'), usage: 'message' } }];
  });
  const result = await app.runHandler(e => sendCard(e, image, 'login', { caption: '专属链接', stillValid: () => active }), event);
  assert.deepEqual(result.errors, []);
  assert.equal(uploads, 1);
  assert.deepEqual(result.value, []);
  assert.ok(!result.actions.some(a => a.name === 'message.send' || a.name === 'media.resource.resolve'));
});

test('非 QQ 登录卡片明确上传失败仍保留登录说明', async t => {
  const app = createTestApp();
  t.after(() => app.dispose());
  const event = app.events.privateMessage({ platform: 'onebot', botId: 'local', userId: 'u' });
  const calls = [];
  app.actions.on('message.send', ({ payload }) => {
    calls.push(payload.params.format);
    return calls.length === 1 ? [{ code: ResultCode.Fail, message: '媒体上传失败' }] : [{ code: ResultCode.Ok }];
  });
  const result = await app.runHandler(e => sendCard(e, image, 'login', { caption: '登录说明' }), event);
  assert.deepEqual(result.errors, []);
  assert.equal(calls.length, 2);
  assert.deepEqual(
    calls[1].map(item => item.type),
    ['Text']
  );
  assert.equal(calls[1][0].value, '登录说明');
});
