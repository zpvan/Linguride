/**
 * @file flashcardBodyExpansion.ts
 * @description 身体部位分类 32 张卡片的精确测试数据
 */

import type { ExpansionEntry } from "./flashcardExpansionTypes";

const B = {
  blue: ["#e2f4ff", "#b9dcf5"], orange: ["#fff0e1", "#ffcfbf"],
  green: ["#e5f8ed", "#bce6cc"], purple: ["#f0e6ff", "#d6c1f5"],
  pink: ["#fff0f5", "#f6c9da"], yellow: ["#fff8d9", "#f3e2a4"],
  cyan: ["#e0f7fa", "#b2ebf2"], gray: ["#f0f0f5", "#d5d5e2"],
  brown: ["#f3eadf", "#dfc3a5"],
} as const;
const i = (cardId: string): ExpansionEntry[1] => ({ kind: "illustration", illustration: cardId });

export const bodyExpansion = [
  ["head", i("body-head"), B.orange],
  ["face", i("body-face"), B.pink],
  ["hair", i("body-hair"), B.brown],
  ["forehead", i("body-forehead"), B.yellow],
  ["eyebrow", i("body-eyebrow"), B.brown],
  ["eye", i("body-eye"), B.blue],
  ["ear", i("body-ear"), B.orange],
  ["nose", i("body-nose"), B.pink],
  ["cheek", i("body-cheek"), B.pink],
  ["mouth", i("body-mouth"), B.pink],
  ["lips", i("body-lips"), B.pink],
  ["tooth", i("body-tooth"), B.gray],
  ["tongue", i("body-tongue"), B.pink],
  ["chin", i("body-chin"), B.orange],
  ["neck", i("body-neck"), B.yellow],
  ["shoulder", i("body-shoulder"), B.purple],
  ["arm", i("body-arm"), B.orange],
  ["elbow", i("body-elbow"), B.yellow],
  ["wrist", i("body-wrist"), B.cyan],
  ["hand", i("body-hand"), B.pink],
  ["palm", i("body-palm"), B.orange],
  ["finger", i("body-finger"), B.yellow],
  ["thumb", i("body-thumb"), B.green],
  ["toe", i("body-toe"), B.pink],
  ["chest", i("body-chest"), B.purple],
  ["stomach", i("body-stomach"), B.orange],
  ["back", i("body-back"), B.brown],
  ["waist", i("body-waist"), B.purple],
  ["leg", i("body-leg"), B.orange],
  ["knee", i("body-knee"), B.yellow],
  ["ankle", i("body-ankle"), B.cyan],
  ["foot", i("body-foot"), B.green],
] satisfies readonly ExpansionEntry[];
