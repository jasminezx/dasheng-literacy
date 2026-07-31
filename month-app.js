// PROTOTYPE: 30-day, memory-only literacy journey. Reloading clears progress.
const variants = { A: "沉浸舞台", B: "亲子绘本", C: "积木工作台" };

const voiceProfiles = {
  dasheng: { label: "大圣活泼", rate: .94, pitch: 1.22, preferred: [/Yunxi/i, /Yunjian/i, /male/i] },
  gentle: { label: "温柔姐姐", rate: .82, pitch: 1.1, preferred: [/Xiaoxiao/i, /Xiaoyi/i, /Meijia/i, /female/i] },
  teacher: { label: "清晰老师", rate: .72, pitch: 1, preferred: [/Ting-Ting/i, /Chinese/i, /Mandarin/i] },
};

const monthPlan = [
  { day: 1, chapter: "恐龙餐厅", title: "厨房开不了门", story: "三角龙等着吃饭，厨房的字宝宝被风吹跑啦。", chars: ["水","火","米"], reward: "厨房积木" },
  { day: 2, chapter: "恐龙餐厅", title: "给恐龙分饭", story: "大恐龙和小恐龙都饿了，帮大圣分好食物。", chars: ["大","小","多"], reward: "恐龙饭桌" },
  { day: 3, chapter: "恐龙餐厅", title: "整理厨房货架", story: "货架乱成一团，把东西放到正确的位置。", chars: ["少","上","下"], reward: "百宝货架" },
  { day: 4, chapter: "恐龙餐厅", title: "招募餐厅帮手", story: "餐厅要开门了，我们还需要新的小帮手。", chars: ["人","口","手"], reward: "服务台" },
  { day: 5, chapter: "恐龙餐厅", title: "恐龙开业宴会", story: "餐厅正式开业，认出老朋友才能端出大餐。", chars: [], reward: "三角龙伙伴", review: true },

  { day: 6, chapter: "积木城", title: "追着太阳回家", story: "太阳要下山了，帮大圣找到花果山。", chars: ["日","月","山"], reward: "日月瞭望塔" },
  { day: 7, chapter: "积木城", title: "搭一座石头桥", story: "小河挡住去路，用身边的材料搭桥吧。", chars: ["木","石","土"], reward: "花果山小桥" },
  { day: 8, chapter: "积木城", title: "神秘的大门", story: "门里面藏着宝箱，门外面站着恐龙守卫。", chars: ["门","里","外"], reward: "云纹城门" },
  { day: 9, chapter: "积木城", title: "迷路的积木车", story: "告诉积木车方向，把宝物送到城中间。", chars: ["左","右","中"], reward: "方向路牌" },
  { day: 10, chapter: "积木城", title: "积木城亮灯啦", story: "认出城里的字宝宝，点亮每一座房子。", chars: [], reward: "积木城夜景", review: true },

  { day: 11, chapter: "恐龙救援队", title: "三个恐龙蛋", story: "数一数恐龙蛋，找到失踪的小宝宝。", chars: ["一","二","三"], reward: "恐龙蛋窝" },
  { day: 12, chapter: "恐龙救援队", title: "河边的脚印", story: "沿着四、五、六个脚印继续寻找。", chars: ["四","五","六"], reward: "脚印地图" },
  { day: 13, chapter: "恐龙救援队", title: "穿过数字山谷", story: "山谷的大门需要数字口令才能打开。", chars: ["七","八","九"], reward: "山谷钥匙" },
  { day: 14, chapter: "恐龙救援队", title: "快来救援", story: "倒数到十，带着恐龙安全离开山谷。", chars: ["十","来","去"], reward: "救援飞车" },
  { day: 15, chapter: "恐龙救援队", title: "恐龙宝宝回家", story: "完成救援队考验，把恐龙宝宝送回家。", chars: [], reward: "剑龙伙伴", review: true },

  { day: 16, chapter: "百变自然", title: "云朵飞上天", story: "大圣腾云驾雾，看看天和地之间有什么。", chars: ["天","地","云"], reward: "筋斗云驿站" },
  { day: 17, chapter: "百变自然", title: "天气变变变", story: "风来了，雨落了，雪花也来做客。", chars: ["风","雨","雪"], reward: "天气转盘" },
  { day: 18, chapter: "百变自然", title: "花果山果园", story: "给花草浇水，再摘下成熟的果子。", chars: ["花","草","果"], reward: "花果树" },
  { day: 19, chapter: "百变自然", title: "谁住在哪里", story: "小鸟、小鱼和虫虫找不到自己的家。", chars: ["鸟","鱼","虫"], reward: "自然小屋" },
  { day: 20, chapter: "百变自然", title: "自然观察大会", story: "大圣举办观察大会，认出自然里的老朋友。", chars: [], reward: "自然徽章", review: true },

  { day: 21, chapter: "大圣生活街", title: "爸爸妈妈来做客", story: "准备好礼物，欢迎爸爸妈妈来到花果山。", chars: ["爸","妈"], reward: "全家福相框" },
  { day: 22, chapter: "大圣生活街", title: "开车回家", story: "积木车装好了，沿着小路找到自己的家。", chars: ["家","车"], reward: "积木小车" },
  { day: 23, chapter: "大圣生活街", title: "街角小店", story: "沿着路走到小店，帮恐龙买生活用品。", chars: ["路","店"], reward: "花果山小店" },
  { day: 24, chapter: "大圣生活街", title: "穿什么出门", story: "天气凉了，选好衣服和鞋子再出门。", chars: ["衣","鞋"], reward: "百变衣柜" },
  { day: 25, chapter: "大圣生活街", title: "生活街游园会", story: "带家人逛遍生活街，认出沿途的汉字。", chars: [], reward: "生活街烟花", review: true },

  { day: 26, chapter: "彩虹庆典", title: "红黄灯笼", story: "给庆典挂上红色和黄色的灯笼。", chars: ["红","黄"], reward: "彩色灯笼" },
  { day: 27, chapter: "彩虹庆典", title: "蓝天白云", story: "为庆典画一幅蓝天白云的大画。", chars: ["蓝","白"], reward: "天空画板" },
  { day: 28, chapter: "彩虹庆典", title: "一起吃喝", story: "恐龙朋友都来了，准备好吃的和喝的。", chars: ["吃","喝"], reward: "庆典餐车" },
  { day: 29, chapter: "彩虹庆典", title: "打开庆典大门", story: "打开大门、关好宝箱，庆典就要开始啦。", chars: ["开","关"], reward: "彩虹大门" },
  { day: 30, chapter: "彩虹庆典", title: "花果山识字庆典", story: "一个月的字宝宝都来参加庆典，完成最后挑战。", chars: [], reward: "识字小英雄奖杯", review: true },
];

const dailyVisuals = [
  { motion:"cook", hue:42, icons:["💧","🔥","🍚"], words:["水","火","米"], caption:"厨房字宝宝动起来" },
  { motion:"size", hue:31, icons:["🦕","🍽️","🦖"], words:["小恐龙","饭桌","大恐龙"], caption:"给恐龙分一分" },
  { motion:"shelf", hue:53, icons:["📦","⬆️","⬇️"], words:["货箱","上面","下面"], caption:"整理高高低低的货架" },
  { motion:"helpers", hue:24, icons:["🧒","👄","✋"], words:["人","口","手"], caption:"餐厅帮手集合" },
  { motion:"feast", hue:8, icons:["🦕","🍲","🎉"], words:["恐龙","大餐","开业"], caption:"恐龙开业宴会" },
  { motion:"sunmoon", hue:202, icons:["☀️","🌙","⛰️"], words:["日","月","山"], caption:"日月飞过花果山" },
  { motion:"bridge", hue:118, icons:["🪵","🪨","🌉"], words:["木","石","桥"], caption:"一块一块搭好桥" },
  { motion:"door", hue:271, icons:["🚪","🧰","🦖"], words:["门","里面","外面"], caption:"神秘大门开一开" },
  { motion:"direction", hue:188, icons:["⬅️","🚗","➡️"], words:["左","积木车","右"], caption:"积木车找方向" },
  { motion:"lights", hue:232, icons:["🏠","💡","✨"], words:["房子","灯","亮起来"], caption:"点亮整座积木城" },
  { motion:"hatch", hue:46, icons:["🥚","🥚","🥚"], words:["一个蛋","两个蛋","三个蛋"], caption:"恐龙蛋要孵化啦" },
  { motion:"footsteps", hue:33, icons:["👣","👣","👣"], words:["四步","五步","六步"], caption:"跟着脚印向前走" },
  { motion:"numbers", hue:265, icons:["7️⃣","8️⃣","9️⃣"], words:["七","八","九"], caption:"数字山谷升起来" },
  { motion:"rescue", hue:4, icons:["🚨","🦕","🚙"], words:["警报","恐龙","救援车"], caption:"救援队快速出发" },
  { motion:"home", hue:142, icons:["🦕","🏠","❤️"], words:["恐龙","家","回家"], caption:"恐龙宝宝回家啦" },
  { motion:"clouds", hue:198, icons:["☁️","🐒","☁️"], words:["天","大圣","云"], caption:"筋斗云飞上天空" },
  { motion:"weather", hue:213, icons:["🌬️","🌧️","❄️"], words:["风","雨","雪"], caption:"天气变变变" },
  { motion:"garden", hue:105, icons:["🌱","🌸","🍎"], words:["草","花","果"], caption:"花果山慢慢长大" },
  { motion:"habitats", hue:184, icons:["🐦","🐟","🐛"], words:["鸟","鱼","虫"], caption:"小动物寻找自己的家" },
  { motion:"observe", hue:128, icons:["🔍","🌿","🏅"], words:["观察","自然","徽章"], caption:"自然观察大会" },
  { motion:"family", hue:340, icons:["👨","🎁","👩"], words:["爸爸","礼物","妈妈"], caption:"爸爸妈妈来做客" },
  { motion:"carhome", hue:199, icons:["🏠","🚗","🛣️"], words:["家","车","路"], caption:"积木车开回家" },
  { motion:"shop", hue:38, icons:["🛣️","🏪","🛍️"], words:["路","店","买东西"], caption:"街角小店开门啦" },
  { motion:"dress", hue:285, icons:["👕","🪞","👟"], words:["衣服","镜子","鞋子"], caption:"照照镜子再出门" },
  { motion:"parade", hue:19, icons:["🎠","🏘️","🎆"], words:["游园","街道","烟花"], caption:"生活街游园会" },
  { motion:"lantern", hue:12, icons:["🔴","🏮","🟡"], words:["红","灯笼","黄"], caption:"灯笼轻轻摇" },
  { motion:"paint", hue:205, icons:["🟦","☁️","🎨"], words:["蓝","白","画画"], caption:"画出蓝天白云" },
  { motion:"eat", hue:44, icons:["🍚","🥤","🦕"], words:["吃","喝","恐龙"], caption:"庆典一起吃和喝" },
  { motion:"gate", hue:276, icons:["🔓","🚪","🔒"], words:["开","门","关"], caption:"庆典大门开了又关" },
  { motion:"fireworks", hue:319, icons:["🏆","🎉","🎆"], words:["奖杯","庆典","烟花"], caption:"花果山识字庆典" },
];

const chapterOneGames = {
  1: { type:"cook-order", title:"大圣厨房", instruction:"按做饭顺序放进锅里：先米，再水，最后火。", sequence:["米","水","火"], items:[{word:"水",icon:"💧"},{word:"火",icon:"🔥"},{word:"米",icon:"🍚"}] },
  2: { type:"serve-size", title:"恐龙分餐员", instruction:"听清恐龙的要求，选出正确的汉字餐盘。", rounds:[{prompt:"大恐龙要多多的饭",answer:"多",dino:"🦖"},{prompt:"小恐龙坐小椅子",answer:"小",dino:"🦕"},{prompt:"谁的身体大",answer:"大",dino:"🦖"}], choices:["大","小","多"] },
  3: { type:"shelf-sort", title:"魔法货架", instruction:"先选汉字箱子，再放到对应的货架。", placements:[{word:"上",zone:"top",label:"上层"},{word:"下",zone:"bottom",label:"下层"},{word:"少",zone:"small",label:"少量篮"}] },
  4: { type:"body-tap", title:"帮手反应赛", instruction:"大圣说一个字，马上点到对应的位置。", sequence:["口","手","人"], parts:[{word:"口",icon:"👄"},{word:"手",icon:"✋"},{word:"人",icon:"🧒"}] },
  5: { type:"memory", title:"恐龙开业翻翻乐", instruction:"翻开两张卡，把汉字和图案配成朋友。", cards:[{pair:"水",face:"水"},{pair:"火",face:"🔥"},{pair:"米",face:"米"},{pair:"水",face:"💧"},{pair:"米",face:"🍚"},{pair:"火",face:"火"}] },
};

const chapterOneExtensions = {
  1:{idiom:"水滴石穿",animation:"drop",focus:["水","石"],panels:["小水滴每天落在石头上。","一天看不出变化，它还是继续滴水。","很久以后，水滴穿过了石头。坚持做小事，也会有大力量。"],pattern:["米","水","火","米","水","？"],answer:"火",choices:["水","火","米"],draw:"画一碗你最想做的大圣米饭"},
  2:{idiom:"大材小用",animation:"talent",focus:["大","小"],panels:["大恐龙能搬很重的木头。","小猴却请它搬一颗小豆子。","这么大的本领只做小事情，就叫“大材小用”。"],pattern:["大","小","大","小","？"],answer:"大",choices:["多","小","大"],draw:"画一只大恐龙和一只小恐龙"},
  3:{idiom:"井井有条",animation:"tidy",focus:["井","有"],panels:["厨房的箱子原来乱糟糟。","大家把东西分好，再放到上层和下层。","每件东西都在自己的位置，这就叫“井井有条”。"],pattern:["上","下","下","上","下","下","？"],answer:"上",choices:["少","下","上"],draw:"设计一个整整齐齐的魔法货架"},
  4:{idiom:"齐心协力",animation:"teamwork",focus:["心","力"],panels:["一个人端不动恐龙的大饭锅。","大家伸出手，一起喊口令。","所有人一起用力，就叫“齐心协力”。"],pattern:["口","手","人","口","手","？"],answer:"人",choices:["手","人","口"],draw:"画一枚餐厅小帮手徽章"},
  5:{idiom:"门庭若市",animation:"market",focus:["门","市"],panels:["恐龙餐厅开门以后，客人一个接一个。","门口热热闹闹，像集市一样。","门前客人特别多，可以说“门庭若市”。"],pattern:["水","火","米","水","火","？"],answer:"米",choices:["米","水","火"],draw:"为恐龙餐厅画一块开业招牌"},
};

const distractorBank = ["水","火","米","大","小","上","下","人","口","木","山","日","月","天","云","花","果","车","家","红","白"];
const mascotStyles = {
  classic: { label: "齐天小圣" },
  explorer: { label: "花果山探险家" },
  scholar: { label: "识字小先生" },
};
const journeyCharacters = {
  wukong: { label: "孙悟空" },
  bajie: { label: "猪八戒" },
  shaheshang: { label: "沙和尚" },
  tangseng: { label: "唐僧" },
};
const mascotExpressions = {
  normal: { label: "日常表情", icon: "🙂", speech: "准备好了吗？我们继续闯关！" },
  cry: { label: "大哭", icon: "😭", speech: "呜呜，难过的时候，哭一会儿也没关系。" },
  angry: { label: "生气", icon: "😠", speech: "哼！先深呼吸一下，再想想办法。" },
  laugh: { label: "开怀大笑", icon: "😆", speech: "哈哈哈哈，今天真开心！" },
};
const dailyMascotPlan = ["classic", "bajie", "explorer", "shaheshang", "scholar", "tangseng"];
const state = { day: 1, step: 0, view: "play", attempts: {}, learned: [], recipe: [], muted: false, voiceProfile: "dasheng", feedback: "", completedDays: new Set(), gameProgress: 0, gameSelected: null, gameFlipped: [], gameMatched: [], storyPage: 0, storyPlaying: false, storyPlayed: false, drawColor: "#e85c3c" };
const app = document.querySelector("#app");
const variantLabel = document.querySelector("#variantLabel");
const params = new URLSearchParams(location.search);
let variant = variants[params.get("variant")] ? params.get("variant") : "A";
let speechRunId = 0;
let storyRunId = 0;
let availableVoices = [];
let steps = [];
let activeNarrationAudio = null;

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

function wordChoices(target, activeTargets, dayNumber) {
  const choices = unique([target, ...activeTargets.filter(char => char !== target), ...distractorBank.filter(char => char !== target)]).slice(0, 3);
  const shift = (target.charCodeAt(0) + dayNumber) % 3;
  return choices.slice(shift).concat(choices.slice(0, shift));
}

function buildSteps(day) {
  if (chapterOneGames[day.day]) {
    const extension = chapterOneExtensions[day.day];
    return [
      { id:"intro", title:`第 ${day.day} 天 · ${day.title}`, text:day.story, prompt:day.review ? "今天玩综合复习游戏" : `今天认识：${day.chars.join("、")}` },
      { id:"game", ...chapterOneGames[day.day] },
      { id:"story", title:`成语故事 · ${extension.idiom}`, idiom:extension.idiom, animation:extension.animation, focus:extension.focus, panels:extension.panels },
      { id:"pattern", title:"大圣找规律", sequence:extension.pattern, answer:extension.answer, choices:extension.choices },
      { id:"drawing", title:"大圣画室", prompt:extension.draw },
      { id:"reward", title:`${day.reward}到手啦！`, text:day.review ? "恐龙餐厅的综合游戏完成！" : `今天的新字宝宝是：${day.chars.join("、")}。`, prompt:day.review ? "复习完成" : day.chars.join(" · "), reward:day.reward },
    ];
  }
  const reviewChars = day.review ? reviewDayChars(day.day) : dueReviewChars(day.day, 2).filter(char => !day.chars.includes(char));
  const activeTargets = day.review ? reviewChars : unique([...reviewChars, ...day.chars]);
  const sequence = (day.review ? activeTargets : day.chars).slice(0, 3);
  return [
    { id: "intro", title: `第 ${day.day} 天 · ${day.title}`, text: day.story, prompt: day.review ? "今天不学新字，只和老朋友闯关" : `今天认识：${day.chars.join("、")}` },
    ...activeTargets.map((target, index) => ({ id: `word-${index}`, title: day.chars.includes(target) ? "认识新的字宝宝" : "老朋友回来啦", text: day.chars.includes(target) ? `听清楚它的名字，再把“${target}”找出来。` : `还记得“${target}”吗？换个地方再认一次。`, prompt: `请找到：${target}`, target, choices: wordChoices(target, activeTargets, day.day) })),
    { id: "recipe", title: day.review ? "复习关卡，要按顺序！" : "大圣秘令，要按顺序！", text: `听清楚：${sequence.join("，然后")}。按顺序点出来。`, prompt: sequence.join(" → "), sequence, choices: [...sequence].reverse() },
    { id: "reward", title: `${day.reward}到手啦！`, text: day.review ? "老朋友都认出来了，今天的复习闯关完成！" : `今天的新字宝宝是：${day.chars.join("、")}。`, prompt: day.review ? "复习完成" : day.chars.join(" · "), reward: day.reward },
  ];
}

function loadDay(dayNumber, speak = false) {
  state.day = Math.max(1, Math.min(30, dayNumber));
  state.step = 0; state.view = "play"; state.attempts = {}; state.learned = []; state.recipe = []; state.feedback = ""; state.gameProgress = 0; state.gameSelected = null; state.gameFlipped = []; state.gameMatched = []; state.storyPage = 0; state.storyPlaying = false; state.storyPlayed = false;
  steps = buildSteps(monthPlan[state.day - 1]);
  render({ speak });
}

function activeMascotVisual() {
  return dailyMascotPlan[(state.day - 1) % dailyMascotPlan.length];
}

function activeMascotExpression() {
  const stepId = steps[state.step]?.id;
  if (stepId === "reward") return "laugh";
  if (stepId === "story") return state.day % 2 ? "angry" : "cry";
  return "normal";
}

function monkey() {
  const mood = steps[state.step]?.id === "reward" ? "mood-celebrate" : "mood-idle";
  const visual = activeMascotVisual();
  const character = ["classic", "explorer", "scholar"].includes(visual) ? "wukong" : visual;
  const expression = activeMascotExpression();
  const label = character === "wukong" ? `${journeyCharacters.wukong.label}·${mascotStyles[visual].label}` : journeyCharacters[character].label;
  return `<button class="character ${mood}" data-mascot="${visual}" data-expression="${expression}" data-action="mascot" aria-label="第${state.day}天伙伴：${label}，${mascotExpressions[expression].label}"><span class="mascot-sprite" aria-hidden="true"><i class="sprite-layer sprite-base"></i><i class="sprite-layer sprite-alt"></i></span></button>`;
}

function dailyScene() {
  const visual = dailyVisuals[state.day - 1];
  return `<div class="daily-scene motion-${visual.motion}" style="--scene-hue:${visual.hue}" aria-label="${visual.caption}"><strong>${visual.caption}</strong><div class="scene-props">${visual.icons.map((icon,index)=>`<button class="scene-prop prop-${index+1}" data-prop="${index}" data-say="${visual.words[index]}" aria-label="${visual.words[index]}">${icon}</button>`).join("")}</div></div>`;
}

function heroVisual() { return `<div class="hero-stack">${dailyScene()}${monkey()}</div>`; }

function voiceControls() {
  const demoBadge = state.day === 1 && Object.keys(window.PREGENERATED_AUDIO || {}).length ? `<span class="audio-demo-badge">🎙️ 第1天预录</span>` : "";
  return `<div class="audio-controls">${demoBadge}<select class="voice-picker" aria-label="选择备用系统语音">${Object.entries(voiceProfiles).map(([key, profile]) => `<option value="${key}" ${state.voiceProfile === key ? "selected" : ""}>${profile.label}</option>`).join("")}</select><button class="sound" data-action="sound" aria-label="${state.muted ? "打开声音" : "关闭声音"}">${state.muted ? "🔇" : "🔊"}</button></div>`;
}

function topbar() {
  return `<header class="topbar"><div class="brand"><span class="brand-mark">悟</span><span>大圣识字 · ${monthPlan[state.day - 1].chapter}</span></div><button class="map-button" data-action="month">🗓️ 第 ${state.day}/30 天</button><div class="progress-dots" aria-label="任务进度">${steps.map((_, i) => `<i class="${i <= state.step ? "done" : ""}"></i>`).join("")}</div>${voiceControls()}</header>`;
}

function speech(step) { return `<div class="speech"><h1>${step.title}</h1><p>${step.text}</p></div>`; }

function gameHeader(step, prompt) { return `<div class="game-heading"><h1>${step.title}</h1><p>${prompt || step.instruction}</p></div>`; }

function renderGameStep(step) {
  if (step.type === "cook-order") {
    return `${gameHeader(step)}<div class="game-board cook-game"><div class="game-pot">🍲<div class="pot-slots">${step.sequence.map((_,i)=>`<span>${state.recipe[i] || i+1}</span>`).join("")}</div></div><div class="ingredient-row">${step.items.map(item=>`<button class="game-token" data-cook="${item.word}" ${state.recipe.includes(item.word)?"disabled":""}><b>${item.icon}</b><strong>${item.word}</strong></button>`).join("")}</div></div><div class="feedback">${state.feedback}</div>`;
  }
  if (step.type === "serve-size") {
    const round = step.rounds[state.gameProgress];
    return `${gameHeader(step,round.prompt)}<div class="game-board serve-game"><div class="hungry-dino">${round.dino}<span>咕噜咕噜……</span></div><div class="tray-row">${step.choices.map(word=>`<button class="word-tray" data-serve="${word}"><span>🍛</span><strong>${word}</strong></button>`).join("")}</div><div class="round-counter">第 ${state.gameProgress+1}/${step.rounds.length} 份餐</div></div><div class="feedback">${state.feedback}</div>`;
  }
  if (step.type === "shelf-sort") {
    return `${gameHeader(step,state.gameSelected ? `已经拿起“${state.gameSelected}”，把它放到正确位置` : step.instruction)}<div class="game-board shelf-game"><div class="word-crates">${step.placements.map(item=>`<button class="word-crate ${state.gameSelected===item.word?"selected":""}" data-crate="${item.word}" ${state.gameMatched.includes(item.word)?"disabled":""}>📦<strong>${item.word}</strong></button>`).join("")}</div><div class="shelf-zones">${step.placements.map(item=>`<button class="shelf-zone zone-${item.zone} ${state.gameMatched.includes(item.word)?"filled":""}" data-zone="${item.zone}"><span>${state.gameMatched.includes(item.word)?item.word:item.label}</span></button>`).join("")}</div></div><div class="feedback">${state.feedback}</div>`;
  }
  if (step.type === "body-tap") {
    const target = step.sequence[state.gameProgress];
    return `${gameHeader(step,`请马上找到：${target}`)}<div class="game-board body-game"><div class="helper-body">${step.parts.map(part=>`<button class="body-part part-${part.word}" data-body="${part.word}"><b>${part.icon}</b><span>${part.word}</span></button>`).join("")}</div><div class="round-counter">反应 ${state.gameProgress+1}/${step.sequence.length}</div></div><div class="feedback">${state.feedback}</div>`;
  }
  const flipped = new Set([...state.gameFlipped,...state.gameMatched.flatMap(pair=>step.cards.map((card,index)=>card.pair===pair?index:null).filter(index=>index!==null))]);
  return `${gameHeader(step)}<div class="game-board memory-game">${step.cards.map((card,index)=>`<button class="memory-card ${flipped.has(index)?"open":""} ${state.gameMatched.includes(card.pair)?"matched":""}" data-memory="${index}" ${state.gameMatched.includes(card.pair)?"disabled":""}><span>${flipped.has(index)?card.face:"?"}</span></button>`).join("")}</div><div class="feedback">${state.feedback}</div>`;
}

function idiomAnimation(step) {
  const scenes = {
    drop: `<div class="idiom-world world-drop"><div class="cloud">☁️</div><i class="drop drop-one"></i><i class="drop drop-two"></i><i class="drop drop-three"></i><div class="story-stone"><span></span></div><div class="story-sun">☀️</div><p class="scene-caption">滴答、滴答……一直坚持</p></div>`,
    talent: `<div class="idiom-world world-talent"><div class="big-dino">🦖</div><div class="heavy-log">🪵</div><div class="tiny-bean">🫘</div><div class="little-monkey">🐒<span>只搬一颗豆子？</span></div><p class="scene-caption">大本领，只用来做小事情</p></div>`,
    tidy: `<div class="idiom-world world-tidy"><div class="mess-box box-a">📦</div><div class="mess-box box-b">🍎</div><div class="mess-box box-c">🥣</div><div class="tidy-shelf"><i>上层</i><i>中层</i><i>下层</i></div><div class="tidy-star">✨</div><p class="scene-caption">乱糟糟，变得整整齐齐</p></div>`,
    teamwork: `<div class="idiom-world world-teamwork"><div class="helper helper-a">🐒</div><div class="helper helper-b">🦕</div><div class="helper helper-c">🧒</div><div class="big-pot">🍲</div><div class="push-line"></div><p class="scene-caption">一、二、三，一起用力！</p></div>`,
    market: `<div class="idiom-world world-market"><div class="restaurant"><b>恐龙餐厅</b><span class="market-door">门</span></div><div class="customer customer-a">🦕</div><div class="customer customer-b">🦖</div><div class="customer customer-c">🐒</div><div class="customer customer-d">🐼</div><div class="market-flags">🎉</div><p class="scene-caption">客人越来越多，门口像集市一样热闹</p></div>`,
  };
  return scenes[step.animation] || "";
}

function renderStory(step) {
  const playClass = state.storyPlaying ? "is-playing" : (state.storyPlayed ? "has-played" : "");
  return `<div class="story-experience"><div class="story-title"><span>成语小动画</span><h1>${step.idiom}</h1></div><div class="idiom-animation ${playClass}" data-animation="${step.animation}">${idiomAnimation(step)}<button class="animation-play" data-action="story-play" aria-label="播放成语动画">${state.storyPlaying ? "正在播放…" : state.storyPlayed ? "↻ 再看一次" : "▶ 播放故事"}</button></div><div class="focus-characters"><span>故事关键字</span>${step.focus.map(char=>`<b>${char}</b>`).join("")}<button data-action="speak-focus">🔊 听一听</button></div><div class="story-panels">${step.panels.map((panel,index)=>`<article class="story-panel ${index<=state.storyPage?"revealed":""}"><b>${index+1}</b><p>${panel}</p></article>`).join("")}</div><button class="primary" data-action="story-next">${state.storyPage < step.panels.length-1 ? "下一页" : "故事听完了"}</button></div>`;
}

function renderPattern(step) {
  return `<div class="pattern-experience"><div class="game-heading"><h1>${step.title}</h1><p>观察前面的顺序，问号应该是什么？</p></div><div class="pattern-strip">${step.sequence.map(item=>`<span class="${item==="？"?"mystery":""}">${item}</span>`).join("")}</div><div class="pattern-choices">${step.choices.map(item=>`<button data-pattern="${item}">${item}</button>`).join("")}</div><div class="feedback">${state.feedback}</div></div>`;
}

function renderDrawing(step) {
  return `<div class="drawing-experience"><div class="game-heading"><h1>${step.title}</h1><p>${step.prompt}</p></div><div class="drawing-tools"><button data-color="#e85c3c" style="--swatch:#e85c3c" aria-label="红色"></button><button data-color="#f4b62b" style="--swatch:#f4b62b" aria-label="黄色"></button><button data-color="#3f8e58" style="--swatch:#3f8e58" aria-label="绿色"></button><button data-color="#419dc1" style="--swatch:#419dc1" aria-label="蓝色"></button><button data-color="#313b42" style="--swatch:#313b42" aria-label="黑色"></button><button class="clear-drawing" data-action="clear-drawing">擦掉重画</button></div><canvas id="drawingCanvas" width="760" height="330" aria-label="画画区域"></canvas><button class="primary" data-action="drawing-done">画好啦</button></div>`;
}

function content(step) {
  if (step.id === "intro") return `${speech(step)}<button class="listen-chip" data-action="replay">🔊 ${step.prompt}</button><button class="primary" data-action="next">出发！</button>`;
  if (step.id === "game") return renderGameStep(step);
  if (step.id === "story") return renderStory(step);
  if (step.id === "pattern") return renderPattern(step);
  if (step.id === "drawing") return renderDrawing(step);
  if (step.target) return `${speech(step)}<button class="listen-chip" data-action="replay">🔊 ${step.prompt}</button><div class="choice-grid">${step.choices.map(word => `<button class="word-card" data-word="${word}" aria-label="汉字 ${word}">${word}</button>`).join("")}</div><div class="feedback" role="status">${state.feedback}</div>`;
  if (step.id === "recipe") return `${speech(step)}<button class="listen-chip" data-action="replay">🔊 ${step.prompt}</button><div class="slots">${step.sequence.map((_, i) => `<div class="slot ${state.recipe[i] ? "filled" : ""}">${state.recipe[i] || (i + 1)}</div>`).join("")}</div><div class="recipe">${step.choices.map(word => `<button data-recipe="${word}" class="${state.recipe.includes(word) ? "selected" : ""}" ${state.recipe.includes(word) ? "disabled" : ""}>${word}</button>`).join("")}</div><div class="feedback" role="status">${state.feedback}</div>`;
  return `${speech(step)}<div class="reward-stage"><div class="block-town"><div class="mountain"></div><div class="kitchen-block"></div></div><div><div class="dino" aria-label="恐龙伙伴">🦕</div><p class="listen-chip">今日奖励：${step.reward}</p></div></div><div class="reward-actions"><button class="primary" data-action="complete">完成今天</button><button class="secondary" data-action="restart">再玩一次</button></div><div class="confetti">${Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${i*.13}s;background:${["#e85c3c","#f4b62b","#4b9b62","#65c3dc"][i%4]}"></i>`).join("")}</div>`;
}

function statePeek() { const day = monthPlan[state.day - 1]; return `<aside class="state-peek">第 ${state.day} 天｜${day.review ? "复习日" : `新字 ${day.chars.join("、")}`}｜步骤 ${state.step + 1}/${steps.length}</aside>`; }
function renderA(step) { return `<section class="shell variant-a">${topbar()}<div class="scene step-${step.id} ${step.id === "game" ? "game-scene" : ""}">${heroVisual()}<div class="content">${content(step)}</div></div>${statePeek()}</section>`; }
function renderB(step) { return `<section class="shell variant-b"><div class="book-voice">${voiceControls()}</div><button class="map-button book-map" data-action="month">🗓️ 第 ${state.day}/30 天</button><div class="book"><div class="book-left">${heroVisual()}<div class="brand"><span class="brand-mark">悟</span><span>${monthPlan[state.day - 1].chapter}</span></div></div><div class="book-right">${content(step)}</div></div>${statePeek()}</section>`; }
function renderC(step) { return `<section class="shell variant-c">${topbar()}<div class="workbench"><aside class="mission-rail"><h2>第 ${state.day} 天</h2><p>${step.prompt}</p>${heroVisual()}<p>今日汉字<br><strong>${monthPlan[state.day - 1].chars.join(" · ") || "复习日"}</strong></p></aside><div class="task-board">${content(step)}</div></div>${statePeek()}</section>`; }

function renderMonthMap() {
  return `<section class="shell month-map-shell"><header class="month-header"><div class="brand"><span class="brand-mark">悟</span><span>花果山 · 30 天识字地图</span></div><button class="secondary" data-action="back-play">返回今天</button>${voiceControls()}</header><div class="month-summary"><div><strong>${state.completedDays.size}</strong><span>已完成</span></div><div><strong>64</strong><span>计划新字</span></div><div><strong>6</strong><span>复习关卡</span></div></div><div class="month-grid">${monthPlan.map(day => `<button class="day-card ${day.day === state.day ? "current" : ""} ${state.completedDays.has(day.day) ? "completed" : ""} ${day.review ? "review" : ""}" data-day="${day.day}"><span class="day-number">${state.completedDays.has(day.day) ? "✓" : day.day}</span><small>${day.chapter}</small><strong>${day.title}</strong><em>${day.review ? "复习闯关" : day.chars.join(" · ")}</em></button>`).join("")}</div></section>`;
}

function render({ speak = false } = {}) {
  if (state.view === "month") { app.innerHTML = renderMonthMap(); return; }
  const step = steps[state.step];
  app.innerHTML = variant === "A" ? renderA(step) : variant === "B" ? renderB(step) : renderC(step);
  variantLabel.textContent = `${variant} · ${variants[variant]}`;
  if (speak) {
    const speakText = step.target ? `${step.text} ${step.prompt}` : step.id === "story" ? `${step.idiom}。${step.panels[0]}` : step.id === "pattern" ? "观察顺序，找一找下一个是什么。" : step.id === "drawing" ? step.prompt : step.instruction || step.text;
    if (speakText) narrate(speakText);
  }
  if (step.id === "drawing") setupDrawingCanvas();
}

function refreshVoices() { if (!("speechSynthesis" in window)) return; availableVoices = speechSynthesis.getVoices().filter(voice => /zh|cmn|Chinese|Mandarin/i.test(`${voice.lang} ${voice.name}`)); }
function pickVoice(profile) { refreshVoices(); for (const pattern of profile.preferred) { const match = availableVoices.find(voice => pattern.test(voice.name)); if (match) return match; } return availableVoices[0] || null; }

function setMascotSpeaking(runId, active) {
  if (runId !== speechRunId) return;
  document.querySelectorAll(".character").forEach(character => character.classList.toggle("is-speaking", active));
}

function speakWithSystemVoice(text, runId) {
  if (!("speechSynthesis" in window) || runId !== speechRunId) return;
  const profile = voiceProfiles[state.voiceProfile]; const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN"; utterance.voice = pickVoice(profile); utterance.rate = profile.rate; utterance.pitch = profile.pitch; utterance.volume = 1;
  utterance.onstart = () => setMascotSpeaking(runId, true);
  utterance.onend = () => setMascotSpeaking(runId, false);
  utterance.onerror = () => setMascotSpeaking(runId, false);
  speechSynthesis.speak(utterance);
}

function stopNarration() {
  speechRunId += 1;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (activeNarrationAudio) { activeNarrationAudio.pause(); activeNarrationAudio = null; }
  document.querySelectorAll(".character").forEach(character => character.classList.remove("is-speaking"));
}

function narrate(text) {
  if (state.muted) return;
  stopNarration();
  const runId = speechRunId;
  const source = window.PREGENERATED_AUDIO?.[text];
  if (!source) { speakWithSystemVoice(text, runId); return; }
  const audio = new Audio(source);
  activeNarrationAudio = audio;
  audio.onplay = () => setMascotSpeaking(runId, true);
  audio.onended = () => { activeNarrationAudio = null; setMascotSpeaking(runId, false); };
  audio.onerror = () => { activeNarrationAudio = null; setMascotSpeaking(runId, false); speakWithSystemVoice(text, runId); };
  audio.play().catch(() => audio.onerror());
}

function gentleRetry(button, target) {
  button.classList.add("try-again"); document.querySelectorAll(".character").forEach(character => character.classList.add("mood-encourage"));
  state.feedback = `这个字宝宝躲得真好。听一听：${target}。`; narrate(`这个字宝宝躲得真好。我们再听一次，${target}。`);
  setTimeout(() => { button.classList.remove("try-again"); render(); }, 700);
}

function finishDailyGame(message) {
  state.feedback = message; narrate(message);
  setTimeout(()=>{state.step+=1;state.feedback="";state.recipe=[];render({speak:true});},900);
}

function setupDrawingCanvas() {
  const canvas=document.querySelector("#drawingCanvas"); if(!canvas)return; const context=canvas.getContext("2d");
  context.fillStyle="#fffdf3";context.fillRect(0,0,canvas.width,canvas.height);context.lineCap="round";context.lineJoin="round";context.lineWidth=12;
  let drawing=false;
  const point=event=>{const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};};
  canvas.addEventListener("pointerdown",event=>{drawing=true;canvas.setPointerCapture(event.pointerId);const p=point(event);context.beginPath();context.moveTo(p.x,p.y);});
  canvas.addEventListener("pointermove",event=>{if(!drawing)return;const p=point(event);context.strokeStyle=state.drawColor;context.lineTo(p.x,p.y);context.stroke();});
  canvas.addEventListener("pointerup",()=>drawing=false);canvas.addEventListener("pointercancel",()=>drawing=false);
}

app.addEventListener("click", event => {
  const dayButton = event.target.closest("[data-day]"); if (dayButton) { loadDay(Number(dayButton.dataset.day), true); return; }
  const propButton = event.target.closest("[data-prop]"); if (propButton) { propButton.classList.remove("activated"); void propButton.offsetWidth; propButton.classList.add("activated"); narrate(propButton.dataset.say); setTimeout(()=>propButton.classList.remove("activated"),900); return; }
  const button = event.target.closest("button"); if (!button) return;
  const action = button.dataset.action;
  if (action === "month") { state.view = "month"; stopNarration(); render(); return; }
  if (action === "back-play") { state.view = "play"; render(); return; }
  if (action === "sound") { state.muted = !state.muted; if (state.muted) stopNarration(); render(); if (!state.muted) narrate(steps[state.step]?.text || "声音打开了"); return; }
  if (action === "replay") { const step = steps[state.step]; narrate(step.target ? `请找到，${step.target}。这个字是，${step.target}。` : `${step.text} ${step.prompt}`); return; }
  if (action === "mascot") { button.classList.remove("mood-idle","mood-celebrate","mood-encourage"); button.classList.add("mood-cheer"); narrate(mascotExpressions[activeMascotExpression()].speech); setTimeout(()=>{button.classList.remove("mood-cheer");button.classList.add(steps[state.step].id === "reward" ? "mood-celebrate" : "mood-idle");},950); return; }
  if (action === "next") { state.step += 1; state.feedback = ""; render({ speak: true }); return; }
  if (action === "restart") { loadDay(state.day, true); return; }
  if (action === "complete") { state.completedDays.add(state.day); if (state.day < 30) state.day += 1; state.view = "month"; steps = buildSteps(monthPlan[state.day - 1]); render(); return; }
  if (action === "story-play") { const step=steps[state.step], runId=++storyRunId;state.storyPlaying=true;state.storyPlayed=true;render();narrate(`${step.idiom}。${step.panels.join("")}`);setTimeout(()=>{if(runId!==storyRunId)return;state.storyPlaying=false;const playButton=document.querySelector('[data-action="story-play"]');if(playButton)playButton.textContent="↻ 再看一次";},9000);return; }
  if (action === "speak-focus") { const step=steps[state.step];narrate(step.focus.map(char=>`这个字是，${char}`).join("。"));return; }
  if (action === "story-next") { const step=steps[state.step];storyRunId+=1;state.storyPlaying=false;if(state.storyPage<step.panels.length-1){state.storyPage+=1;narrate(step.panels[state.storyPage]);render();}else{state.storyPage=0;state.storyPlayed=false;state.step+=1;render({speak:true});}return; }
  if (button.dataset.pattern) { const step=steps[state.step];if(button.dataset.pattern===step.answer){state.feedback="规律找对啦！";narrate(`答案是，${step.answer}`);setTimeout(()=>{state.feedback="";state.step+=1;render({speak:true});},850);}else{state.feedback="再从第一个开始看一遍";narrate("再看一遍规律");render();}return; }
  if (button.dataset.color) { state.drawColor=button.dataset.color;document.querySelectorAll("[data-color]").forEach(item=>item.classList.toggle("selected",item===button));return; }
  if (action === "clear-drawing") { const canvas=document.querySelector("#drawingCanvas");const context=canvas?.getContext("2d");if(context){context.fillStyle="#fffdf3";context.fillRect(0,0,canvas.width,canvas.height);}return; }
  if (action === "drawing-done") { narrate("画得真有想象力！");state.step+=1;render({speak:true});return; }
  if (button.dataset.cook) {
    const game=steps[state.step], expected=game.sequence[state.recipe.length];
    if(button.dataset.cook===expected){state.recipe.push(expected);state.feedback=`${expected}放进锅里啦！`;narrate(expected);if(state.recipe.length===game.sequence.length)finishDailyGame("香喷喷的大圣米饭做好啦！");else render();}else{state.feedback=`先找“${expected}”`;narrate(`先找，${expected}`);render();} return;
  }
  if (button.dataset.serve) {
    const game=steps[state.step], round=game.rounds[state.gameProgress];
    if(button.dataset.serve===round.answer){state.gameProgress+=1;state.feedback="恐龙吃得真开心！";narrate(round.answer);if(state.gameProgress===game.rounds.length)finishDailyGame("三份恐龙餐都送对啦！");else render();}else{state.feedback=`再听一次：${round.prompt}`;narrate(round.prompt);render();} return;
  }
  if (button.dataset.crate) { state.gameSelected=button.dataset.crate;state.feedback=`拿起了“${state.gameSelected}”箱子`;narrate(state.gameSelected);render();return; }
  if (button.dataset.zone) {
    const game=steps[state.step]; if(!state.gameSelected){state.feedback="先选一个汉字箱子";narrate("先选一个汉字箱子");render();return;}
    const placement=game.placements.find(item=>item.word===state.gameSelected);
    if(placement.zone===button.dataset.zone){state.gameMatched.push(state.gameSelected);state.feedback="放对位置啦！";narrate(state.gameSelected);state.gameSelected=null;if(state.gameMatched.length===game.placements.length)finishDailyGame("魔法货架整理完成！");else render();}else{state.feedback=`“${state.gameSelected}”不住在这里`;narrate("换一个位置试试");render();}return;
  }
  if (button.dataset.body) {
    const game=steps[state.step], expected=game.sequence[state.gameProgress];
    if(button.dataset.body===expected){state.gameProgress+=1;state.feedback="反应真快！";narrate(expected);if(state.gameProgress===game.sequence.length)finishDailyGame("餐厅帮手全部到齐！");else render();}else{state.feedback=`请找到：${expected}`;narrate(expected);render();}return;
  }
  if (button.dataset.memory) {
    const game=steps[state.step], index=Number(button.dataset.memory); if(state.gameFlipped.includes(index)||state.gameFlipped.length===2)return;
    state.gameFlipped.push(index);render();
    if(state.gameFlipped.length===2){const [a,b]=state.gameFlipped.map(i=>game.cards[i]);if(a.pair===b.pair){state.gameMatched.push(a.pair);state.gameFlipped=[];state.feedback=`“${a.pair}”找到图案朋友啦！`;narrate(a.pair);if(state.gameMatched.length===3)finishDailyGame("恐龙开业翻翻乐全部配对！");else setTimeout(render,450);}else{state.feedback="不是一对，再记一记";narrate("再记一记");setTimeout(()=>{state.gameFlipped=[];render();},800);}}return;
  }
  if (button.dataset.word) {
    const current = steps[state.step]; state.attempts[current.target] = (state.attempts[current.target] || 0) + 1;
    if (button.dataset.word === current.target) { button.classList.add("correct"); document.querySelectorAll(".character").forEach(character=>character.classList.add("mood-cheer")); state.feedback = `找到了！这是“${current.target}”。`; if(!state.learned.includes(current.target)) state.learned.push(current.target); narrate(`找到了！这是${current.target}。`); setTimeout(()=>{state.step+=1;state.feedback="";render({speak:true});},900); } else gentleRetry(button,current.target); return;
  }
  if (button.dataset.recipe) {
    const current = steps[state.step]; const expected = current.sequence[state.recipe.length];
    if (button.dataset.recipe === expected) { state.recipe.push(expected); state.feedback = state.recipe.length < current.sequence.length ? "对啦，接着来！" : "秘令完成！"; narrate(state.feedback); if(state.recipe.length===current.sequence.length) setTimeout(()=>{state.step+=1;render({speak:true});},900); else render(); } else gentleRetry(button,expected);
  }
});

app.addEventListener("change", event => { if(!event.target.matches(".voice-picker")) return; state.voiceProfile=event.target.value;state.muted=false;render();narrate(`${voiceProfiles[state.voiceProfile].label}。你好，我们一起认识汉字吧。`); });

function cycle(direction) { const keys=Object.keys(variants);variant=keys[(keys.indexOf(variant)+direction+keys.length)%keys.length];const url=new URL(location.href);url.searchParams.set("variant",variant);history.replaceState({},"",url);render(); }
document.querySelector("#previousVariant").addEventListener("click",()=>cycle(-1)); document.querySelector("#nextVariant").addEventListener("click",()=>cycle(1));
document.addEventListener("keydown",event=>{if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)||document.activeElement.isContentEditable)return;if(event.key==="ArrowLeft")cycle(-1);if(event.key==="ArrowRight")cycle(1);});
if("speechSynthesis" in window){refreshVoices();speechSynthesis.addEventListener?.("voiceschanged",refreshVoices);speechSynthesis.onvoiceschanged=refreshVoices;}
loadDay(1);
