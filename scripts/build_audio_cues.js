const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "month-app.js"), "utf8");

function readConst(name) {
  const marker = `const ${name} =`;
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) throw new Error(`Could not find ${marker}`);
  const valueOffset = markerIndex + marker.length;
  const relativeStart = source.slice(valueOffset).search(/[\[{]/);
  const start = relativeStart < 0 ? -1 : valueOffset + relativeStart;
  if (start < 0) throw new Error(`Could not find value for ${name}`);
  const opening = source[start];
  const closing = opening === "[" ? "]" : "}";
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === opening) depth += 1;
    if (char === closing) depth -= 1;
    if (depth === 0) return vm.runInNewContext(`(${source.slice(start, index + 1)})`);
  }
  throw new Error(`Unterminated value for ${name}`);
}

const monthPlan = readConst("monthPlan");
const chapterOneGames = readConst("chapterOneGames");
const chapterOneExtensions = readConst("chapterOneExtensions");
const distractorBank = readConst("distractorBank");
const cues = [];
const seenText = new Set();

function add(id, text) {
  if (!text || seenText.has(text)) return;
  seenText.add(text);
  cues.push({ id, text });
}

function unique(items) { return [...new Set(items)]; }

function dueReviewChars(dayNumber, limit = 2) {
  const dueDays = [1, 3, 7, 14].map(gap => dayNumber - gap).filter(day => day > 0);
  return unique(dueDays.flatMap(day => monthPlan[day - 1].chars)).slice(0, limit);
}

function reviewDayChars(dayNumber) {
  const recent = monthPlan.slice(Math.max(0, dayNumber - 5), dayNumber - 1).flatMap(day => day.chars);
  const older = dueReviewChars(dayNumber, 8);
  return unique([...recent, ...older]).filter((_, index) => index % 2 === (dayNumber / 5) % 2).slice(0, 6);
}

for (const day of monthPlan) {
  const prefix = `day${String(day.day).padStart(2, "0")}`;
  const introPrompt = day.review ? (day.day <= 5 ? "今天玩综合复习游戏" : "今天不学新字，只和老朋友闯关") : `今天认识：${day.chars.join("、")}`;
  add(`${prefix}-intro`, day.story);
  add(`${prefix}-intro-replay`, `${day.story} ${introPrompt}`);

  if (chapterOneGames[day.day]) {
    const game = chapterOneGames[day.day];
    const extension = chapterOneExtensions[day.day];
    add(`${prefix}-game`, game.instruction);
    add(`${prefix}-story`, `${extension.idiom}。${extension.panels[0]}`);
    add(`${prefix}-story-full`, `${extension.idiom}。${extension.panels.join("")}`);
    extension.panels.forEach((panel, index) => add(`${prefix}-story-panel-${index + 1}`, panel));
    add(`${prefix}-focus`, extension.focus.map(char => `这个字是，${char}。`).join(" "));
    add(`${prefix}-pattern`, "观察顺序，找一找下一个是什么。");
    add(`${prefix}-drawing`, extension.draw);
  } else {
    const reviewChars = day.review ? reviewDayChars(day.day) : dueReviewChars(day.day, 2).filter(char => !day.chars.includes(char));
    const activeTargets = day.review ? reviewChars : unique([...reviewChars, ...day.chars]);
    for (const target of activeTargets) {
      const isNew = day.chars.includes(target);
      const text = isNew ? `听清楚它的名字，再把“${target}”找出来。` : `还记得“${target}”吗？换个地方再认一次。`;
      add(`${prefix}-word-${target}`, `${text} 请找到：${target}`);
      add(`word-${target}-replay`, `请找到，${target}。这个字是，${target}。`);
      add(`word-${target}-success`, `找到了！这是${target}。`);
      add(`word-${target}-retry`, `这个字宝宝躲得真好。我们再听一次，${target}。`);
    }
    const sequence = (day.review ? activeTargets : day.chars).slice(0, 3);
    add(`${prefix}-recipe`, `听清楚：${sequence.join("，然后")}。按顺序点出来。`);
  }

  const rewardText = day.review
    ? (day.day <= 5 ? "恐龙餐厅的综合游戏完成！" : "老朋友都认出来了，今天的复习闯关完成！")
    : `今天的新字宝宝是：${day.chars.join("、")}。`;
  add(`${prefix}-reward`, rewardText);
}

[
  ["common-pattern-success", "找对了！规律接上啦！"],
  ["common-pattern-retry", "再看看前面的顺序。"],
  ["common-drawing-done", "画得真有想象力！"],
  ["common-continue", "对啦，接着来！"],
  ["common-command-complete", "秘令完成！"],
  ["common-ready", "准备好了吗？我们继续闯关！"],
  ["common-cry", "呜呜，难过的时候，哭一会儿也没关系。"],
  ["common-angry", "哼！先深呼吸一下，再想想办法。"],
  ["common-laugh", "哈哈哈哈，今天真开心！"],
].forEach(([id, text]) => add(id, text));

const output = path.join(__dirname, "audio-cues.json");
fs.writeFileSync(output, `${JSON.stringify(cues, null, 2)}\n`, "utf8");
console.log(`wrote ${path.relative(root, output)} (${cues.length} unique cues)`);
