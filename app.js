// PROTOTYPE: three variants of the same first-day literacy flow, switchable with ?variant=.
const variants = {
  A: "沉浸舞台",
  B: "亲子绘本",
  C: "积木工作台",
};

const voiceProfiles = {
  dasheng: { label: "大圣活泼", rate: .94, pitch: 1.22, preferred: [/Yunxi/i, /Yunjian/i, /male/i] },
  gentle: { label: "温柔姐姐", rate: .82, pitch: 1.1, preferred: [/Xiaoxiao/i, /Xiaoyi/i, /Meijia/i, /female/i] },
  teacher: { label: "清晰老师", rate: .72, pitch: 1, preferred: [/Ting-Ting/i, /Chinese/i, /Mandarin/i] },
};

const steps = [
  {
    id: "intro",
    title: "恐龙餐厅开不了门！",
    text: "三角龙等着吃饭，可厨房的三个字宝宝被风吹跑啦。和俺老孙一起，把它们找回来！",
    prompt: "准备好就点“出发”",
  },
  {
    id: "water",
    title: "先找会流动的字宝宝",
    text: "听一听：水。哪一个是“水”？",
    prompt: "请找到：水",
    target: "水",
    choices: ["火", "水", "米"],
  },
  {
    id: "fire",
    title: "灶台还缺一点热乎劲",
    text: "火苗跳呀跳。哪一个是“火”？",
    prompt: "请找到：火",
    target: "火",
    choices: ["米", "水", "火"],
  },
  {
    id: "rice",
    title: "最后找到白白的米",
    text: "好多小米粒排在一起，变成了“米”字。",
    prompt: "请找到：米",
    target: "米",
    choices: ["水", "米", "火"],
  },
  {
    id: "recipe",
    title: "大圣秘方，要按顺序！",
    text: "先放米，再加水，最后点火。你能按顺序点出来吗？",
    prompt: "米 → 水 → 火",
  },
  {
    id: "reward",
    title: "厨房建好啦！",
    text: "三个字宝宝都回来了。你获得了厨房积木，还认识了第一位恐龙伙伴！",
    prompt: "水 · 火 · 米",
  },
];

const mascotStyles = {
  classic: { label: "齐天小圣" },
  explorer: { label: "花果山探险家" },
  scholar: { label: "识字小先生" },
};
const journeyCharacters = {
  wukong: { label: "孙悟空", greeting: "俺老孙来陪你闯关啦！" },
  bajie: { label: "猪八戒", greeting: "嘿嘿，老猪也来一起认字！" },
  shaheshang: { label: "沙和尚", greeting: "别着急，我陪你一步一步来。" },
  tangseng: { label: "唐僧", greeting: "静下心来，我们一起读一读。" },
};
const mascotExpressions = {
  normal: { label: "日常表情", icon: "🙂", speech: "准备好了吗？我们继续闯关！" },
  cry: { label: "大哭", icon: "😭", speech: "呜呜，俺老孙也有难过的时候。" },
  angry: { label: "生气", icon: "😠", speech: "哼！先深呼吸一下，再想想办法。" },
  laugh: { label: "开怀大笑", icon: "😆", speech: "哈哈哈哈，今天真开心！" },
};
const state = {
  step: 0,
  attempts: { 水: 0, 火: 0, 米: 0 },
  learned: [],
  recipe: [],
  muted: false,
  voiceProfile: "dasheng",
  feedback: "",
};

const app = document.querySelector("#app");
const variantLabel = document.querySelector("#variantLabel");
const params = new URLSearchParams(location.search);
let variant = variants[params.get("variant")] ? params.get("variant") : "A";
let speechRunId = 0;
let availableVoices = [];

function monkey() {
  const mood = steps[state.step].id === "reward" ? "mood-celebrate" : "mood-idle";
  const expression = steps[state.step].id === "reward" ? "laugh" : "normal";
  return `<button class="character ${mood}" data-mascot="classic" data-expression="${expression}" data-action="mascot" aria-label="孙悟空·齐天小圣，${mascotExpressions[expression].label}"><span class="mascot-sprite" aria-hidden="true"><i class="sprite-layer sprite-base"></i><i class="sprite-layer sprite-alt"></i></span></button>`;
}

function voiceControls() {
  return `<div class="audio-controls">
    <select class="voice-picker" aria-label="选择语音类型">${Object.entries(voiceProfiles).map(([key, profile]) => `<option value="${key}" ${state.voiceProfile === key ? "selected" : ""}>${profile.label}</option>`).join("")}</select>
    <button class="sound" data-action="sound" aria-label="${state.muted ? "打开声音" : "关闭声音"}">${state.muted ? "🔇" : "🔊"}</button>
  </div>`;
}

function topbar() {
  return `<header class="topbar">
    <div class="brand"><span class="brand-mark">悟</span><span>大圣识字 · 恐龙餐厅</span></div>
    <div class="progress-dots" aria-label="任务进度">${steps.map((_, i) => `<i class="${i <= state.step ? "done" : ""}"></i>`).join("")}</div>
    ${voiceControls()}
  </header>`;
}

function speech(step) {
  return `<div class="speech"><h1>${step.title}</h1><p>${step.text}</p></div>`;
}

function content(step) {
  if (step.id === "intro") {
    return `${speech(step)}<button class="listen-chip" data-action="replay">🔊 ${step.prompt}</button><button class="primary" data-action="next">出发！</button>`;
  }
  if (step.target) {
    return `${speech(step)}<button class="listen-chip" data-action="replay">🔊 ${step.prompt}</button>
      <div class="choice-grid">${step.choices.map(word => `<button class="word-card" data-word="${word}" aria-label="汉字 ${word}">${word}</button>`).join("")}</div>
      <div class="feedback" role="status">${state.feedback}</div>`;
  }
  if (step.id === "recipe") {
    return `${speech(step)}<button class="listen-chip" data-action="replay">🔊 ${step.prompt}</button>
      <div class="slots">${[0,1,2].map(i => `<div class="slot ${state.recipe[i] ? "filled" : ""}">${state.recipe[i] || (i + 1)}</div>`).join("")}</div>
      <div class="recipe">${["火","米","水"].map(word => `<button data-recipe="${word}" class="${state.recipe.includes(word) ? "selected" : ""}" ${state.recipe.includes(word) ? "disabled" : ""}>${word}</button>`).join("")}</div>
      <div class="feedback" role="status">${state.feedback}</div>`;
  }
  return `${speech(step)}<div class="reward-stage">
    <div class="block-town"><div class="mountain"></div><div class="kitchen-block"></div></div>
    <div><div class="dino" aria-label="三角龙伙伴">🦕</div><p class="listen-chip">汉字积木：水 · 火 · 米</p></div>
  </div><button class="primary" data-action="restart">再玩一次</button><div class="confetti">${Array.from({length: 18}, (_, i) => `<i style="left:${(i*37)%100}%;animation-delay:-${i*.13}s;background:${["#e85c3c","#f4b62b","#4b9b62","#65c3dc"][i%4]}"></i>`).join("")}</div>`;
}

function statePeek() {
  const step = steps[state.step];
  return `<aside class="state-peek">原型状态｜步骤 ${state.step + 1}/6 · ${step.id}｜已认：${state.learned.join("、") || "—"}</aside>`;
}

function renderA(step) {
  return `<section class="shell variant-a">${topbar()}<div class="scene"><div class="hero-row">${monkey()}</div><div class="content">${content(step)}</div></div>${statePeek()}</section>`;
}

function renderB(step) {
  return `<section class="shell variant-b"><div class="book-voice">${voiceControls()}</div><div class="book"><div class="book-left">${monkey()}<div class="brand"><span class="brand-mark">悟</span><span>恐龙餐厅</span></div></div><div class="book-right">${content(step)}</div></div>${statePeek()}</section>`;
}

function renderC(step) {
  return `<section class="shell variant-c">${topbar()}<div class="workbench"><aside class="mission-rail"><h2>今日任务</h2><p>${step.prompt}</p>${monkey()}<p>汉字积木<br><strong>${state.learned.join(" · ") || "还没找到"}</strong></p></aside><div class="task-board">${content(step)}</div></div>${statePeek()}</section>`;
}

function render({ speak = false } = {}) {
  const step = steps[state.step];
  app.innerHTML = variant === "A" ? renderA(step) : variant === "B" ? renderB(step) : renderC(step);
  variantLabel.textContent = `${variant} · ${variants[variant]}`;
  if (speak) narrate(step.target ? `${step.text} ${step.prompt}` : step.text);
}

function narrate(text) {
  if (state.muted || !("speechSynthesis" in window)) return;
  const runId = ++speechRunId;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const profile = voiceProfiles[state.voiceProfile];
  const voice = pickVoice(profile);
  utterance.lang = "zh-CN";
  utterance.voice = voice || null;
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 1;
  const setSpeaking = active => {
    if (runId !== speechRunId) return;
    document.querySelectorAll(".character").forEach(character => character.classList.toggle("is-speaking", active));
  };
  utterance.onstart = () => setSpeaking(true);
  utterance.onend = () => setSpeaking(false);
  utterance.onerror = () => setSpeaking(false);
  speechSynthesis.speak(utterance);
}

function refreshVoices() {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices();
  availableVoices = voices.filter(voice => /zh|cmn|Chinese|Mandarin/i.test(`${voice.lang} ${voice.name}`));
}

function pickVoice(profile) {
  refreshVoices();
  for (const pattern of profile.preferred) {
    const match = availableVoices.find(voice => pattern.test(voice.name));
    if (match) return match;
  }
  return availableVoices[0] || null;
}

function gentleRetry(button, target) {
  button.classList.add("try-again");
  document.querySelectorAll(".character").forEach(character => character.classList.add("mood-encourage"));
  state.feedback = `这个字宝宝躲得真好。听一听：${target}。`;
  narrate(`这个字宝宝躲得真好。我们再听一次，${target}。`);
  setTimeout(() => { button.classList.remove("try-again"); render(); }, 700);
}

app.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "sound") {
    state.muted = !state.muted;
    render();
    if (!state.muted) narrate(steps[state.step].text);
    return;
  }
  if (action === "replay") {
    const step = steps[state.step];
    narrate(step.target ? `请找到，${step.target}。这个字是，${step.target}。` : `${step.text} ${step.prompt}`);
    return;
  }
  if (action === "mascot") {
    button.classList.remove("mood-idle", "mood-celebrate", "mood-encourage");
    button.classList.add("mood-cheer");
    narrate(mascotExpressions[steps[state.step].id === "reward" ? "laugh" : "normal"].speech);
    setTimeout(() => {
      button.classList.remove("mood-cheer");
      button.classList.add(steps[state.step].id === "reward" ? "mood-celebrate" : "mood-idle");
    }, 850);
    return;
  }
  if (action === "next") {
    state.step += 1; state.feedback = ""; render({ speak: true }); return;
  }
  if (action === "restart") {
    state.step = 0; state.learned = []; state.recipe = []; state.feedback = ""; render({ speak: true }); return;
  }
  if (button.dataset.word) {
    const current = steps[state.step];
    state.attempts[current.target] += 1;
    if (button.dataset.word === current.target) {
      button.classList.add("correct");
      document.querySelectorAll(".character").forEach(character => character.classList.add("mood-cheer"));
      state.feedback = `找到了！这是“${current.target}”。`;
      if (!state.learned.includes(current.target)) state.learned.push(current.target);
      narrate(`找到了！这是${current.target}。`);
      setTimeout(() => { state.step += 1; state.feedback = ""; render({ speak: true }); }, 850);
    } else gentleRetry(button, current.target);
    return;
  }
  if (button.dataset.recipe) {
    const expected = ["米", "水", "火"][state.recipe.length];
    if (button.dataset.recipe === expected) {
      document.querySelectorAll(".character").forEach(character => character.classList.add("mood-cheer"));
      state.recipe.push(expected);
      state.feedback = state.recipe.length < 3 ? "对啦，接着来！" : "秘方完成，厨房开火！";
      narrate(state.feedback);
      if (state.recipe.length === 3) setTimeout(() => { state.step += 1; render({ speak: true }); }, 900);
      else render();
    } else gentleRetry(button, expected);
  }
});

app.addEventListener("change", event => {
  if (!event.target.matches(".voice-picker")) return;
  state.voiceProfile = event.target.value;
  state.muted = false;
  render();
  narrate(`${voiceProfiles[state.voiceProfile].label}。你好，我们一起认识汉字吧。`);
});

function cycle(direction) {
  const keys = Object.keys(variants);
  variant = keys[(keys.indexOf(variant) + direction + keys.length) % keys.length];
  const url = new URL(location.href);
  url.searchParams.set("variant", variant);
  history.replaceState({}, "", url);
  render();
}

document.querySelector("#previousVariant").addEventListener("click", () => cycle(-1));
document.querySelector("#nextVariant").addEventListener("click", () => cycle(1));
document.addEventListener("keydown", event => {
  if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) || document.activeElement.isContentEditable) return;
  if (event.key === "ArrowLeft") cycle(-1);
  if (event.key === "ArrowRight") cycle(1);
});

if ("speechSynthesis" in window) {
  refreshVoices();
  speechSynthesis.addEventListener?.("voiceschanged", refreshVoices);
  speechSynthesis.onvoiceschanged = refreshVoices;
}

render();
