"use strict";
const remote = true;
const kernels = {
  20: {
    wasm: "./swiftbox.wasm?v=34ad2182e9b3",
    labels: [
      "飞机",
      "自行车",
      "鸟",
      "船",
      "瓶子",
      "公交车",
      "汽车",
      "猫",
      "椅子",
      "牛",
      "餐桌",
      "狗",
      "马",
      "摩托车",
      "人",
      "盆栽",
      "羊",
      "沙发",
      "火车",
      "电视或显示器",
    ],
    scalar: "./swiftbox-scalar.wasm?v=60dec2a56bf3",
  },
  80: {
    wasm: "./swiftbox80.wasm?v=cd1f8ea7439f",
    labels: [
      "人",
      "自行车",
      "汽车",
      "摩托车",
      "飞机",
      "公交车",
      "火车",
      "卡车",
      "船",
      "交通灯",
      "消防栓",
      "停车标志",
      "停车计时器",
      "长椅",
      "鸟",
      "猫",
      "狗",
      "马",
      "羊",
      "牛",
      "象",
      "熊",
      "斑马",
      "长颈鹿",
      "背包",
      "雨伞",
      "手提包",
      "领带",
      "行李箱",
      "飞盘",
      "双板滑雪板",
      "单板滑雪板",
      "球",
      "风筝",
      "棒球棒",
      "棒球手套",
      "滑板",
      "冲浪板",
      "网球拍",
      "瓶子",
      "酒杯",
      "杯子",
      "叉子",
      "餐刀",
      "勺子",
      "碗",
      "香蕉",
      "苹果",
      "三明治",
      "橙子",
      "西兰花",
      "胡萝卜",
      "热狗",
      "披萨",
      "甜甜圈",
      "蛋糕",
      "椅子",
      "沙发",
      "盆栽",
      "床",
      "餐桌",
      "马桶",
      "电视",
      "笔记本电脑",
      "鼠标",
      "遥控器",
      "键盘",
      "手机",
      "微波炉",
      "烤箱",
      "烤面包机",
      "水槽",
      "冰箱",
      "书",
      "时钟",
      "花瓶",
      "剪刀",
      "泰迪熊",
      "吹风机",
      "牙刷",
    ],
    scalar: "./swiftbox80-scalar.wasm?v=a68d27f4f737",
  },
};
const variants = {
  swiftbox: {
    title: "标准",
    en: "Standard",
    count: 20,
    kib: "90.3",
    params: "./swiftbox.sbx?v=f2bedbd719d7",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 26.19% · P 57.2% / R 19.7% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 29.81% · P 56.4% / R 24.1% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 33.91% · P 55.5% / R 28.9% @ 0.28",
    ],
  },
  pocket: {
    title: "Pocket",
    en: "Pocket",
    count: 20,
    kib: "61.1",
    params: "./pocket.sbx?v=9445633b7194",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 25.32% · P 54.0% / R 19.8% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 27.53% · P 54.9% / R 22.4% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 32.73% · P 52.4% / R 28.8% @ 0.28",
    ],
  },
  nano: {
    title: "Nano",
    en: "Nano",
    count: 20,
    kib: "32.0",
    params: "./nano.sbx?v=7a8462b4740f",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 22.94% · P 57.9% / R 14.9% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 24.01% · P 52.7% / R 17.9% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 27.23% · P 50.5% / R 22.0% @ 0.28",
    ],
  },
  coco80: {
    title: "扩展实验版",
    en: "Experimental",
    count: 80,
    kib: "137.2",
    params: "./coco80.sbx?v=98be526367c1",
    metric: [
      "COCO val2017 · AP50 6.71% · P 53.4% / R 4.7% @ 0.28",
      "COCO val2017 · AP50 7.88% · P 50.7% / R 6.2% @ 0.28",
      "COCO val2017 · AP50 9.51% · P 52.7% / R 7.8% @ 0.28",
    ],
  },
};
const sample = "./cyclist.webp?v=1c88aae40c80";
async function startEngine(bytes, model) {
  let wasm;
  const env = {
    wasi_snapshot_preview1: {
      fd_close: () => 8,
      fd_seek: () => 8,
      fd_write: () => 8,
      random_get: (addr, n) => {
        for (let i = 0; i < n; i += 65536) crypto.getRandomValues(new Uint8Array(wasm.memory.buffer, addr + i, Math.min(n - i, 65536)));
        return 0;
      },
    },
  };
  wasm = (await WebAssembly.instantiate(bytes, env)).instance.exports;
  wasm._initialize();
  const ptr = wasm.sb_buffer(model.length);
  if (!ptr) throw new Error("参数内存不足");
  new Uint8Array(wasm.memory.buffer, ptr, model.length).set(model);
  if (!wasm.sb_open(model.length)) throw new Error("无法载入模型");
  // Resolve the label order from the compiled engine itself.
  const labels = [];
  const memory = new Uint8Array(wasm.memory.buffer);
  for (let i = 0; i < 80; i++) {
    const at = wasm.sb_label(i);
    if (!at) break;
    labels.push(new TextDecoder().decode(memory.subarray(at, memory.indexOf(0, at))));
  }
  function detect(rgba, w, h, mode = 1, iou = 0.37, threshold = 0.01) {
    if (rgba.length !== w * h * 4) throw new Error("图像大小不匹配");
    const p = wasm.sb_buffer(rgba.length);
    if (!p) throw new Error("输入太大");
    new Uint8Array(wasm.memory.buffer, p, rgba.length).set(rgba);
    const t0 = performance.now();
    const n = wasm.sb_run(w, h, mode, threshold, iou);
    const ms = performance.now() - t0;
    if (n < 0) throw new Error("无效输入");
    const view = new DataView(wasm.memory.buffer, wasm.sb_results(), n * 24);
    const boxes = [];
    for (let i = 0; i < n; i++) {
      const f = (j) => view.getFloat32(i * 24 + 4 * j, true);
      boxes.push({ x0: f(0), y0: f(1), x1: f(2), y1: f(3), score: f(4), label: view.getInt32(i * 24 + 20, true) });
    }
    return { boxes, ms };
  }
  detect.labels = labels;
  return detect;
}

// One worker owns one detector. Transfer pixel buffers, never queue a history of frames.
function workerMain() {
  let run;
  self.onmessage = async (event) => {
    const d = event.data;
    try {
      if (d.init) {
        run = await startEngine(d.wasm, d.params);
        self.postMessage({ labels: run.labels });
      } else {
        const result = run(d.pixels, d.w, d.h, d.mode, d.mode === 2 ? 0.38 : 0.37, 0.049);
        self.postMessage(result);
      }
    } catch (e) {
      self.postMessage({ error: e.message });
    }
  };
}

async function connectEngine(wasm, params) {
  let worker;
  try {
    // A blob keeps the downloaded standalone file usable without an HTTP server.
    const code = startEngine.toString() + "\n(" + workerMain.toString() + ")()";
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    try {
      worker = new Worker(url);
    } finally {
      URL.revokeObjectURL(url);
    }
    let pending = null;
    const fail = (err) => {
      if (pending) {
        pending.reject(err);
        pending = null;
      }
    };
    worker.onerror = (e) => {
      e.preventDefault();
      fail(new Error(e.message || "Worker error"));
    };
    worker.onmessage = (e) => {
      if (e.data.error) fail(new Error(e.data.error));
      else if (pending) {
        pending.resolve(e.data);
        pending = null;
      }
    };
    const send = (args, transfer = []) =>
      new Promise((resolve, reject) => {
        if (pending) throw new Error("Frame already running");
        pending = { resolve, reject };
        try {
          worker.postMessage(args, transfer);
        } catch (e) {
          fail(e);
        }
      });
    const data = await send({ init: true, wasm, params });
    return {
      labels: data.labels,
      threaded: true,
      detect: (pixels, w, h, mode) => send({ pixels, w, h, mode }, [pixels.buffer]),
      close() {
        fail(new Error("Worker closed"));
        worker.terminate();
      },
    };
  } catch (e) {
    worker?.terminate();
    const run = await startEngine(wasm, params);
    return {
      labels: run.labels,
      threaded: false,
      detect: async (pixels, w, h, mode) => run(pixels, w, h, mode, mode === 2 ? 0.38 : 0.37, 0.049),
      close() {},
    };
  }
}

const byId = (id) => document.getElementById(id);
const canvas = byId("canvas"),
  ctx = canvas.getContext("2d"),
  video = byId("video");
const source = document.createElement("canvas"),
  sourceCtx = source.getContext("2d", { willReadFrequently: true });
const variant = byId("variant");
const base64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const palette = ["#7bf6c6", "#ffce67", "#96cffd", "#f7a6ce", "#d2b5ff", "#8df0ff"];
const options = new URLSearchParams(location.search);
// The device preference wins even when a visitor follows an old shared link.
function systemEnglish() {
  const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of locales) {
    const primary = String(locale).toLowerCase().split(/[-_]/)[0];
    if (primary === "zh" || primary === "yue" || primary === "cmn") return false;
    if (primary === "en") return true;
  }
  return true;
}
let en = systemEnglish();
const t = (zh, eng) => (en ? eng : zh);
const state = {
  mode: 1,
  kind: "idle",
  cut: 0.28,
  token: 0,
  url: null,
  stream: null,
  hover: -1,
  boxes: [],
  active: [],
  width: 0,
  height: 0,
  frame: 0,
  clock: 0,
  lastDraw: 0,
  facing: "environment",
  example: false,
  manualMode: false,
  loading: true,
  ready: false,
  busy: false,
  rerun: false,
  lastTime: -1,
};
let engine,
  names = [],
  english = [],
  modelName;
const choice = options.get("model");
const initial = Object.prototype.hasOwnProperty.call(variants, choice) ? choice : Object.keys(variants)[0];
function error(msg = "", canCapture = false) {
  byId("message").textContent = msg;
  byId("error").hidden = !msg;
  byId("cameraFallback").hidden = !canCapture;
}
function title() {
  if (state.example) return t("骑行者 · 示例照片", "Cyclist · Example");
  if (state.kind === "camera") return t("实时相机", "Live camera");
  if (state.still) return t("相机快照", "Camera still");
  return state.title || t("准备画面…", "Preparing…");
}
function labels() {
  document.documentElement.lang = en ? "en" : "zh-CN";
  document.title = t("SwiftBox · 本地目标检测", "SwiftBox · Object detection") + " | SOARLAB";
  byId("language").textContent = t("EN", "中文");
  byId("language").setAttribute("aria-label", t("Switch to English", "切换到中文"));
  byId("home").href = "https://www.soar-lab.org/" + (en ? "" : "zh/") + "open-source/";
  document.querySelectorAll("[data-en]").forEach((el) => {
    if (!el.dataset.zh) el.dataset.zh = el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.zh;
  });
  canvas.setAttribute("aria-label", t("带目标框的检测画面", "Image with detection boxes"));
  byId("seek").setAttribute("aria-label", t("视频位置", "Seek video"));
  byId("name").textContent = title();
  const current = variant.value || initial;
  variant.replaceChildren();
  for (const [id, m] of Object.entries(variants)) {
    variant.add(new Option(t(m.title, m.en) + " · " + m.count + t(" 类", " classes"), id));
  }
  variant.value = current;
  if (modelName) {
    const v = variants[modelName],
      count = v.count;
    english = engine.labels;
    const spaced = { pottedplant: "potted plant", tvmonitor: "TV monitor", diningtable: "dining table" };
    names = en ? english.map((s) => spaced[s] || s.replace(/_/g, " ")) : kernels[count].labels;
    byId("categoryCount").textContent = t("支持 " + count + " 类物体 · 原理与限制", count + " classes · How it works and limits");
    byId("weight").textContent = v.kib + " KiB";
    byId("classes").textContent = names.join(t("、", ", "));
    byId("experimental").hidden = count !== 80;
    byId("method").textContent = t(
      "检测器使用方向梯度、颜色和局部纹理，通过线性模板和决策树打分，再用邻近框修正边界。分数表示排序，不代表正确概率。小目标和被遮挡物体容易漏检。",
      "The detector measures edges, color and texture. Linear templates and decision trees rank regions. Nearby boxes vote on the final boundaries. Scores are for ranking. Small and occluded objects are often missed."
    );
    byId("scores").textContent = v.metric
      ? t("原生 CPU 版实测，", "Native CPU evaluation, ") + v.metric[state.mode]
      : t("实验版本", "Experimental build");
    byId("limits").textContent = t(
      "单帧时间只统计浏览器内的 WebAssembly 检测。为减少内存占用，大图会缩至长边 1,600 像素以内，视频与相机缩至 720 像素以内。保存图使用画布尺寸，JSON 使用原图像素坐标。视频只导出当前帧。",
      "Frame time measures WebAssembly inference only. Images are limited to a 1,600 px long edge and video to 720 px. Image exports use the canvas resolution. JSON uses the original pixel coordinates. Video exports save the current frame."
    );
  }
  control();
}
function control() {
  const cam = state.kind === "camera",
    clip = state.kind === "video";
  byId("media").hidden = !cam && !clip;
  byId("seek").hidden = byId("time").hidden = !clip;
  byId("flip").hidden = byId("freeze").hidden = !cam;
  byId("play").hidden = !clip && !(cam && video.paused);
  byId("cam").classList.toggle("live", cam);
  byId("cam").querySelector("span").textContent = cam ? t("关闭相机", "Stop camera") : t("打开相机", "Use camera");
  byId("play").textContent = video.paused ? t("继续", "Play") : t("暂停", "Pause");
  byId("status").textContent = state.loading ? t("载入中", "Loading") : engine ? t("本机就绪", "On device") : t("载入失败", "Unavailable");
  byId("file").disabled = byId("cam").disabled = !engine;
  variant.disabled = state.loading || Object.keys(variants).length === 1;
  byId("stage").classList.toggle("empty", !state.width);
  byId("busy").hidden = !state.loading && !(state.busy && !state.ready);
  byId("save").disabled = byId("json").disabled = !state.ready;
}
const cached = new Map();
async function bytes(asset) {
  if (!remote) return base64(asset);
  if (!cached.has(asset)) {
    const u = new URL(asset, location.href);
    if (u.origin !== location.origin) throw new Error("Cross-origin asset");
    cached.set(
      asset,
      fetch(u, { credentials: "omit", referrerPolicy: "no-referrer" })
        .then(async (r) => {
          if (!r.ok) throw new Error("Missing " + asset);
          return new Uint8Array(await r.arrayBuffer());
        })
        .catch((e) => {
          cached.delete(asset);
          throw e;
        })
    );
  }
  return cached.get(asset);
}
async function switchModel(id) {
  const m = variants[id],
    k = kernels[m.count];
  state.loading = true;
  control();
  try {
    const [wasm, params] = await Promise.all([bytes(k.wasm), bytes(m.params)]);
    let runtime = wasm;
    if (k.scalar && !WebAssembly.validate(wasm)) runtime = await bytes(k.scalar);
    const next = await connectEngine(runtime, params);
    if (next.labels.length !== m.count) {
      next.close();
      throw new Error("Incompatible labels");
    }
    const prev = engine;
    engine = next;
    modelName = id;
    variant.value = id;
    if (prev) prev.close();
    state.ready = false;
    state.boxes = state.active = [];
    state.hover = -1;
    labels();
    error();
    if (state.width) {
      paint();
      infer();
    }
  } finally {
    state.loading = false;
    control();
  }
}
variant.onchange = async () => {
  try {
    await switchModel(variant.value);
  } catch (e) {
    variant.value = modelName;
    error(t("该模型载入失败。请检查网络后重试。", "Could not load this model. Check your connection and try again."));
  }
};
function changeLanguage(english) {
  en = english;
  labels();
  if (state.ready) results(true);
}
// A manual switch is local to this visit. Do not save a sticky override.
byId("language").onclick = () => changeLanguage(!en);
window.addEventListener("languagechange", () => changeLanguage(systemEnglish()));
function stop() {
  state.token++;
  state.rerun = false;
  state.hover = -1;
  cancelAnimationFrame(state.frame);
  video.onloadeddata = video.onseeked = video.onended = video.onerror = null;
  if (state.stream) {
    state.stream.getTracks().forEach((track) => track.stop());
    state.stream = null;
  }
  video.pause();
  video.srcObject = null;
  video.removeAttribute("src");
  video.load();
  if (state.url) URL.revokeObjectURL(state.url);
  state.url = null;
  state.kind = state.width ? "image" : "idle";
  control();
}
function setSize(w, h, name) {
  const maxSide = state.kind === "image" ? 1600 : 720;
  const f = Math.min(1, maxSide / Math.max(w, h));
  state.width = w;
  state.height = h;
  state.ready = false;
  state.active = state.boxes = [];
  state.hover = -1;
  canvas.width = source.width = Math.max(1, Math.round(w * f));
  canvas.height = source.height = Math.max(1, Math.round(h * f));
  state.still = false;
  state.title = name;
  byId("name").textContent = title();
  byId("dims").textContent = w + " × " + h;
  byId("count").textContent = byId("ms").textContent = "—";
  byId("items").replaceChildren();
  byId("blank").hidden = true;
  control();
}
function scaleBox(b) {
  const sx = state.width / canvas.width,
    sy = state.height / canvas.height;
  return [b.x0 * sx, b.y0 * sy, b.x1 * sx, b.y1 * sy].map((n) => Math.round(n * 100) / 100);
}
function paint(force = false) {
  ctx.drawImage(source, 0, 0);
  if (!byId("overlay").checked && !force) return;
  const z = Math.max(0.6, canvas.width / Math.max(220, canvas.clientWidth || 730));
  const line = Math.max(2, Math.round(2.5 * z)),
    size = Math.round(14 * z),
    height = Math.round(25 * z);
  const labels = [];
  ctx.font = "600 " + size + "px system-ui,sans-serif";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  for (let i = 0; i < state.active.length; i++) {
    const b = state.active[i],
      color = palette[i % palette.length];
    const alpha = state.hover < 0 || state.hover === i || force ? 1 : 0.28;
    ctx.globalAlpha = alpha;
    const left = Math.max(line / 2, b.x0),
      top = Math.max(line / 2, b.y0),
      w = Math.min(canvas.width - line / 2, b.x1) - left,
      h = Math.min(canvas.height - line / 2, b.y1) - top;
    ctx.strokeStyle = "rgba(13,31,43,.65)";
    ctx.lineWidth = line + 1.8 * z;
    ctx.strokeRect(left, top, w, h);
    ctx.strokeStyle = color;
    ctx.lineWidth = line;
    ctx.strokeRect(left, top, w, h);
    const text = names[b.label] + "  " + b.score.toFixed(2),
      ww = ctx.measureText(text).width + 15 * z;
    let x = Math.max(0, Math.min(canvas.width - ww, left - line / 2)),
      y = top >= height ? top - height : top;
    for (const l of labels) if (x < l.x + l.w && x + ww > l.x && Math.abs(l.y - y) < height) y = l.y + height;
    y = Math.max(0, Math.min(canvas.height - height, y));
    labels.push({ text, x, y, w: ww, color, alpha });
  }
  for (const l of labels) {
    ctx.globalAlpha = l.alpha;
    ctx.fillStyle = l.color;
    ctx.fillRect(l.x, l.y, l.w, height);
    ctx.fillStyle = "#0c2431";
    ctx.fillText(l.text, l.x + 7 * z, l.y + height / 2);
  }
  ctx.globalAlpha = 1;
}
function results(force) {
  state.active = state.boxes.filter((b) => b.score >= state.cut);
  paint();
  byId("count").textContent = state.active.length;
  if (!force && performance.now() - state.lastDraw < 160) return;
  state.lastDraw = performance.now();
  byId("ms").textContent = state.clock > 0 ? state.clock.toFixed(1) : "—";
  byId("blank").hidden = !!state.active.length;
  byId("items").replaceChildren(
    ...state.active.map((b, i) => {
      const li = document.createElement("li");
      li.innerHTML =
        '<span class="swatch" style="background:' +
        palette[i % palette.length] +
        ';box-shadow:0 0 0 1px #182b3822"></span><strong>' +
        names[b.label] +
        '</strong><span class="score">' +
        b.score.toFixed(3) +
        '</span><span class="loc">' +
        scaleBox(b).map(Math.round).join(" · ") +
        "</span>";
      li.onclick = () => {
        if (video.paused) {
          state.hover = state.hover === i ? -1 : i;
          paint();
        }
      };
      li.onmouseenter = () => {
        if (video.paused) {
          state.hover = i;
          li.classList.add("active");
          paint();
        }
      };
      li.onmouseleave = () => {
        state.hover = -1;
        li.classList.remove("active");
        paint();
      };
      return li;
    })
  );
  byId("json").disabled = byId("save").disabled = false;
}
// Preserve the exact frame being analysed. While a request is in flight only
// remember the latest user action. Never build up a queue of obsolete frames.
async function infer(force = true) {
  if (!engine || !state.width) return;
  if (state.busy) {
    state.rerun ||= force;
    return;
  }
  const token = state.token,
    mode = state.mode,
    active = engine;
  const w = source.width,
    h = source.height;
  state.busy = true;
  if (!state.ready) control();
  try {
    const ans = await active.detect(sourceCtx.getImageData(0, 0, w, h).data, w, h, mode);
    if (token !== state.token || active !== engine || mode !== state.mode) return;
    state.clock = ans.ms;
    state.boxes = ans.boxes;
    state.hover = -1;
    state.ready = true;
    results(force);
  } catch (e) {
    if (token === state.token && active === engine) {
      stop();
      error(t("无法完成检测。请重试或选择另一张图片。", "Detection failed. Please try another image."));
    }
  } finally {
    state.busy = false;
    byId("busy").hidden = !state.loading;
    if (state.rerun) {
      state.rerun = false;
      infer(true);
    }
  }
}
function imageSource(src, name, example = false) {
  const token = state.token;
  const img = new Image();
  img.onload = () => {
    if (token !== state.token) return;
    state.kind = "image";
    state.example = example;
    setSize(img.naturalWidth, img.naturalHeight, name);
    sourceCtx.fillStyle = "#ffffff";
    sourceCtx.fillRect(0, 0, source.width, source.height);
    sourceCtx.drawImage(img, 0, 0, source.width, source.height);
    paint();
    infer();
  };
  img.onerror = () => {
    if (token === state.token) error(t("无法读取图片，请尝试 JPG 或 PNG。", "The browser could not read this image. Try JPEG or PNG."));
  };
  img.src = src;
}
function videoFrame(force) {
  if (video.readyState < 2 || !video.videoWidth) return;
  if (state.busy && !force) return;
  if (state.width !== video.videoWidth || state.height !== video.videoHeight) {
    setSize(video.videoWidth, video.videoHeight, state.title);
  }
  sourceCtx.drawImage(video, 0, 0, source.width, source.height);
  if (!state.ready) paint();
  infer(force);
  if (Number.isFinite(video.duration) && video.duration > 0) {
    byId("seek").value = (1000 * video.currentTime) / video.duration;
    byId("time").textContent = video.currentTime.toFixed(1) + " / " + video.duration.toFixed(1) + " s";
  }
}
function loop() {
  cancelAnimationFrame(state.frame);
  if (video.paused || video.ended) {
    control();
    return;
  }
  if (!state.busy && video.currentTime !== state.lastTime && !document.hidden) {
    state.lastTime = video.currentTime;
    videoFrame(false);
  }
  state.frame = requestAnimationFrame(loop);
}
async function play() {
  const token = state.token;
  try {
    await video.play();
    if (token === state.token) {
      control();
      loop();
    }
  } catch (e) {
    if (token === state.token) {
      control();
      error(t("请点继续，或尝试其他视频格式。", "Press Play or try a different video format."));
    }
  }
}
function videoSource(src, name, isCamera = false) {
  const token = state.token;
  state.kind = isCamera ? "camera" : "video";
  state.lastTime = -1;
  state.example = false;
  state.title = name;
  control();
  video.onloadeddata = () => {
    if (state.token !== token) return;
    setSize(video.videoWidth, video.videoHeight, name);
    videoFrame(true);
    play();
  };
  video.onseeked = () => {
    if (video.paused) videoFrame(true);
  };
  video.onended = () => {
    videoFrame(true);
    control();
  };
  video.onerror = () => {
    if (state.token === token) {
      stop();
      error(t("视频无法播放，请更换本机支持的格式。", "Video could not be played. Try another format."), isCamera);
    }
  };
  if (isCamera) video.srcObject = src;
  else video.src = src;
}
function mode(n, manual = false) {
  state.mode = n;
  state.manualMode ||= manual;
  document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.mode) === n)));
  if (modelName) labels();
  if (manual && state.width) {
    state.ready = false;
    state.active = state.boxes = [];
    paint();
    infer();
  }
}
function openFile(file) {
  if (!file || !engine) return;
  error();
  stop();
  const clip = file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm|ogv|mkv)$/i.test(file.name);
  if (!state.manualMode) mode(clip ? 0 : 1);
  state.url = URL.createObjectURL(file);
  if (clip) videoSource(state.url, file.name);
  else imageSource(state.url, file.name);
}
function chooseSample() {
  error();
  stop();
  if (!state.manualMode) mode(1);
  imageSource(sample, "Cyclist", true);
}
async function camera(facing) {
  error();
  stop();
  const token = state.token;
  try {
    if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) throw new Error();
    state.facing = facing;
    const feed = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: facing }, width: { ideal: 960 }, frameRate: { ideal: 24, max: 30 } },
    });
    if (token !== state.token || document.hidden) {
      feed.getTracks().forEach((track) => track.stop());
      return;
    }
    feed.getVideoTracks()[0].onended = () => {
      if (token === state.token) stop();
    };
    state.stream = feed;
    if (!state.manualMode) mode(0);
    videoSource(feed, t("实时相机", "Live camera"), true);
  } catch (e) {
    if (state.token === token)
      error(
        t(
          "相机不可用。请在 Safari 或 Chrome 中允许相机权限，或选择本地文件。",
          "Camera unavailable. Allow camera access in Safari or Chrome, or select a local file."
        ),
        true
      );
  }
}
function freeze() {
  const cam = state.kind === "camera";
  if (video.readyState >= 2 && video.videoWidth && state.width) sourceCtx.drawImage(video, 0, 0, source.width, source.height);
  stop();
  if (cam) {
    state.title = "";
    state.still = true;
    byId("name").textContent = title();
  }
  if (state.width) {
    state.ready = false;
    state.active = state.boxes = [];
    paint();
    infer();
  }
}
byId("cam").onclick = () => (state.kind === "camera" ? freeze() : camera(state.facing));
byId("flip").onclick = () => camera(state.facing === "environment" ? "user" : "environment");
byId("freeze").onclick = freeze;
for (const input of ["file", "capture"]) {
  byId(input).onchange = (e) => {
    openFile(e.target.files[0]);
    e.target.value = "";
  };
}
byId("reset").onclick = chooseSample;
byId("play").onclick = () => {
  if (video.paused) {
    if (video.ended) video.currentTime = 0;
    play();
  } else {
    video.pause();
    control();
    videoFrame(true);
  }
};
byId("stop").onclick = freeze;
byId("seek").oninput = (e) => {
  if (Number.isFinite(video.duration)) video.currentTime = (video.duration * Number(e.target.value)) / 1000;
};
byId("overlay").onchange = () => paint();
byId("cut").oninput = (e) => {
  state.cut = Number(e.target.value) / 100;
  byId("val").textContent = state.cut.toFixed(2);
  if (state.ready) results(true);
};
document.querySelectorAll("[data-mode]").forEach((btn) => (btn.onclick = () => mode(Number(btn.dataset.mode), true)));
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 9000);
}
byId("save").onclick = () => {
  paint(true);
  canvas.toBlob((blob) => {
    if (blob) download(blob, "swiftbox.png");
  }, "image/png");
  paint();
};
byId("json").onclick = () => {
  const obj = {
    model: modelName,
    width: state.width,
    height: state.height,
    mode: ["fast", "balanced", "detail"][state.mode],
    threshold: state.cut,
    boxes: state.active.map((b) => ({
      id: b.label,
      label: english[b.label],
      name: names[b.label],
      score: Number(b.score.toFixed(6)),
      xyxy: scaleBox(b),
    })),
  };
  download(new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }), "swiftbox.json");
};
window.ondragover = (e) => {
  e.preventDefault();
  byId("stage").classList.add("over");
};
window.ondragleave = (e) => {
  if (!e.relatedTarget) byId("stage").classList.remove("over");
};
window.ondrop = (e) => {
  e.preventDefault();
  byId("stage").classList.remove("over");
  openFile(e.dataTransfer.files[0]);
};
window.addEventListener("pagehide", stop);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) return;
  if (state.kind === "camera") freeze();
  else if (state.kind === "video") {
    video.pause();
    control();
  }
});
(async () => {
  labels();
  try {
    await switchModel(initial);
    chooseSample();
  } catch (e) {
    error(
      t(
        "无法启动本机检测。请刷新页面，或换用支持 WebAssembly 的新版浏览器。",
        "Could not start the detector. Refresh the page or try a current browser that supports WebAssembly."
      )
    );
    control();
  }
})();
