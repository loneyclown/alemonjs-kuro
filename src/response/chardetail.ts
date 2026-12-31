import { sendCard, sendText } from '@src/model/cardReply';
import CharDetailCard from '@src/img/views/CharDetailCard';
import { apiBaseInfo, apiMineV2, apiRoleData, apiRoleDetail, getCookie } from '@src/model/api';
import { getActiveUid } from '@src/model/db';
import { findMatchingRoles } from '@src/model/roles';
import { createEvent, EventsEnum } from 'alemonjs';
import { renderComponentIsHtmlToBuffer } from '@src/model/renderCard';

export default async (e: EventsEnum) => {
  const event = createEvent({
    event: e,
    selects: ['private.message.create', 'message.create', 'interaction.create', 'private.interaction.create']
  });
  const userId = event.UserKey;

  // 提取角色名
  const charName = e.MessageText.replace(/^(?:!|！|\/|#|＃)(?:库洛|kuro|mc|鸣潮)(?:查询|卡片|kp|面板|面版|mb)\s*/, '').trim();

  if (!charName) {
    await sendText(event, '请输入角色名，如: /mc面板 今汐', 'chardetail');

    return;
  }

  const uid = await getActiveUid(userId);

  if (!uid) {
    await sendText(event, '请先绑定特征码: /mc绑定123456789', 'credentials');

    return;
  }

  const ckResult = await getCookie(uid, userId);

  if (!ckResult) {
    await sendText(event, '未添加Token或Token已失效\n请私聊发送 /mc登录 重新登录', 'credentials');

    return;
  }

  const { cookie } = ckResult;

  // 1. 获取角色列表，查找目标角色的 roleId
  const roleResp = await apiRoleData(uid, cookie, userId);

  if (!roleResp.success || !roleResp.data) {
    await sendText(event, `角色列表查询失败: ${roleResp.msg || '未知错误'}`, 'chardetail');

    return;
  }

  const roleList = roleResp.data.roleList || [];
  const candidates = findMatchingRoles(roleList, charName);

  if (candidates.length > 1) {
    await sendText(event, `[鸣潮]「${charName}」匹配到多个角色：${candidates.map(role => role.roleName).join('、')}\n请使用完整角色名查询。`, 'chardetail');

    return;
  }

  const target = candidates[0];

  if (!target) {
    const names = roleList.map(r => r.roleName).join('、');

    await sendText(event, `未找到角色「${charName}」\n已拥有: ${names || '无'}`, 'chardetail');

    return;
  }

  // 2. 获取角色详情
  const [detailResp, baseResp, mineResp] = await Promise.all([
    apiRoleDetail(uid, cookie, userId, target.roleId),
    apiBaseInfo(uid, cookie, userId),
    apiMineV2(cookie)
  ]);

  if (!detailResp.success || !detailResp.data) {
    await sendText(event, `角色详情查询失败: ${detailResp.msg || '未知错误'}\n提示: 请先在游戏内展示该角色的声骸数据`, 'chardetail');

    return;
  }

  // 3. 渲染详情卡片
  const img = await renderComponentIsHtmlToBuffer(CharDetailCard, {
    data: {
      uid,
      detail: detailResp.data,
      base: baseResp.data ?? undefined,
      headUrl: mineResp.data?.mine?.headUrl
    }
  });

  if (typeof img === 'boolean') {
    await sendText(event, '角色详情卡片渲染失败', 'chardetail');

    return;
  }

  await sendCard(event, img, 'chardetail');
};
