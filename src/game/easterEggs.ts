/** 游戏里的彩蛋清单：电脑「彩蛋」页面据此显示已发现 / 未发现状态 */
export interface EasterEggDefinition {
  id: string;
  name: string;
  /** 未发现时给出的提示 */
  hint: string;
  /** 发现后的说明 */
  detail: string;
}

export const EASTER_EGGS: readonly EasterEggDefinition[] = [
  {
    id: 'cat',
    name: '观测站的猫',
    hint: '夜里到户外，留意小屋台阶边，或者用双筒镜找找。',
    detail: '一只常驻观测站的猫，喜欢蹲在台阶边仰头看星星；走近会溜走，过一会儿又回来。',
  },
  {
    id: 'tape',
    name: '1998 年的磁带',
    hint: '装备间的小桌上除了观测笔记，还有一台旧录音机。',
    detail: '按下播放键，能听到 1998 年 11 月 14 日的一段观测记录，磁带背面还写着一行铅笔字。',
  },
  {
    id: 'green-flash',
    name: '绿色闪光',
    hint: '天气晴朗的日落或日出时分，盯着太阳贴近地平线的边缘。',
    detail: '太阳贴近地平线的一瞬间闪出一抹翠绿，是大气折射造成的罕见现象。',
  },
  {
    id: 'moonbow',
    name: '月虹',
    hint: '有月亮的夜里，薄云飘过时朝月亮相反的方向看看。',
    detail: '月光穿过薄云里的水滴，在反月方向形成一道很淡的彩色弧线。',
  },
  {
    id: 'steve',
    name: 'STEVE 光弧',
    hint: '深夜抬头看看北方的天空。',
    detail: '一种罕见的紫红色光弧，下方还挂着绿色光柱，看起来像极光，成因却不同。',
  },
  {
    id: 'midautumn',
    name: '中秋玉兔',
    hint: '中秋节那天晚上，用望远镜看看月亮。',
    detail: '月面旁浮现出一只淡淡的玉兔剪影，像是月亮也在过节。',
  },
  {
    id: 'halloween',
    name: '万圣节南瓜灯',
    hint: '10 月 31 日夜里到户外小屋门口看看。',
    detail: '小屋门口多了一只发着橙光的南瓜灯，给观测站添了点节日气氛。',
  },
  {
    id: '42',
    name: '宇宙终极答案',
    hint: '多拍几张星空照片，也许某个数字会提醒你。',
    detail: '累计拍下 42 张照片后触发的彩蛋，还附带了 ¥42 的小奖励。',
  },
  {
    id: 'starlink',
    name: '星链小火车',
    hint: '深夜留意划过夜空的一串亮点。',
    detail: '一串星链卫星排着队经过，像一列发光的小火车。',
  },
  {
    id: 'aircraft',
    name: '夜航飞机',
    hint: '夜里有节奏地闪烁的红光，不一定是星星。',
    detail: '一架夜航飞机闪着航行灯慢慢穿过夜空。',
  },
  {
    id: 'owl',
    name: '猫头鹰',
    hint: '夜里安静的时候仔细听听远处。',
    detail: '远处传来猫头鹰低沉的“咕—咕”声。',
  },
];
