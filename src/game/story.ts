/** 旧磁带主线：五条线索串起 1998 年观测点留下的一段往事。 */

export interface TapeClue {
  id: string;
  title: string;
  /** 未解锁时显示的提示 */
  hint: string;
  /** 解锁后显示的正文 */
  text: string;
}

export const TAPE_CLUES: readonly TapeClue[] = [
  {
    id: 'tape-a',
    title: 'A 面留言',
    hint: '回装备间，播放桌上的那盘 1998 年旧磁带。',
    text:
      '1998 年 11 月 14 日夜里，西北方出现一个不闪的亮点，速度比卫星慢，持续了将近四十秒。' +
      '磁带背面用铅笔写着：『下次再见到它，记得记下来。』',
  },
  {
    id: 'camp',
    title: '营地木箱',
    hint: '开电车去周边露营地，在营地扎营。',
    text:
      '营地木箱里压着半张手绘星图，背面写着：『它总在西北方树线附近出现，每隔一段时间回来一次。' +
      '守到后半夜，别眨眼。』',
  },
  {
    id: 'tea',
    title: '篝火与热茶',
    hint: '在营地篝火旁煮一壶热茶。',
    text:
      '茶壶底刻着观测社的旧徽记，旁边还有一行小字：『它会带着一道很长的亮尾划过，像一颗迟到的流星。』',
  },
  {
    id: 'fireball',
    title: '火流星底片',
    hint: '用相机拍下一张带火流星的星空照片。',
    text:
      '照片里火流星划过的方向，正对着 1998 年记录里的西北方。底片背面写着：' +
      '『原来那不是卫星，是一颗迟到了二十多年的流星。』',
  },
  {
    id: 'ending',
    title: 'B 面真相',
    hint: '集齐前四条线索后，回装备间重新播放旧磁带。',
    text:
      '磁带 B 面录着老社长的声音：『如果后来有人听见这盘带子，替我们把那晚的愿望许完吧。' +
      '观测点会一直留着一盏灯。』',
  },
];

export function tapeClueById(id: string): TapeClue | undefined {
  return TAPE_CLUES.find((clue) => clue.id === id);
}

/** 主线完成需要的四条前置线索 */
export const TAPE_REQUIRED_CLUES = ['tape-a', 'camp', 'tea', 'fireball'] as const;

export const TAPE_ENDING_REWARD = 8_888;
