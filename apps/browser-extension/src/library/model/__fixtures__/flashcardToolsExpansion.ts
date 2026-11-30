/**
 * @file flashcardToolsExpansion.ts
 * @description 工具与维修用品分类 32 张卡片的精确测试数据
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

export const toolsExpansion = [
  ["hammer", i("tools-hammer"), B.orange],
  ["mallet", i("tools-mallet"), B.gray],
  ["screwdriver", i("tools-screwdriver"), B.yellow],
  ["wrench", i("tools-wrench"), B.blue],
  ["pliers", i("tools-pliers"), B.pink],
  ["wire cutters", i("tools-wire-cutters"), B.cyan],
  ["saw", i("tools-saw"), B.brown],
  ["hacksaw", i("tools-hacksaw"), B.gray],
  ["drill", i("tools-drill"), B.yellow],
  ["drill bit", i("tools-drill-bit"), B.blue],
  ["nail", i("tools-nail"), B.gray],
  ["screw", i("tools-screw"), B.orange],
  ["bolt", i("tools-bolt"), B.blue],
  ["nut", i("tools-nut"), B.purple],
  ["toolbox", i("tools-toolbox"), B.pink],
  ["tape measure", i("tools-tape-measure"), B.yellow],
  ["level", i("tools-level"), B.green],
  ["utility knife", i("tools-utility-knife"), B.orange],
  ["chisel", i("tools-chisel"), B.brown],
  ["file", i("tools-file"), B.gray],
  ["sandpaper", i("tools-sandpaper"), B.brown],
  ["clamp", i("tools-clamp"), B.purple],
  ["vise", i("tools-vise"), B.blue],
  ["axe", i("tools-axe"), B.orange],
  ["shovel", i("tools-shovel"), B.green],
  ["ladder", i("tools-ladder"), B.yellow],
  ["paintbrush", i("tools-paintbrush"), B.pink],
  ["paint roller", i("tools-paint-roller"), B.cyan],
  ["crowbar", i("tools-crowbar"), B.pink],
  ["hex key", i("tools-hex-key"), B.purple],
  ["workbench", i("tools-workbench"), B.brown],
  ["duct tape", i("tools-duct-tape"), B.gray],
] satisfies readonly ExpansionEntry[];
