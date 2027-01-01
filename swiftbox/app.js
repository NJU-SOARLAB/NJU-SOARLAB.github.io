"use strict";
const remote = true;
const kernels = {
  20: {
    code: "./swiftbox.cpp?v=da86325bd76e",
    cppbytes: 26884,
    wbytes: 39791,
    wasm: "./swiftbox.wasm?v=26b156e5ea5f",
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
    scalar: "./swiftbox-scalar.wasm?v=73c5cf9ae8c6",
    names: [
      "aeroplane",
      "bicycle",
      "bird",
      "boat",
      "bottle",
      "bus",
      "car",
      "cat",
      "chair",
      "cow",
      "diningtable",
      "dog",
      "horse",
      "motorbike",
      "person",
      "pottedplant",
      "sheep",
      "sofa",
      "train",
      "tvmonitor",
    ],
  },
  80: {
    code: "./swiftbox80.cpp?v=5e54c8c59a58",
    cppbytes: 26070,
    wbytes: 38019,
    wasm: "./swiftbox80.wasm?v=ea81866b9141",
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
    scalar: "./swiftbox80-scalar.wasm?v=ed6ab05a3226",
  },
};
const variants = {
  swiftbox: {
    filename: "swiftbox.cpp",
    title: "标准",
    en: "Standard",
    count: 20,
    source: 59917,
    pbytes: 33033,
    kib: "32.3",
    params: "./swiftbox.sbx?v=c4b679eaa5b1",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 29.04% · P 68.6% / R 16.7% @ 0.40",
      "VOC 2007 test · mAP@50 (11 pt) 33.58% · P 69.8% / R 22.0% @ 0.40",
      "VOC 2007 test · mAP@50 (11 pt) 38.12% · P 70.2% / R 26.0% @ 0.40",
      "VOC 2007 test · mAP@50 (11 pt) 45.05% · P 70.6% / R 32.1% @ 0.40",
    ],
    shared: "AP50 17.69% · AP50:95 7.18%",
    webShared: "AP50 17.56% · AP50:95 7.18%",
    ap: 45.0459,
    archive: "./SwiftBox-Core.zip?v=e0ba2b29b708",
    archiveBytes: 47945,
    web: "VOC 2007 test · mAP@50 (11 pt) 44.74% · P 70.3% / R 32.2% @ 0.40",
    curve: [
      233, 558, 261, 544, 288, 533, 312, 523, 336, 513, 358, 503, 379, 493, 399, 485, 418, 476, 436, 468, 454, 461, 469, 453, 485, 445, 498, 438, 512,
      431, 525, 424, 538, 417, 548, 411, 558, 405, 570, 400, 581, 395, 591, 389, 604, 384, 613, 378, 623, 373, 632, 369, 642, 365, 652, 359, 658, 354,
      665, 349, 672, 344, 677, 339, 684, 335, 690, 329, 697, 325, 703, 322, 709, 318, 714, 313, 718, 308, 726, 304, 733, 300, 738, 296, 743, 291, 747,
      287, 751, 283, 757, 279, 759, 273, 766, 269, 772, 264, 778, 261, 782, 256, 787, 253, 791, 248, 796, 244, 801, 239, 804, 235, 810, 232, 814, 227,
      820, 223, 824, 218, 828, 214, 832, 211, 837, 206, 843, 202, 845, 197, 853, 193, 856, 189, 859, 184, 862, 179, 866, 173, 871, 167, 872, 162, 874,
      155, 879, 149, 882, 144, 887, 139, 893, 134, 900, 128, 903, 121, 907, 115, 913, 108, 919, 102, 927, 96, 941, 89, 946, 83, 953, 77,
    ],
    maskAP: ["35.78%", "13.01%"],
    comparison: "max",
  },
  pocket: {
    filename: "swiftbox.cpp",
    title: "Pocket",
    en: "Pocket",
    count: 20,
    source: 51445,
    pbytes: 24561,
    kib: "24.0",
    params: "./pocket.sbx?v=c97bc3d62674",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 27.14% · P 59.2% / R 20.2% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 30.79% · P 57.5% / R 24.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 34.25% · P 56.4% / R 28.8% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 39.81% · P 56.4% / R 35.1% @ 0.28",
    ],
    ap: 39.813,
    comparison: "pocket",
    webShared: "AP50 14.68% · AP50:95 5.16%",
    web: "VOC 2007 test · mAP@50 (11 pt) 39.89%",
    maskAP: ["30.53%", "11.29%"],
  },
  nano: {
    filename: "swiftbox.cpp",
    title: "Nano",
    en: "Nano",
    count: 20,
    source: 42194,
    pbytes: 15310,
    kib: "15.0",
    params: "./nano.sbx?v=ab7ddc66c69d",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 23.41% · P 54.1% / R 16.9% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 24.43% · P 54.6% / R 18.5% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 30.62% · P 53.8% / R 25.5% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 36.12% · P 55.1% / R 30.9% @ 0.28",
    ],
    ap: 36.1176,
    comparison: "nano",
    webShared: "AP50 13.04% · AP50:95 4.65%",
    web: "VOC 2007 test · mAP@50 (11 pt) 35.97%",
    maskAP: ["28.20%", "10.00%"],
  },
  coco80: {
    filename: "swiftbox80.cpp",
    title: "扩展实验版",
    en: "Experimental",
    count: 80,
    source: 101233,
    pbytes: 75163,
    kib: "73.4",
    params: "./coco80.sbx?v=abde59a523ee",
    metric: [
      "COCO val2017 · AP50:95 2.66% · AP50 7.27% · P 55.7% / R 5.3% @ 0.28",
      "COCO val2017 · AP50:95 3.36% · AP50 9.15% · P 56.2% / R 6.9% @ 0.28",
      "COCO val2017 · AP50:95 4.22% · AP50 11.02% · P 57.7% / R 8.5% @ 0.28",
      "COCO val2017 · AP50:95 5.38% · AP50 13.45% · P 54.7% / R 11.7% @ 0.28",
    ],
    shared: "AP50 17.07% · AP50:95 6.27%",
    webShared: "AP50 16.95% · AP50:95 6.26%",
    web: "COCO val2017 · AP50 13.39% · AP50:95 5.38% · P 54.6% / R 11.7% @ 0.28",
    comparison: "coco80",
    maskAP: ["27.41%", "13.47%"],
  },
  s10: {
    filename: "s10.c",
    title: "S10",
    en: "S10",
    count: 20,
    compact: true,
    cut: 0.2,
    fixed: 512,
    height: 384,
    slots: 3,
    pbytes: 4462,
    cbytes: 9782,
    wbytes: 9789,
    wasm: "./s10.wasm?v=127d52859f22",
    code: "./s10.c?v=0295461d242a",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 26.25% · P 41.4% / R 23.6% @ 0.20",
      "VOC 2007 test · mAP@50 (11 pt) 26.25% · P 41.4% / R 23.6% @ 0.20",
      "VOC 2007 test · mAP@50 (11 pt) 26.25% · P 41.4% / R 23.6% @ 0.20",
      "VOC 2007 test · mAP@50 (11 pt) 26.25% · P 41.4% / R 23.6% @ 0.20",
    ],
    curve: [
      94, 410, 123, 393, 151, 376, 177, 360, 203, 345, 228, 332, 252, 319, 273, 307, 294, 296, 312, 284, 331, 274, 348, 266, 365, 258, 381, 250, 398,
      243, 414, 236, 429, 231, 441, 223, 451, 215, 464, 210, 476, 204, 489, 199, 501, 193, 514, 188, 523, 184, 532, 179, 541, 176, 549, 172, 560, 167,
      570, 163, 577, 158, 587, 155, 596, 151, 604, 147, 614, 143, 621, 140, 624, 135, 630, 132, 637, 129, 642, 125, 646, 122, 656, 119, 661, 116, 670,
      114, 679, 111, 681, 107, 687, 104, 692, 101, 695, 98, 698, 94, 703, 92, 708, 89, 711, 86, 712, 83, 724, 80, 729, 78, 739, 75, 746, 72, 753, 70,
      752, 66, 754, 62, 754, 60, 758, 58, 770, 55, 782, 54, 792, 52, 797, 48, 804, 46, 807, 42, 812, 39, 820, 36, 825, 34, 837, 32, 852, 30, 857, 27,
      882, 25, 879, 23, 893, 20, 898, 18, 915, 15, 933, 14, 946, 12, 938, 10, 958, 8, 958, 6, 939, 4,
    ],
    work: 4194304,
    scalar: "./s10-scalar.wasm?v=afbaa62c2ff2",
    tiny: "./s10.html?v=168a7a3b0f68",
    pageSize: 16548,
    ap: 26.2482,
    maskAP: ["20.60%", "7.43%"],
    webShared: "AP50 9.75% · AP50:95 3.87%",
    comparison: "s10",
  },
  duo: {
    filename: "duomask.c",
    title: "Duo",
    en: "Duo",
    count: 20,
    compact: true,
    cut: 0.21,
    fixed: 512,
    height: 384,
    slots: 3,
    pbytes: 2662,
    cbytes: 8913,
    wbytes: 9730,
    wasm: "./duomask.wasm?v=7479973cd518",
    code: "./duomask.c?v=01a3a04db5b4",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 24.22% · P 41.2% / R 20.9% @ 0.21",
      "VOC 2007 test · mAP@50 (11 pt) 24.22% · P 41.2% / R 20.9% @ 0.21",
      "VOC 2007 test · mAP@50 (11 pt) 24.22% · P 41.2% / R 20.9% @ 0.21",
      "VOC 2007 test · mAP@50 (11 pt) 24.22% · P 41.2% / R 20.9% @ 0.21",
    ],
    curve: [
      91, 398, 117, 377, 145, 360, 171, 344, 195, 327, 218, 312, 239, 297, 261, 286, 281, 275, 299, 264, 317, 253, 334, 245, 348, 237, 367, 230, 384,
      223, 399, 216, 412, 209, 425, 202, 436, 195, 452, 189, 464, 185, 474, 179, 487, 174, 496, 169, 509, 165, 519, 160, 527, 155, 537, 150, 546, 147,
      556, 142, 564, 138, 574, 134, 582, 130, 594, 127, 603, 124, 613, 122, 622, 119, 632, 115, 641, 112, 649, 108, 656, 105, 665, 102, 668, 99, 676,
      96, 684, 94, 690, 90, 695, 88, 700, 85, 706, 82, 713, 79, 723, 76, 731, 74, 732, 71, 740, 68, 745, 65, 748, 62, 752, 59, 763, 57, 762, 54, 766,
      51, 781, 49, 787, 47, 791, 45, 797, 43, 798, 40, 810, 37, 829, 35, 843, 32, 846, 31, 860, 29, 866, 26, 870, 24, 884, 22, 885, 20, 895, 18, 889,
      17, 906, 14, 899, 13, 925, 11, 927, 9, 927, 7, 938, 6, 925, 5, 945, 4, 939, 4, 963, 2,
    ],
    work: 4194304,
    scalar: "./duomask-scalar.wasm?v=31800b9edd9e",
    bundled: true,
    tiny: "./duo.html?v=7e57a615abf5",
    pageSize: 17125,
    ap: 24.2158,
    maskAP: ["18.06%", "6.21%"],
    webShared: "AP50 8.46% · AP50:95 3.25%",
    comparison: "duo",
  },
  c100: {
    filename: "c100.c",
    title: "C100",
    en: "C100",
    count: 20,
    compact: true,
    cut: 0.9,
    fixed: 512,
    height: 320,
    slots: 1,
    pbytes: 20,
    cbytes: 100,
    wbytes: 167,
    wasm: "./c100.wasm?v=d368bae330c1",
    code: "./c100.c?v=9afd5bc3788a",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 1.27% · P 2.8% / R 2.9% @ 0.90",
      "VOC 2007 test · mAP@50 (11 pt) 1.27% · P 2.8% / R 2.9% @ 0.90",
      "VOC 2007 test · mAP@50 (11 pt) 1.27% · P 2.8% / R 2.9% @ 0.90",
      "VOC 2007 test · mAP@50 (11 pt) 1.27% · P 2.8% / R 2.9% @ 0.90",
    ],
    measured: "1.27%",
    shuffled: "1.37%",
    repeats: 1000,
    tiny: "./c100.html?v=b2df4976bad9",
    pageSize: 3998,
    ap: 1.2661,
    comparison: "c100",
    webShared: "AP50 0.26% · AP50:95 0.06%",
    maskAP: ["1.69%", "0.09%"],
  },
  pin: {
    filename: "pin.c",
    title: "Pin",
    en: "Pin",
    count: 20,
    compact: true,
    cut: 0.6,
    fixed: 512,
    height: 512,
    slots: 1,
    pbytes: 20,
    cbytes: 196,
    wbytes: 319,
    wasm: "./pin.wasm?v=9ca3a8f75e11",
    code: "./pin.c?v=a587430eee0a",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 3.2% / R 0.8% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 3.2% / R 0.8% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 3.2% / R 0.8% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 3.2% / R 0.8% @ 0.60",
    ],
    asm: "./pin.S?v=d6ebbad709ce",
    abytes: 1067,
    native: "./pin-x64.bin?v=6fde3146fac3",
    x64: 100,
    tiny: "./pin.html?v=4b3b092b275b",
    pageSize: 4050,
    ap: 2.2204,
    comparison: "pin",
    webShared: "AP50 0.24% · AP50:95 0.07%",
    maskAP: ["1.72%", "0.14%"],
  },
  seed: {
    filename: "seed.c",
    title: "Seed",
    en: "Seed",
    count: 20,
    compact: true,
    cut: 0.6,
    fixed: 576,
    height: 320,
    slots: 1,
    pbytes: 40,
    cbytes: 353,
    wbytes: 532,
    wasm: "./seed.wasm?v=4c54c5ded8aa",
    code: "./seed.c?v=029bceb472b7",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 2.25% · P 4.2% / R 2.4% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.25% · P 4.2% / R 2.4% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.25% · P 4.2% / R 2.4% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.25% · P 4.2% / R 2.4% @ 0.60",
    ],
    asm: "./seed.S?v=7bea8e72ebd2",
    abytes: 1903,
    native: "./seed-x64.bin?v=2ed84670c36e",
    x64: 255,
    tiny: "./seed.html?v=eba8d1574f55",
    pageSize: 4255,
    ap: 2.2453,
    comparison: "seed",
    webShared: "AP50 0.45% · AP50:95 0.15%",
    maskAP: ["1.95%", "0.21%"],
  },
  c320: {
    filename: "c320.c",
    title: "C 568",
    en: "C 568",
    count: 20,
    compact: true,
    cut: 0.6,
    fixed: 568,
    height: 320,
    slots: 1,
    pbytes: 60,
    cbytes: 733,
    wbytes: 952,
    wasm: "./c320.wasm?v=75be8cf92df4",
    code: "./c320.c?v=105f6d6f43a0",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 6.1% / R 2.3% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 6.1% / R 2.3% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 6.1% / R 2.3% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.22% · P 6.1% / R 2.3% @ 0.60",
    ],
    ap: 2.2196,
    comparison: "c320",
    webShared: "AP50 0.49% · AP50:95 0.12%",
    maskAP: ["2.45%", "0.19%"],
  },
  byte: {
    filename: "byte.c",
    title: "Byte",
    en: "Byte",
    count: 20,
    compact: true,
    cut: 0.6,
    fixed: null,
    height: 320,
    slots: 1,
    pbytes: 60,
    cbytes: 824,
    wbytes: 1053,
    wasm: "./byte.wasm?v=997da0ee5eba",
    code: "./byte.c?v=a04a2511b094",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 2.81% · P 5.0% / R 3.1% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.81% · P 5.0% / R 3.1% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.81% · P 5.0% / R 3.1% @ 0.60",
      "VOC 2007 test · mAP@50 (11 pt) 2.81% · P 5.0% / R 3.1% @ 0.60",
    ],
    ap: 2.8136,
    comparison: "byte",
    webShared: "AP50 0.54% · AP50:95 0.12%",
    maskAP: ["2.28%", "0.20%"],
  },
  grain: {
    filename: "grain.c",
    title: "Grain",
    en: "Grain",
    count: 20,
    compact: true,
    cut: 0.28,
    fixed: 576,
    height: 320,
    slots: 1,
    pbytes: 240,
    cbytes: 997,
    wbytes: 1309,
    wasm: "./grain.wasm?v=3988c201dadf",
    code: "./grain.c?v=12a9ff0bb51f",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 3.66% · P 13.4% / R 3.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 3.66% · P 13.4% / R 3.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 3.66% · P 13.4% / R 3.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 3.66% · P 13.4% / R 3.3% @ 0.28",
    ],
    ap: 3.661,
    comparison: "grain",
    webShared: "AP50 0.59% · AP50:95 0.16%",
    maskAP: ["3.36%", "0.27%"],
  },
  fold: {
    filename: "fold.c",
    title: "Fold",
    en: "Fold",
    count: 20,
    compact: true,
    cut: 0.28,
    fixed: 576,
    height: 320,
    slots: 1,
    pbytes: 808,
    cbytes: 1791,
    wbytes: 2106,
    wasm: "./fold.wasm?v=dda37dcb4360",
    code: "./fold.c?v=33d9be8f510d",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 10.94% · P 24.5% / R 8.5% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 10.94% · P 24.5% / R 8.5% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 10.94% · P 24.5% / R 8.5% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 10.94% · P 24.5% / R 8.5% @ 0.28",
    ],
    ap: 10.9351,
    comparison: "fold",
    webShared: "AP50 1.52% · AP50:95 0.50%",
    maskAP: ["8.31%", "0.97%"],
  },
  trit: {
    filename: "trit.c",
    title: "Trit",
    en: "Trit",
    count: 20,
    compact: true,
    cut: 0.28,
    fixed: null,
    height: 320,
    slots: 1,
    pbytes: 942,
    cbytes: 2559,
    wbytes: 3693,
    wasm: "./trit.wasm?v=0b87c3e231fe",
    code: "./trit.c?v=20dde1bc79a0",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 7.23% · P 19.6% / R 7.2% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 7.23% · P 19.6% / R 7.2% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 7.23% · P 19.6% / R 7.2% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 7.23% · P 19.6% / R 7.2% @ 0.28",
    ],
    ap: 7.2341,
    comparison: "trit",
    webShared: "AP50 1.09% · AP50:95 0.36%",
    maskAP: ["5.54%", "0.83%"],
  },
  lite: {
    filename: "lite.c",
    title: "Lite",
    en: "Lite",
    count: 20,
    compact: true,
    cut: 0.28,
    fixed: null,
    height: 320,
    slots: 1,
    pbytes: 1802,
    cbytes: 3450,
    wbytes: 4553,
    wasm: "./lite.wasm?v=c4c349041f2d",
    code: "./lite.c?v=b54c6e5b26fb",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 8.62% · P 20.7% / R 8.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 8.62% · P 20.7% / R 8.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 8.62% · P 20.7% / R 8.3% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 8.62% · P 20.7% / R 8.3% @ 0.28",
    ],
    ap: 8.6186,
    comparison: "lite",
    webShared: "AP50 1.14% · AP50:95 0.38%",
    maskAP: ["7.09%", "0.95%"],
  },
  sweep: {
    filename: "sweep.c",
    title: "Sweep",
    en: "Sweep",
    count: 20,
    compact: true,
    cut: 0.28,
    fixed: 576,
    height: 320,
    slots: 3,
    pbytes: 1203,
    cbytes: 3387,
    wbytes: 4551,
    wasm: "./sweep.wasm?v=eab7ef6ee6ce",
    code: "./sweep.c?v=b03f791a727f",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 17.61% · P 34.7% / R 14.1% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 17.61% · P 34.7% / R 14.1% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 17.61% · P 34.7% / R 14.1% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 17.61% · P 34.7% / R 14.1% @ 0.28",
    ],
    ap: 17.6098,
    comparison: "sweep",
    webShared: "AP50 3.59% · AP50:95 1.18%",
    maskAP: ["13.31%", "2.78%"],
  },
  weave: {
    filename: "weave.c",
    title: "Weave",
    en: "Weave",
    count: 20,
    compact: true,
    cut: 0.28,
    fixed: 576,
    height: 320,
    slots: 3,
    pbytes: 2302,
    cbytes: 4585,
    wbytes: 5705,
    wasm: "./weave.wasm?v=962054997660",
    code: "./weave.c?v=5b4b78831a30",
    metric: [
      "VOC 2007 test · mAP@50 (11 pt) 21.40% · P 38.6% / R 16.0% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 21.40% · P 38.6% / R 16.0% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 21.40% · P 38.6% / R 16.0% @ 0.28",
      "VOC 2007 test · mAP@50 (11 pt) 21.40% · P 38.6% / R 16.0% @ 0.28",
    ],
    tiny: "./weave.html?v=bc4f732cef7d",
    pageSize: 11158,
    ap: 21.4003,
    maskAP: ["13.98%", "4.14%"],
    webShared: "AP50 5.15% · AP50:95 1.77%",
    comparison: "weave",
  },
};
const sample = "./cyclist.webp?v=1c88aae40c80";
const maskProgram = {
  code: "./swiftmask.c?v=ba7549a37203",
  wasm: "./swiftmask.wasm?v=1c56e3b42173",
  cbytes: 999,
  wbytes: 1512,
  promptIoU: ["73.79%", "75.27%"],
  voc: [
    "aeroplane",
    "bicycle",
    "bird",
    "boat",
    "bottle",
    "bus",
    "car",
    "cat",
    "chair",
    "cow",
    "diningtable",
    "dog",
    "horse",
    "motorbike",
    "person",
    "pottedplant",
    "sheep",
    "sofa",
    "train",
    "tvmonitor",
  ],
};
const overview = {
  max: {
    name: "Max",
    family: "swift",
    box: { size: 72824, cpu: 758.1649105, web: 625.2500001192, voc07: 0.4473515631, coco: 0.0717896621 },
    mask: { size: 74336, cpu: 773.7616675, web: 638.0000001192, voc07: 0.3578307728, coco: 0.0516078377, ade: 0.1342184912 },
  },
  duo: {
    name: "Duo",
    family: "swift",
    box: { size: 9730, cpu: 92.3540015, web: 87.1999999285, voc07: 0.2421584431, coco: 0.0324737328 },
    mask: { size: 9730, cpu: 109.47098, web: 98.3500000238, voc07: 0.1805995597, coco: 0.0257209635, ade: 0.0709164246 },
  },
  s10: {
    name: "S10",
    family: "swift",
    box: { size: 9789, cpu: 95.707238, web: 88.5500000715, voc07: 0.2624818453, coco: 0.0387363295 },
    mask: { size: 11301, cpu: 107.3568485, web: 101.5999999046, voc07: 0.2059901022, coco: 0.030523298, ade: 0.079247564 },
  },
  weave: {
    name: "Weave",
    family: "swift",
    box: { size: 5705, cpu: 20.5124425, web: 18.0, voc07: 0.2140026038, coco: 0.0177306334 },
    mask: { size: 7217, cpu: 32.218825, web: 30.8999999762, voc07: 0.1397943754, coco: 0.0161308616, ade: 0.0577167066 },
  },
  sweep: {
    name: "Sweep",
    family: "swift",
    box: { size: 4551, cpu: 15.91515, web: 12.8999998569, voc07: 0.1760976168, coco: 0.0118177999 },
    mask: { size: 6063, cpu: 29.618937, web: 25.5, voc07: 0.1330961196, coco: 0.0105087828, ade: 0.0430538267 },
  },
  lite: {
    name: "Lite",
    family: "swift",
    box: { size: 4553, cpu: 7.7594505, web: 6.5999999046, voc07: 0.0861856551, coco: 0.0038041735 },
    mask: { size: 6065, cpu: 25.2676705, web: 23.8999998569, voc07: 0.0709267608, coco: 0.0034569517, ade: 0.0154431082 },
  },
  trit: {
    name: "Trit",
    family: "swift",
    box: { size: 3693, cpu: 7.491306, web: 6.7000000477, voc07: 0.0723410631, coco: 0.003616476 },
    mask: { size: 5205, cpu: 23.017052, web: 22.2999999523, voc07: 0.0553883327, coco: 0.0028897761, ade: 0.0156182983 },
  },
  fold: {
    name: "Fold",
    family: "swift",
    box: { size: 2106, cpu: 2.355163, web: 3.2000000477, voc07: 0.109351104, coco: 0.0050033375 },
    mask: { size: 3618, cpu: 17.653373, web: 18.4000000954, voc07: 0.0830552584, coco: 0.0033309107, ade: 0.015589184 },
  },
  grain: {
    name: "Grain",
    family: "swift",
    box: { size: 1309, cpu: 2.1112075, web: 2.5, voc07: 0.0366103623, coco: 0.0015610059 },
    mask: { size: 2821, cpu: 20.7195295, web: 20.7500001192, voc07: 0.0335907661, coco: 0.0010273203, ade: 0.0094969798 },
  },
  byte: {
    name: "Byte",
    family: "swift",
    box: { size: 1053, cpu: 1.564679, web: 2.1000001431, voc07: 0.0281364377, coco: 0.0012355151 },
    mask: { size: 2565, cpu: 19.077179, web: 19.25, voc07: 0.0227655091, coco: 0.0005297302, ade: 0.0069368049 },
  },
  c320: {
    name: "C 568",
    family: "swift",
    box: { size: 952, cpu: 1.7600175, web: 2.7000000477, voc07: 0.0221955658, coco: 0.0011607106 },
    mask: { size: 2464, cpu: 19.6738635, web: 19.6999999285, voc07: 0.0245246442, coco: 0.0005469116, ade: 0.0069642873 },
  },
  seed: {
    name: "Seed",
    family: "swift",
    box: { size: 532, cpu: 1.203633, web: 1.7000000477, voc07: 0.0224531966, coco: 0.0014912535 },
    mask: { size: 2044, cpu: 17.188836, web: 17.75, voc07: 0.0194509938, coco: 0.0005781773, ade: 0.0061562178 },
  },
  pin: {
    name: "Pin",
    family: "swift",
    box: { size: 319, cpu: 1.849697, web: 2.8500000238, voc07: 0.022204051, coco: 0.0007324946 },
    mask: { size: 1831, cpu: 20.2412345, web: 20.4499999285, voc07: 0.017213833, coco: 0.0003350848, ade: 0.0060813211 },
  },
  c100: {
    name: "C100",
    family: "swift",
    box: { size: 167, cpu: 0.617827, web: 1.2000000477, voc07: 0.0126610633, coco: 0.0005920342 },
    mask: { size: 1679, cpu: 16.1150635, web: 16.3000000715, voc07: 0.0169466245, coco: 0.0002578853, ade: 0.0062356904 },
  },
  nano: {
    name: "Nano",
    family: "swift",
    box: { size: 55101, cpu: 651.0495705, web: 492.5, voc07: 0.3596599397, coco: 0.0464831848 },
    mask: { size: 56613, cpu: 649.1474315, web: 501.1000000238, voc07: 0.2820160362, coco: 0.0366111294, ade: 0.1119384983 },
  },
  pocket: {
    name: "Pocket",
    family: "swift",
    box: { size: 64352, cpu: 684.8020795, web: 541.6499998569, voc07: 0.39885158, coco: 0.0516371469 },
    mask: { size: 65864, cpu: 686.2568605, web: 555.0, voc07: 0.3053031956, coco: 0.0414247916, ade: 0.1300256698 },
  },
  coco80: {
    name: "COCO 80",
    family: "swift",
    box: { size: 113182, cpu: 910.785271, web: 756.0999999046, voc07: 0.3282870762, coco: 0.0626062397 },
    mask: { size: 114694, cpu: 909.465205, web: 766.1999999285, voc07: 0.2741173612, coco: 0.0504245743, ade: 0.1681442241 },
  },
  fast4: { name: "FastestDet W4", family: "nn", box: { size: 178424, cpu: 12.841495, web: 20.3500000238, voc07: 0.4577830893, coco: 0.1356030759 } },
  fast8: { name: "FastestDet INT8", family: "nn", box: { size: 348248, cpu: 8.80802, web: 35.8000000715, voc07: 0.5099101562, coco: 0.163979301 } },
  fast: { name: "FastestDet FP32", family: "nn", box: { size: 998169, cpu: 8.2488305, web: 19.1000001431, voc07: 0.5294894383, coco: 0.1790591438 } },
  v1: {
    name: "YOLO-Fastest 1.1 INT8",
    family: "nn",
    box: { size: 488222, cpu: 26.4732675, web: 94.4500000477, voc07: 0.3394338275, coco: 0.0728795787 },
  },
  v2: { name: "YOLO-FastestV2", family: "nn", box: { size: 512695, cpu: 5.91557, web: null, voc07: 0.5045054354, coco: 0.1557767368 } },
  v5w: {
    name: "YOLOv5n-seg W4",
    family: "nn",
    box: { size: 1076473, cpu: 109.4032205, web: 345.3999999762, voc07: 0.6250934532, coco: 0.2508392838 },
    mask: { size: 1076473, cpu: 109.5987955, web: 345.8999999762, voc07: 0.6128120102, coco: 0.207248166, ade: 0.3618361885 },
  },
  v5q: {
    name: "YOLOv5n-seg INT8",
    family: "nn",
    box: { size: 2230169, cpu: 55.767625, web: 236.3499999046, voc07: 0.6758326448, coco: 0.3021174667 },
    mask: { size: 2230169, cpu: 56.677857, web: 237.1499999762, voc07: 0.6624673113, coco: 0.2482387991, ade: 0.463248291 },
  },
  v5: {
    name: "YOLOv5n-seg FP32",
    family: "nn",
    box: { size: 8067994, cpu: 83.782644, web: 347.9499999285, voc07: 0.6797461943, coco: 0.3182344978 },
    mask: { size: 8067994, cpu: 84.261225, web: 347.6000000238, voc07: 0.6761871426, coco: 0.2547041561, ade: 0.4278899198 },
  },
  v11q: {
    name: "YOLO11n-seg INT8",
    family: "nn",
    box: { size: 4765172, cpu: 16.687527, web: 79.5, voc07: 0.7220647104, coco: 0.3241775278 },
    mask: { size: 4765172, cpu: 16.425653, web: 78.3999999762, voc07: 0.678293744, coco: 0.2543992404, ade: 0.4248564551 },
  },
  v11: {
    name: "YOLO11n-seg FP32",
    family: "nn",
    box: { size: 13141381, cpu: 28.392652, web: 120.7000000477, voc07: 0.7405011864, coco: 0.3414014995 },
    mask: { size: 13141381, cpu: 28.656376, web: 119.3499999046, voc07: 0.6950085314, coco: 0.2596320684, ade: 0.4239619122 },
  },
};
const photos = [
  {
    id: "cyclist",
    zh: "骑行者",
    en: "Cyclist",
    author: "Clem Onojeghuo",
    commons: "Man riding bicycle (Unsplash).jpg",
    url: "./cyclist.webp?v=1c88aae40c80",
  },
  {
    id: "tabby",
    zh: "虎斑猫",
    en: "Tabby",
    author: "Sarah Dorweiler",
    commons: "Tabby cat on a chair (Unsplash).jpg",
    url: "./samples/tabby.webp?v=95371a553a05",
  },
  {
    id: "car",
    zh: "老爷车",
    en: "Car",
    author: "John-Mark Kuznietsov",
    commons: "Yellow vintage car (Unsplash).jpg",
    url: "./samples/car.webp?v=f07556c47737",
  },
  {
    id: "sheep",
    zh: "羊群",
    en: "Sheep",
    author: "Ariana Prestes",
    commons: "Sheep in field (Unsplash).jpg",
    url: "./samples/sheep.webp?v=476fe577e692",
  },
  {
    id: "plane",
    zh: "飞机",
    en: "Plane",
    author: "Rob Schreckhise",
    commons: "Old propeller plane midair (Unsplash).jpg",
    url: "./samples/plane.webp?v=5afad5e2d2c5",
  },
  {
    id: "bird",
    zh: "翠鸟",
    en: "Bird",
    author: "Vincent van Zalinge",
    commons: "Perched blue and orange bird (Unsplash).jpg",
    url: "./samples/bird.webp?v=c289837b3664",
  },
  {
    id: "motorbike",
    zh: "摩托车",
    en: "Motorbike",
    author: "Simson Petrol",
    commons: "Yellow motorcycle parked (Unsplash).jpg",
    url: "./samples/motorbike.webp?v=1ba7dc6f4ebe",
  },
  {
    id: "dog",
    zh: "草地小狗",
    en: "Dog",
    author: "Rodion Kutsaev",
    commons: "Earnest dog in the grass (Unsplash).jpg",
    url: "./samples/dog.webp?v=518dbabae99e",
  },
  {
    id: "train",
    zh: "旧车厢",
    en: "Train",
    author: "Ryan Hafey",
    commons: "Derelict train carriage (Unsplash).jpg",
    url: "./samples/train.webp?v=d9f9c7339e3b",
  },
  { id: "horse", zh: "小马", en: "Horse", author: "Henry Chuy", commons: "Horse (Unsplash).jpg", url: "./samples/horse.webp?v=525de571c4c3" },
  {
    id: "station",
    zh: "站台",
    en: "Platform",
    author: "Mike Kotsch",
    commons: "Your train is arriving (Unsplash).jpg",
    url: "./samples/station.webp?v=2011c7da3f79",
  },
  {
    id: "plants",
    zh: "窗边绿植",
    en: "Plants",
    author: "Brina Blum",
    commons: "Green living room corner (Unsplash).jpg",
    url: "./samples/plants.webp?v=e543f52b4749",
  },
  { id: "boat", zh: "湖上小船", en: "Boat", author: "Alex Lesik", commons: "Lonely boat (Unsplash).jpg", url: "./samples/boat.webp?v=dc31ce197700" },
  {
    id: "cow",
    zh: "牧场",
    en: "Pasture",
    author: "mike anderson",
    commons: "Cow In The Pasture (Unsplash).jpg",
    url: "./samples/cow.webp?v=1458b1b7dabe",
  },
  {
    id: "blue-eyes",
    zh: "蓝眼猫",
    en: "Blue eyes",
    author: "Mikhail Vasilyev",
    commons: "Startled blue-eyed cat (Unsplash).jpg",
    url: "./samples/blue-eyes.webp?v=7c63e78dddea",
  },
  {
    id: "tv",
    zh: "老电视",
    en: "TV",
    author: "Adam Birkett",
    commons: "Old television on bus (Unsplash).jpg",
    url: "./samples/tv.webp?v=946c828fc32a",
  },
];
const thumbnails = "./samples/thumbs.webp?v=b6db042e4943";
async function startEngine(bytes, model) {
  let wasm;
  if (model.compact) {
    // The C detector chooses scores and boxes. The host supplies RGBA,
    // initializes output buffers and converts the packed output units.
    wasm = (await WebAssembly.instantiate(bytes, {})).instance.exports;
    const base = wasm.memory.buffer.byteLength;
    const call = (rgba, w, h, mode, overlap, threshold) => {
      if (w < 1 || h < 1 || w > 4096 || h > 4096 || rgba.length !== 4 * w * h || (model.fixed && (w !== model.fixed || h !== model.height)))
        throw new Error("Unsupported image dimensions");
      const output = base + rgba.length;
      const slots = 20 * model.slots;
      const scratch = output + slots * (model.packed ? 8 : 20);
      const diff = scratch + (model.work || 0) - wasm.memory.buffer.byteLength;
      if (diff > 0) wasm.memory.grow(Math.ceil(diff / 65536));
      new Uint8Array(wasm.memory.buffer, base, rgba.length).set(rgba);
      const t0 = performance.now();
      if (model.margins) {
        new Uint32Array(wasm.memory.buffer, output, slots).fill(0);
        wasm.d(output, base);
      } else if (model.packed) wasm.d(output, base);
      else if (model.work) wasm.d(base, output, scratch);
      else if (model.fixed) wasm.d(base, output);
      else wasm.d(base, w, h, output);
      const ms = performance.now() - t0;
      const boxes = [];
      if (model.margins) {
        const raw = new DataView(wasm.memory.buffer, output, slots * 4);
        for (let label = 0; label < slots; label++) {
          const v = raw.getUint32(label * 4, true),
            score = Math.fround((v & 1048575) / 1048575);
          if (score >= threshold)
            boxes.push({
              x0: ((v >>> 20) & 7) * 32,
              y0: ((v >>> 23) & 7) * 20,
              x1: 512 - ((v >>> 26) & 7) * 32,
              y1: 320 - (v >>> 29) * 20,
              score,
              label,
            });
        }
      } else if (model.packed) {
        // Pin and its x86-64 implementation use the same 8-byte records.
        // Coordinates are in 1/256 image units and the contrast in 1/(64² × 255).
        const raw = new DataView(wasm.memory.buffer, output, slots * 8);
        for (let label = 0; label < slots; label++) {
          const j = label * 8,
            score = Math.fround(raw.getUint32(j + 4, true) / 1044480);
          if (score >= threshold)
            boxes.push({
              x0: raw.getUint8(j) * 2,
              y0: raw.getUint8(j + 1) * 2,
              x1: raw.getUint8(j + 2) * 2,
              y1: raw.getUint8(j + 3) * 2,
              score,
              label,
            });
        }
      } else {
        const raw = new Float32Array(wasm.memory.buffer, output, slots * 5);
        for (let i = 0; i < slots; i++) {
          const j = i * 5,
            label = i % 20;
          if (raw[j + 4] >= threshold) boxes.push({ x0: raw[j], y0: raw[j + 1], x1: raw[j + 2], y1: raw[j + 3], score: raw[j + 4], label });
        }
      }
      boxes.sort((a, b) => b.score - a.score);
      return { boxes, ms, rasters: [[Math.max(320, w), Math.max(320, h)]] };
    };
    call.labels = model.names;
    return call;
  }
  // The module owns its allocator. No host functions are imported.
  wasm = (await WebAssembly.instantiate(bytes, {})).instance.exports;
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
  function detect(rgba, w, h, mode = 3, iou = [0.37, 0.37, 0.38, 0.45][mode], threshold = 0.01) {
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
    const rasters = [];
    for (let v = 0; v < 24; v++) {
      const packed = wasm.sb_dimensions(v);
      if (!packed) break;
      const w = packed >>> 16,
        h = packed & 65535;
      if (Math.min(w, h) < 320) throw new Error("Invalid detection raster");
      rasters.push([w, h]);
    }
    return { boxes, ms, rasters };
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
        const result = run(d.pixels, d.w, d.h, d.mode, undefined, 0.049);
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
    return { labels: run.labels, threaded: false, detect: async (pixels, w, h, mode) => run(pixels, w, h, mode, undefined, 0.049), close() {} };
  }
}

// The browser supplies RGBA and crop rectangles. The entire pixel classifier,
// including all class priors and seed handling, lives in the standalone Wasm.
async function openMasks(binary) {
  const { memory, m } = (await WebAssembly.instantiate(binary, {})).instance.exports;
  const base = memory.buffer.byteLength;
  let frame = -1,
    w = 0,
    h = 0;
  const reserve = (end) => {
    const missing = end - memory.buffer.byteLength;
    if (missing > 0) memory.grow(Math.ceil(missing / 65536));
  };
  return (request) => {
    if (request.rgba) {
      w = request.width;
      h = request.height;
      if (!Number.isInteger(w) || !Number.isInteger(h) || w < 320 || h < 320 || w * h > 16777216 || request.rgba.byteLength !== 4 * w * h)
        throw new Error("Mask raster");
      reserve(base + 4 * w * h);
      new Uint8Array(memory.buffer, base, 4 * w * h).set(request.rgba);
      frame = request.frame;
    }
    if (frame !== request.frame) throw new Error("Mask frame");
    const dest = base + w * h * 4;
    let ms = 0;
    const masks = request.regions.map(({ x, y, a, b, prior, strokes }) => {
      if (![x, y, a, b, prior].every(Number.isInteger) || x < 0 || y < 0 || a < 1 || b < 1 || x + a > w || y + b > h || prior < 0 || prior > 20)
        throw new Error("Mask rectangle");
      const n = a * b;
      const work = 4 * Math.ceil((dest + n) / 4);
      reserve(work + (2 * n + 71874) * 4);
      const labels = new Int8Array(memory.buffer, dest, n);
      labels.fill(0);
      for (const { value, r, points } of strokes) {
        const stamp = (cx, cy) => {
          for (let j = Math.max(0, Math.ceil(cy - r)); j <= Math.min(b - 1, cy + r); j++) {
            const dx = Math.sqrt(Math.max(0, r * r - (j - cy) * (j - cy)));
            const lo = Math.max(0, Math.ceil(cx - dx)),
              hi = Math.min(a - 1, Math.floor(cx + dx));
            if (hi >= lo) labels.fill(value, j * a + lo, j * a + hi + 1);
          }
        };
        let [px, py] = points[0];
        for (const [qx, qy] of points) {
          const steps = Math.max(1, Math.ceil(Math.hypot(qx - px, qy - py) / Math.max(0.5, r / 2)));
          for (let k = 1; k <= steps; k++) stamp(px + ((qx - px) * k) / steps, py + ((qy - py) * k) / steps);
          px = qx;
          py = qy;
        }
      }
      const start = performance.now();
      m(base, w, h, x, y, a, b, prior, dest, work);
      ms += performance.now() - start;
      return new Uint8Array(memory.buffer, dest, n).slice();
    });
    return { masks, ms };
  };
}

async function maskWorker(event) {
  try {
    if (event.data.init) {
      self.runMask = await openMasks(event.data.init);
      self.postMessage({ ready: true });
    } else {
      const result = self.runMask(event.data);
      self.postMessage(
        result,
        result.masks.map((a) => a.buffer)
      );
    }
  } catch (e) {
    self.postMessage({ error: e.message });
  }
}

async function connectMasks(binary) {
  let worker;
  try {
    const source = "const openMasks=" + openMasks.toString() + ";onmessage=" + maskWorker.toString();
    const address = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
    try {
      worker = new Worker(address);
    } finally {
      URL.revokeObjectURL(address);
    }
    const call = (message) =>
      new Promise((resolve, reject) => {
        worker.onmessage = (e) => (e.data.error ? reject(new Error(e.data.error)) : resolve(e.data));
        worker.onerror = (e) => {
          e.preventDefault();
          reject(new Error(e.message || "Worker"));
        };
        worker.postMessage(message, message.rgba ? [message.rgba.buffer] : []);
      });
    await call({ init: binary });
    return { call, close: () => worker.terminate() };
  } catch {
    worker?.terminate();
    return { call: await openMasks(binary), close() {} };
  }
}

function maskCounts(bits) {
  // Row-major run lengths. A leading zero preserves a foreground first pixel.
  const counts = [];
  let value = 0,
    n = 0;
  for (const bit of bits) {
    if (bit !== value) {
      counts.push(n);
      value = bit;
      n = 0;
    }
    n++;
  }
  counts.push(n);
  return counts;
}

function createMaskEditor() {
  const $ = byId,
    pick = $("maskPick"),
    masks = $("maskTask"),
    boxes = $("boxesTask");
  const input = document.createElement("canvas"),
    buffer = document.createElement("canvas");
  const inputCtx = input.getContext("2d", { willReadFrequently: true }),
    temp = buffer.getContext("2d");
  const aliases = {
    airplane: "aeroplane",
    motorcycle: "motorbike",
    potted_plant: "pottedplant",
    couch: "sofa",
    dining_table: "diningtable",
    tv: "tvmonitor",
  };
  const tools = ["addBox", "keep", "drop"];
  let enabled = options.get("task") === "segment",
    tool = "",
    drag = null,
    chosen,
    manual = [],
    items = [];
  let frame = 0,
    sent = -1,
    ms = 0,
    runner,
    loaded,
    pending = null,
    revision = 0;
  const isLive = () => state.kind === "camera" || (state.kind === "video" && !video.paused);
  const unit = (n) => fmt(n) + " B";
  const title = (b) => (b.manual ? t("手动框", "Manual box") : names[b.label]);
  const color = (i) => palette[i % palette.length];
  function info() {
    const bundled = !!variants[modelName]?.bundled;
    $("maskBadge").textContent = bundled ? t("内嵌", "Built in") : "+" + unit(maskProgram.cbytes);
    for (const [id, file, url, n] of [
      ["maskSource", "swiftmask.c", maskProgram.code, maskProgram.cbytes],
      ["maskWasm", "swiftmask.wasm", maskProgram.wasm, maskProgram.wbytes],
    ]) {
      const a = $(id);
      a.href = remote ? url : "data:application/octet-stream;base64," + url;
      a.download = file;
      a.textContent = file + " · " + unit(n);
    }
    const [generic, labeled] = maskProgram.promptIoU;
    $("maskNote").textContent = t(
      "给定标注框时，SwiftMask 在 VOC 2007 分割测试集的 607 个实例上平均 IoU 为 " + generic + "。额外给定类别时为 " + labeled + "。",
      "On 607 VOC 2007 test instances, SwiftMask averaged " + generic + " IoU with ground-truth boxes and " + labeled + " with both boxes and labels."
    );
    if (modelName) {
      const a = variants[modelName];
      const score = $("maskScore");
      score.hidden = !a.maskAP || (!a.compact && (engine.scalar || state.mode !== 3));
      if (!score.hidden)
        score.textContent = t(
          "全自动实例分割，包含漏检和误检。VOC 2007 分割测试集 210 张图，掩码 mAP@50 为 " +
            a.maskAP[0] +
            "。COCO val2017 的 20 个共有类别，掩码 AP50 为 " +
            a.maskAP[1] +
            "。",
          "Automatic instance masks include missed objects and false alarms. Mask mAP@50 was " +
            a.maskAP[0] +
            " on the 210 VOC 2007 segmentation test images. Mask AP50 was " +
            a.maskAP[1] +
            " on the 20 shared classes of COCO val2017."
        );
      $("maskCodeBytes").textContent = "C " + unit(maskProgram.cbytes);
      $("maskEngineBytes").textContent = "Wasm " + unit(maskProgram.wbytes);
      for (const id of ["maskPart", "maskCodeBytes", "maskEngineBytes"]) $(id).hidden = bundled;
      $("totalCodeBytes").textContent = t("源码 ", "Source ") + unit((a.cbytes || a.source) + (bundled ? 0 : maskProgram.cbytes));
      $("totalEngineBytes").textContent = "Wasm " + unit(engine.paramBytes + engine.codeBytes + (bundled ? 0 : maskProgram.wbytes));
    }
    canvas.setAttribute(
      "aria-label",
      enabled
        ? t("逐实例分割图，可选择目标或画框", "Instance masks. Select an object or draw a box.")
        : t("带目标框的检测画面", "Image with detection boxes")
    );
    pick.setAttribute("aria-label", t("选中目标", "Selected object"));
    renderControls();
  }
  function reset() {
    frame++;
    revision++;
    sent = -1;
    ms = 0;
    items = [];
    manual = [];
    chosen = null;
    drag = null;
    tool = "";
    renderControls();
  }
  function renderControls() {
    masks.setAttribute("aria-pressed", String(enabled));
    boxes.setAttribute("aria-pressed", String(!enabled));
    $("maskTools").hidden = !enabled;
    // The Duo header already reports the complete program, including masks.
    $("maskCost").hidden = !enabled || !!variants[modelName]?.bundled;
    const selected = modelName || initial;
    const comparison = selected === "swiftbox" ? "max" : selected;
    const report =
      (remote ? "./benchmarks/" : "https://www.soar-lab.org/swiftbox/benchmarks/") +
      "?task=" +
      (enabled ? "mask" : "box") +
      "&a=" +
      comparison +
      (comparison === "coco80" ? "&set=coco&scope=full" : "");
    if ($("benchLink").getAttribute("href") !== report) $("benchLink").href = report;
    updateOverview(selected, enabled);
    const ready = state.ready && !state.loading;
    const edit = enabled && ready && !isLive();
    const current = !!chosen?.mask;
    canvas.classList.toggle("draw", edit && !!tool);
    canvas.classList.toggle("pick", edit && !tool);
    if (!enabled) {
      document.querySelectorAll("#items li.selected").forEach((node) => node.classList.remove("selected"));
      return;
    }
    const opts = items.map((b, i) => i + 1 + " · " + title(b) + (b.manual ? "" : "  " + b.score.toFixed(2)));
    const text = JSON.stringify(opts);
    if (pick.dataset.key !== text) {
      pick.dataset.key = text;
      pick.replaceChildren(...(opts.length ? opts : [t("未选中物体", "No object")]).map((s, i) => new Option(s, String(i))));
    }
    pick.value = String(Math.max(0, items.indexOf(chosen)));
    pick.disabled = !edit || !items.length;
    for (const id of tools) {
      $(id).disabled = !edit || (id !== "addBox" && !current);
      $(id).setAttribute("aria-pressed", String(tool === id));
    }
    $("removeBox").hidden = !chosen?.manual;
    $("undoMask").disabled = !edit || !(chosen?.strokes?.length || chosen?.manual);
    $("cutoutPNG").disabled = $("maskPNG").disabled = !ready || !current || !!pending;
    const hint = isLive()
      ? t("暂停或定格后可手动修正。", "Pause or capture a frame to edit.")
      : tool === "addBox"
        ? t("在图上拖出紧贴物体的框。", "Drag a tight box around the object.")
        : tool === "keep"
          ? t("在框内涂抹需要保留的区域。", "Brush inside the box to keep pixels.")
          : tool === "drop"
            ? t("在框内涂抹要去掉的背景。", "Brush over unwanted background.")
            : !items.length
              ? t("点「框选」手动分割物体。", "Draw a box to segment an object.")
              : chosen?.mask?.empty
                ? t("没有选出前景，可用前景画笔修正。", "Empty mask. Mark the foreground.")
                : t("点选物体，可框选漏检目标或涂抹修正。", "Select an object, draw a new box or correct a mask.");
    $("maskHint").textContent = hint;
    $("maskTime").textContent = pending ? t("分割中…", "Segmenting…") : sent === frame && items.length ? ms.toFixed(1) + " ms" : "";
    document.querySelectorAll("#items li").forEach((node, i) => node.classList.toggle("selected", items[i] === chosen));
    if (ready) {
      $("json").disabled = $("save").disabled = !!pending || items.some((b) => !b.mask);
    }
  }
  function area(b) {
    const width = input.width,
      height = input.height;
    const x = Math.max(0, Math.min(width - 1, Math.floor((b.x0 * width) / canvas.width)));
    const y = Math.max(0, Math.min(height - 1, Math.floor((b.y0 * height) / canvas.height)));
    const a = Math.max(1, Math.min(width, Math.ceil((b.x1 * width) / canvas.width)) - x);
    const h = Math.max(1, Math.min(height, Math.ceil((b.y1 * height) / canvas.height)) - y);
    const key = english[b.label];
    const label = maskProgram.voc.indexOf(aliases[key] || key);
    return { x, y, a, b: h, prior: label < 0 ? 20 : label, strokes: b.strokes || [] };
  }
  function raster() {
    const scale = Math.max(320 / Math.min(source.width, source.height), Math.min(1, 1280 / Math.max(source.width, source.height)));
    const width = Math.round(source.width * scale),
      height = Math.round(source.height * scale);
    if (width * height > 16777216 || Math.max(width, height) > 16384) throw new Error("Mask raster too large");
    input.width = width;
    input.height = height;
    inputCtx.drawImage(source, 0, 0, width, height);
    return { width, height, rgba: inputCtx.getImageData(0, 0, width, height).data };
  }
  async function process() {
    while (enabled && state.ready) {
      if (!runner || loaded !== engine.maskAsset) {
        runner?.close();
        loaded = engine.maskAsset;
        runner = await connectMasks(await bytes(loaded));
        sent = -1;
        continue;
      }
      const active = items.filter((b) => !b.mask);
      if (!active.length) return;
      const generation = revision,
        current = frame;
      const data = sent === frame ? {} : raster();
      const regions = active.map(area);
      const result = await runner.call({ ...data, frame: current, regions });
      if (current !== frame || !enabled) continue;
      sent = current;
      if (generation !== revision) continue;
      ms = result.ms;
      for (let i = 0; i < active.length; i++) {
        const bits = result.masks[i];
        active[i].mask = { ...regions[i], bits, empty: !bits.includes(1) };
      }
      paint();
    }
  }
  function update() {
    if (enabled) {
      items = state.active.concat(manual);
      if (!items.includes(chosen)) chosen = items[0];
      if (!chosen && tool !== "addBox") tool = "";
      if (state.ready && !pending && items.some((b) => !b.mask)) {
        pending = process()
          .catch(() => {
            runner?.close();
            runner = null;
            sent = -1;
            toggle(false);
            error(t("无法运行分割器，已保留检测结果。", "Could not segment this image. Detections are still available."));
          })
          .finally(() => {
            pending = null;
            renderControls();
            if (enabled && state.ready && items.some((b) => !b.mask)) update();
          });
      }
    }
    renderControls();
    return pending;
  }
  function toggle(on) {
    enabled = on;
    revision++;
    tool = "";
    drag = null;
    state.hover = -1;
    if (on) $("overlay").checked = true;
    else if (state.ready) $("save").disabled = $("json").disabled = false;
    if (remote) {
      const u = new URL(location.href);
      if (on) u.searchParams.set("task", "segment");
      else u.searchParams.delete("task");
      try {
        history.replaceState(null, "", u);
      } catch {}
    }
    if (modelName) showBytes(variants[modelName]);
    info();
    update();
    if (state.width) paint();
  }
  function select(b) {
    if (!enabled || !b) return;
    chosen = b;
    tool = "";
    drag = null;
    state.hover = -1;
    renderControls();
    paint();
  }
  function drawMask(b, i, force) {
    if (!b.mask) return;
    const { x, y, a, b: h, bits } = b.mask;
    const hi = !force && (state.hover < 0 ? chosen === b : state.hover === i);
    const low = !force && state.hover >= 0 && !hi;
    const shade = parseInt(color(i).slice(1), 16);
    buffer.width = a;
    buffer.height = h;
    const pixels = temp.createImageData(a, h);
    const bytes = pixels.data;
    for (let k = 0; k < bits.length; k++) {
      if (!bits[k]) continue;
      const edge = k < a || k >= bits.length - a || k % a === 0 || (k + 1) % a === 0 || !bits[k - a] || !bits[k + a] || !bits[k - 1] || !bits[k + 1];
      bytes[4 * k] = shade >>> 16;
      bytes[4 * k + 1] = (shade >>> 8) & 255;
      bytes[4 * k + 2] = shade & 255;
      bytes[4 * k + 3] = edge ? 255 : hi ? 145 : 110;
    }
    temp.putImageData(pixels, 0, 0);
    ctx.globalAlpha = low ? 0.29 : 1;
    const sx = canvas.width / input.width,
      sy = canvas.height / input.height;
    ctx.drawImage(buffer, x * sx, y * sy, a * sx, h * sy);
    ctx.globalAlpha = 1;
  }
  function paintMasks(force) {
    if (!enabled) return false;
    for (let i = items.length - 1; i >= 0; i--) {
      if (!force && chosen === items[i]) continue;
      drawMask(items[i], i, force);
    }
    if (!force && chosen) drawMask(chosen, items.indexOf(chosen), false);
    if (!force && chosen && (tool === "keep" || tool === "drop" || chosen.mask?.empty || chosen.manual)) {
      const b = chosen;
      ctx.save();
      ctx.strokeStyle = color(items.indexOf(b));
      ctx.lineWidth = Math.max(2, canvas.width / 450);
      ctx.setLineDash([ctx.lineWidth * 3, ctx.lineWidth * 2]);
      ctx.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
      ctx.restore();
    }
    if (!force && drag) {
      ctx.save();
      ctx.strokeStyle = drag.mode === "drop" ? "#ff7868" : "#61ffb6";
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.lineWidth = drag.mode === "addBox" ? Math.max(2, canvas.width / 360) : drag.radius * 2;
      const [x, y] = drag.points[0],
        [X, Y] = drag.points[drag.points.length - 1];
      if (drag.mode === "addBox") ctx.strokeRect(x, y, X - x, Y - y);
      else {
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (const [u, v] of drag.points) ctx.lineTo(u, v);
        ctx.lineTo(X + 0.01, Y);
        ctx.stroke();
      }
      ctx.restore();
    }
    return true;
  }
  // CSS object-fit can letterbox tall pictures. Map pointer positions through
  // the actual drawn image, including the offset of both letterbox margins.
  function point(e, clamp) {
    const r = canvas.getBoundingClientRect(),
      w = canvas.width,
      h = canvas.height;
    const s = Math.min(r.width / w, r.height / h);
    const x = (e.clientX - r.left - r.width / 2) / s + w / 2,
      y = (e.clientY - r.top - r.height / 2) / s + h / 2;
    if (!clamp && (x < 0 || y < 0 || x > w || y > h)) return;
    return [Math.min(w, Math.max(0, x)), Math.min(h, Math.max(0, y)), s];
  }
  function hit(x, y) {
    let first;
    for (const b of items) {
      const a = b.mask;
      if (x < b.x0 || y < b.y0 || x >= b.x1 || y >= b.y1) continue;
      if (!first) first = b;
      if (!a) continue;
      const col = Math.floor((x * input.width) / canvas.width) - a.x,
        row = Math.floor((y * input.height) / canvas.height) - a.y;
      if (a.bits[row * a.a + col]) return b;
    }
    return first;
  }
  function finish(e, cancel = false) {
    if (!drag || drag.id !== e.pointerId) return;
    const cur = drag;
    drag = null;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    if (cancel) {
      paint();
      return;
    }
    cur.points.push(point(e, true));
    if (cur.mode === "addBox") {
      const [x, y, s] = cur.points[0],
        [X, Y] = cur.points[cur.points.length - 1];
      if (Math.min(Math.abs(X - x), Math.abs(Y - y)) * s < 4) {
        paint();
        return;
      }
      chosen = { manual: true, label: -1, x0: Math.min(x, X), y0: Math.min(y, Y), x1: Math.max(x, X), y1: Math.max(y, Y), strokes: [] };
      manual.push(chosen);
      tool = "";
    } else {
      if (!chosen?.mask) return;
      const { x, y } = chosen.mask;
      const points = cur.points.map(([a, b]) => [(a * input.width) / canvas.width - x, (b * input.height) / canvas.height - y]);
      (chosen.strokes ||= []).push({ value: cur.mode === "keep" ? 1 : -1, r: Math.max(1, (cur.radius * input.width) / canvas.width), points });
      chosen.mask = null;
    }
    revision++;
    update();
    paint();
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (!enabled || !state.ready || isLive() || !e.isPrimary || e.button !== 0 || drag) return;
    const pos = point(e, false);
    if (!pos) return;
    if (!tool) {
      select(hit(pos[0], pos[1]));
      return;
    }
    if (tool !== "addBox" && !chosen?.mask) return;
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, mode: tool, points: [pos], radius: (e.pointerType === "touch" ? 8 : 5) / pos[2] };
    paint();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    drag.points.push(point(e, true));
    if (!drag.painting) {
      drag.painting = true;
      requestAnimationFrame(() => {
        if (drag) {
          drag.painting = false;
          paint();
        }
      });
    }
  });
  canvas.addEventListener("pointerup", (e) => finish(e));
  canvas.addEventListener("pointercancel", (e) => finish(e, true));
  canvas.addEventListener("lostpointercapture", (e) => finish(e, true));
  pick.onchange = () => select(items[Number(pick.value)]);
  for (const key of tools)
    $(key).onclick = () => {
      tool = tool === key ? "" : key;
      drag = null;
      $("overlay").checked = true;
      if (tool) canvas.scrollIntoView({ block: "nearest" });
      renderControls();
      paint();
    };
  $("removeBox").onclick = () => {
    if (!chosen?.manual) return;
    manual = manual.filter((b) => b !== chosen);
    chosen = null;
    tool = "";
    revision++;
    update();
    paint();
  };
  $("undoMask").onclick = () => {
    if (chosen?.strokes?.length) {
      chosen.strokes.pop();
      chosen.mask = null;
      revision++;
      update();
      paint();
    } else if (chosen?.manual) $("removeBox").click();
  };
  function save(cutout) {
    if (!chosen?.mask) return;
    const { bits, x, y, a, b } = chosen.mask;
    const view = document.createElement("canvas");
    view.width = cutout ? a : input.width;
    view.height = cutout ? b : input.height;
    const c = view.getContext("2d");
    if (!cutout) {
      c.fillStyle = "black";
      c.fillRect(0, 0, view.width, view.height);
    }
    const image = cutout ? inputCtx.getImageData(x, y, a, b) : c.createImageData(a, b);
    for (let j = 0; j < bits.length; j++) {
      const i = j * 4;
      if (cutout) image.data[i + 3] = bits[j] * 255;
      else {
        image.data[i] = image.data[i + 1] = image.data[i + 2] = bits[j] * 255;
        image.data[i + 3] = 255;
      }
    }
    c.putImageData(image, cutout ? 0 : x, cutout ? 0 : y);
    view.toBlob((blob) => {
      if (blob) download(blob, cutout ? "swiftbox-cutout.png" : "swiftbox-mask.png");
    }, "image/png");
  }
  function json() {
    if (!enabled || items.some((b) => !b.mask)) return {};
    if (!items.length && sent !== frame) raster();
    return {
      task: "segment",
      maskRaster: [input.width, input.height],
      maskEncoding: "row-major runs starting with zero, within crop",
      instances: items.map((b, i) => {
        const { x, y, a, b: h, bits } = b.mask;
        return {
          detection: b.manual ? null : i,
          label: b.manual ? "region" : english[b.label],
          manual: !!b.manual,
          xyxy: scaleBox(b),
          crop: [x, y, a, h],
          counts: maskCounts(bits),
        };
      }),
    };
  }
  $("maskPNG").onclick = () => save(false);
  $("cutoutPNG").onclick = () => save(true);
  masks.onclick = () => toggle(true);
  boxes.onclick = () => toggle(false);
  return {
    info,
    reset,
    update,
    renderControls,
    paint: paintMasks,
    json,
    select,
    get enabled() {
      return enabled;
    },
    get pending() {
      return pending;
    },
  };
}

// Keep coincident ties. A point is dominated only if another measurement
// improves one displayed coordinate without worsening the other one.
function paretoPoints(rows, maximizeX = false) {
  const points = rows.filter((d) => Number.isFinite(d.x) && d.x > 0 && Number.isFinite(d.y));
  const cost = (d) => (maximizeX ? -d.x : d.x);
  return points.map((d) => ({
    ...d,
    front: !points.some((p) => cost(p) <= cost(d) && p.y >= d.y && (cost(p) < cost(d) || p.y > d.y)),
  }));
}

function paretoChart(root) {
  const escape = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  let config, width, focused, reveal, previousTap;
  const narrow = root.id === "homeChart";
  const measurer = document.createElement("canvas").getContext("2d");
  function draw() {
    if (!config || root.clientWidth < 1) return;
    width = root.clientWidth;
    const { rows, axis, metric, a, b, pick, limit } = config;
    const high = axis === "fps";
    const points = paretoPoints(rows, high);
    const edge = points.filter((p) => p.front).sort((p, q) => p.x - q.x);
    root.dataset.count = points.length;
    root.dataset.frontier = edge.length;
    if (!points.length) {
      root.textContent = t("此范围内没有可比的实测值。", "No comparable measurements for this selection.");
      return;
    }
    const mobile = width < 485;
    const height = narrow ? (mobile ? 211 : 236) : mobile ? 250 : 313;
    const left = mobile ? 35 : 45,
      right = width - (mobile ? 24 : 34);
    const top = 35,
      bottom = height - 34;
    const low = Math.min(...points.map((p) => p.x)),
      peak = Math.max(...points.map((p) => p.x));
    const log = peak / low > 8;
    const scale = (x) => (log ? Math.log10(x) : x);
    const range = scale(peak) - scale(low) || 1;
    const x0 = scale(low) - range * 0.044,
      x1 = scale(peak) + range * 0.044;
    const x = (value) => left + ((right - left) * (scale(value) - x0)) / (x1 - x0);
    const best = Math.max(...points.map((p) => p.y));
    const stepY = [0.01, 0.02, 0.05, 0.1, 0.2, 0.25].find((n) => best <= 5 * n) || 0.25;
    const nTicks = Math.max(2, Math.ceil(best / stepY));
    const y = (value) => bottom - ((bottom - top) * value) / (stepY * nTicks);
    const short = (v) => +v.toPrecision(3);
    const unit = axis === "size" ? "B" : axis === "rss" ? "MiB" : high ? "fps" : "ms";
    const amount = (v) => (axis === "size" ? fmt(v) + " B" : v.toFixed(v < 10 ? 2 : 1) + " " + unit);
    const tick = (v) =>
      axis === "size" ? (v >= 1e6 ? short(v / 1e6) + " MB" : v >= 1e3 ? short(v / 1e3) + " kB" : short(v) + " B") : String(short(v)) + " " + unit;
    const pct = (v) => (100 * v).toFixed(2) + "%";
    const hint = high ? t("越靠右上越好", "Better ↗") : t("越靠左上越好", "↖ Better");
    const label = escape(metric) + " ↑" + (config.scope ? " · " + escape(config.scope) : "");
    const name = (d) => d.name + " · " + amount(d.x) + " · " + metric + " " + pct(d.y) + (d.front ? t(" · 位于前沿", " · Pareto optimal") : "");
    for (const d of points) {
      d.px = x(d.x);
      d.py = y(d.y);
      d.active = d.key === a || d.key === b;
      d.neural = d.family === "nn";
    }
    let svg = `<svg class="pc-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="group" aria-label="${escape(config.title + " · " + metric)}">
      <text x="2" y="15" class="pc-axis">${label}</text>
      <text x="${width - 2}" y="15" text-anchor="end">${hint}${log ? t(" · 对数轴", " · log x") : ""}</text>`;
    for (let i = 0; i <= nTicks; i++) {
      const v = i * stepY,
        py = y(v);
      svg += `<path class="pc-grid" d="M${left} ${py} H${right}"/><text x="${left - 6}" y="${py + 4}" text-anchor="end">${Math.round(v * 100)}%</text>`;
    }
    const ticks = [];
    if (log) {
      for (let n = Math.floor(x0); n <= x1; n++) {
        for (const f of range > 2.5 ? [1] : [1, 2, 5]) {
          const v = f * 10 ** n;
          if (x(v) >= left - 2 && x(v) <= right + 2) ticks.push(v);
        }
      }
    } else {
      const steps = mobile ? 4 : 7,
        raw = range / steps,
        base = 10 ** Math.floor(Math.log10(raw));
      const step = base * [1, 2, 2.5, 5, 10].find((n) => n * base >= raw);
      for (let i = Math.ceil(x0 / step); i * step <= x1; i++) ticks.push(i * step);
    }
    let last = -100;
    for (const value of ticks) {
      const px = x(value);
      if (px - last < (mobile ? 44 : 54)) continue;
      last = px;
      svg += `<path class="pc-grid" d="M${px} ${top} V${bottom}"/><text x="${px}" y="${bottom + 24}" text-anchor="middle">${tick(value)}</text>`;
    }
    const path = edge.map((p, i) => (i ? `H${high ? edge[i - 1].px : p.px} V${p.py} H${p.px}` : `M${p.px} ${p.py}`)).join(" ");
    svg += `<path class="pc-area" d="${path} V${bottom} H${edge[0].px} Z"/><path class="pc-front" d="${path}"/>`;
    if (axis === "size" && limit && x(limit) > left && x(limit) < right)
      svg += `<path class="pc-limit" d="M${x(limit)} ${top - 5} V${bottom}"><title>${amount(limit)}</title></path>`;
    const order = [a, b, "s10", "duo", "v11", "max", "fast4", "c100", "fast", "v2", "weave", "v5w", "nano"];
    const priority = (p) => (order.includes(p.key) ? order.indexOf(p.key) : p.front ? 20 : 30);
    points.sort((p, q) => priority(p) - priority(q));
    // Place labels in unoccupied space, leaving both neighbouring markers
    // and the tick labels visible on small screens.
    const taken = points.map((p) => [p.px - 6, p.py - 6, p.px + 6, p.py + 6]);
    let labels = "",
      shown = 0;
    measurer.font = "600 " + (mobile ? 11 : 12) + "px system-ui";
    for (const p of points) {
      if (shown >= (mobile ? 4 : narrow ? 6 : 10)) break;
      if (!p.front && !p.active) continue;
      const caption = p.name;
      const w = measurer.measureText(caption).width + 5;
      for (const [dx, dy] of [
        [9, -14],
        [-w - 9, 10],
        [9, 10],
        [-w - 9, -14],
        [9, 0],
        [-w - 9, 0],
        [-w / 2, -19],
        [-w / 2, 19],
      ]) {
        const px = p.px + dx,
          py = p.py + dy;
        if (px < left || px + w > width - 2 || py < top - 6 || py > bottom - 3) continue;
        if (taken.some(([l, u, r, d]) => l < px + w && r > px && u < py + 8 && d > py - 8)) continue;
        taken.push([px, py - 9, px + w, py + 9]);
        shown++;
        labels += `<text class="pc-name ${p.neural ? "pc-nn" : "pc-ours"}" x="${px + 2}" y="${py + 4}">${escape(caption)}</text>`;
        break;
      }
    }
    svg += labels;
    for (const p of [...points].reverse()) {
      const r = p.active ? 6.5 : p.front ? 5 : 4.5;
      svg += `<g class="pc-mark ${p.neural ? "pc-nn" : "pc-ours"}${p.active ? " pc-active" : ""}" transform="translate(${p.px} ${p.py})" data-point="${p.key}" data-front="${p.front}" role="button" aria-label="${escape(name(p))}" tabindex="${p === points[0] ? 0 : -1}">
        <circle class="pc-hit" r="12"/>
        ${p.active ? '<circle class="pc-halo" r="10"/>' : ""}
        ${p.neural ? `<circle class="pc-shape" r="${r}"/>` : `<rect class="pc-shape" x="-${r}" y="-${r}" width="${2 * r}" height="${2 * r}" rx="1.6"/>`}
      </g>`;
    }
    root.innerHTML =
      svg +
      "</svg>" +
      `<div class="pc-key"><span><i></i>HeurSwiftBox</span>${points.some((d) => d.neural) ? '<span><i class="pc-dot"></i>' + t("神经网络", "Neural") + "</span>" : ""}
        <span><i class="pc-line"></i>${t("前沿", "Frontier")} ${edge.length}/${points.length}</span></div>
        <div class="pc-tip" role="status" hidden></div>`;
    const panel = root.querySelector("svg"),
      tip = root.querySelector(".pc-tip");
    const marks = [...panel.querySelectorAll("[data-point]")];
    const lookup = (key) => points.find((p) => p.key === key);
    const show = (point) => {
      focused = point?.key;
      tip.hidden = !point;
      for (const mark of marks) mark.classList.toggle("pc-focus", mark.dataset.point === focused);
      if (!point) return;
      tip.textContent = name(point);
      tip.style.top = (point.py > height / 2 ? 4 : height - tip.offsetHeight - 2) + "px";
    };
    reveal = (key) => show(lookup(key));
    const nearest = (event, cycle = false) => {
      const r = panel.getBoundingClientRect();
      const px = ((event.clientX - r.left) * width) / r.width,
        py = ((event.clientY - r.top) * height) / r.height;
      const dist = (d) => (d.px - px) ** 2 + (d.py - py) ** 2;
      const near = points.filter((p) => dist(p) < 196).sort((p, q) => dist(p) - dist(q) || p.key.localeCompare(q.key));
      if (!cycle || !near.length) return near[0];
      // Repeated taps step through tightly clustered or identical points.
      let index = 0;
      if (previousTap && Math.hypot(previousTap.px - px, previousTap.py - py) < 3) {
        index = (near.findIndex((p) => p.key === previousTap.key) + 1) % near.length;
      }
      previousTap = { px, py, key: near[index].key };
      return near[index];
    };
    panel.onpointermove = (e) => {
      if (e.pointerType !== "touch") show(nearest(e));
    };
    panel.onpointerleave = (e) => {
      if (e.pointerType !== "touch") show(null);
    };
    panel.addEventListener("focusin", (e) => reveal(e.target.dataset.point));
    panel.addEventListener("focusout", () => show(null));
    function activate(p, keyboard) {
      if (!p) {
        previousTap = null;
        show(null);
        return;
      }
      pick(p.key);
      const mark = root.querySelector('[data-point="' + p.key + '"]');
      if (keyboard) mark?.focus({ preventScroll: true });
      reveal(p.key);
    }
    panel.onclick = (e) => activate(e.detail ? nearest(e, true) : lookup(e.target.closest("[data-point]")?.dataset.point), false);
    panel.onkeydown = (e) => {
      const i = marks.indexOf(e.target);
      if (i < 0) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate(lookup(e.target.dataset.point), true);
      } else if (e.key === "Escape") show(null);
      else if (e.key.startsWith("Arrow")) {
        e.preventDefault();
        const target = marks[(i + (["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1) + marks.length) % marks.length];
        marks[i].setAttribute("tabindex", "-1");
        target.setAttribute("tabindex", "0");
        target.focus();
      }
    };
    if (focused) show(lookup(focused));
  }
  const resize = () => {
    if (root.clientWidth !== width) draw();
  };
  if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(resize)).observe(root);
  else addEventListener("resize", resize);
  return (next) => {
    if (config?.axis !== next.axis || config?.title !== next.title || config?.metric !== next.metric) previousTap = null;
    focused = null;
    config = next;
    draw();
  };
}

// Only the shared-category slices shown on the demo are embedded here.
// Changes to the chart do not switch the running detector.
const updateOverview = (() => {
  const el = (id) => document.getElementById(id);
  const panel = el("homePlot"),
    axis = el("homeAxis"),
    dataset = el("homeDataset");
  const draw = paretoChart(el("homeChart"));
  let last,
    task,
    activeTask,
    running,
    a,
    b,
    split = "voc07",
    horizontal = "size";
  function render() {
    const metric = split === "ade" ? "mIoU" : split === "coco" ? "AP" : "AP50";
    const title = split === "coco" ? "AP50–95" : split === "voc07" ? "mAP@50" : "mIoU";
    const rows = Object.entries(overview)
      .filter(([, m]) => m[task])
      .map(([key, m]) => ({
        key,
        name: m.name,
        family: m.family,
        x: m[task][horizontal],
        y: m[task][split],
      }));
    const url = new URL(remote ? "./benchmarks/" : "https://www.soar-lab.org/swiftbox/benchmarks/", location.href);
    url.search = new URLSearchParams({ task, set: split, scope: "common", a, b, axis: horizontal, metric });
    el("plotDetails").href = url.href;
    draw({
      rows,
      axis: horizontal,
      a,
      b,
      title: dataset.selectedOptions[0].text,
      metric: title,
      scope: (split === "ade" ? 11 : 20) + t(" 个共同类别", " shared classes"),
      pick(key) {
        if (overview[key].family === "nn") b = key;
        else a = key;
        render();
      },
    });
    el("homeCompare").textContent = overview[a].name + "  /  " + overview[b].name;
  }
  axis.onchange = () => {
    horizontal = axis.value;
    render();
  };
  dataset.onchange = () => {
    [task, split] = dataset.value.split("/");
    if (!overview[b][task]) b = "v5w";
    render();
  };
  return (key, masks) => {
    const stamp = key + "/" + masks + "/" + en;
    if (!overview || last === stamp) return;
    last = stamp;
    const mode = masks ? "mask" : "box";
    const selected = variants[key]?.comparison;
    if (!overview[selected]?.[mode]) {
      panel.hidden = true;
      return;
    }
    if (running !== selected || activeTask !== mode) {
      running = a = selected;
      if (task !== mode) b = masks ? "v5w" : "fast4";
      activeTask = task = mode;
      if (!masks && split === "ade") split = "voc07";
    }
    panel.hidden = false;
    const sets = [
      ["box/voc07", "VOC 2007 · " + t("检测", "boxes")],
      ["box/coco", "COCO 2017 · " + t("检测", "boxes")],
      ["mask/voc07", "VOC 2007 · " + t("实例分割", "masks")],
      ["mask/coco", "COCO 2017 · " + t("实例分割", "masks")],
      ["mask/ade", "ADE20K · " + t("语义分割", "semantic")],
    ];
    const axes = [
      ["size", t("文件大小", "File size")],
      ["cpu", "CPU · P50"],
      ["web", t("浏览器 · P50", "Web · P50")],
    ];
    dataset.replaceChildren(...sets.map(([k, n]) => new Option(n, k)));
    dataset.setAttribute("aria-label", t("图表数据集", "Chart dataset"));
    axis.setAttribute("aria-label", t("横轴", "Horizontal axis"));
    axis.replaceChildren(...axes.map(([k, v]) => new Option(v, k)));
    axis.value = horizontal;
    dataset.value = task + "/" + split;
    render();
  };
})();

function createGallery() {
  const bar = document.createElement("fieldset");
  bar.id = "samples";
  bar.disabled = true;
  const track = document.createElement("div");
  track.id = "sampleStrip";
  track.style.setProperty("--photos", 'url("' + thumbnails + '")');
  const selected = options.get("sample");
  const initial = photos.find((photo) => photo.id === selected) || photos[0];
  let pending = null;

  function step(delta) {
    const index = photos.indexOf(pending || state.example);
    const from = index < 0 ? (delta > 0 ? -1 : 0) : index;
    return (from + delta + photos.length) % photos.length;
  }
  function arrow(delta) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sample-arrow";
    button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
    button.onclick = () => chooseSample(photos[step(delta)]);
    return button;
  }
  const prev = arrow(-1),
    next = arrow(1);
  const buttons = photos.map((photo, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.sample = photo.id;
    button.setAttribute("aria-pressed", "false");
    button.style.backgroundPosition = ((i % 4) * 100) / 3 + "% " + (Math.floor(i / 4) * 100) / 3 + "%";
    button.append(document.createElement("span"));
    button.onclick = () => chooseSample(photo);
    track.append(button);
    return button;
  });
  bar.append(prev, track, next);
  byId("stage").before(bar);

  function translate() {
    bar.setAttribute("aria-label", t("示例照片", "Example photos"));
    prev.title = t("上一张示例", "Previous example");
    next.title = t("下一张示例", "Next example");
    prev.setAttribute("aria-label", prev.title);
    next.setAttribute("aria-label", next.title);
    for (const [i, button] of buttons.entries()) {
      const name = t(photos[i].zh, photos[i].en);
      button.firstChild.textContent = name;
      button.setAttribute("aria-label", i + 1 + " / " + photos.length + " · " + name);
    }
  }
  function title(photo) {
    return t(photo.zh, photo.en) + " · " + (photos.indexOf(photo) + 1) + " / " + photos.length;
  }
  function loading(photo) {
    pending = photo;
    const button = buttons[photos.indexOf(photo)];
    button.setAttribute("aria-busy", "true");
    reveal(button);
  }
  function reveal(button) {
    // Scroll just the thumbnail strip. Keep the user's view of the photo in place.
    const b = button.getBoundingClientRect(),
      r = track.getBoundingClientRect();
    if (b.left < r.left || b.right > r.right) track.scrollLeft += (b.left + b.right - r.left - r.right) / 2;
  }
  if (window.ResizeObserver)
    new ResizeObserver(() => {
      const button = buttons[photos.indexOf(pending || state.example)];
      if (button) reveal(button);
    }).observe(track);
  function cancel() {
    if (pending) buttons[photos.indexOf(pending)].removeAttribute("aria-busy");
    pending = null;
  }
  function sync(photo) {
    cancel();
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(photos[i] === photo)));
    if (photo) {
      byId("photoAuthor").textContent = photo.author;
      byId("photoLink").href = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(photo.commons.replaceAll(" ", "_"));
    }
    const url = new URL(location.href);
    if (photo && photo !== photos[0]) url.searchParams.set("sample", photo.id);
    else url.searchParams.delete("sample");
    if (location.href !== url.href) {
      try {
        history.replaceState(history.state, "", url);
      } catch {
        /* Embedded preview. */
      }
    }
  }
  track.onkeydown = (event) => {
    const index = buttons.indexOf(event.target);
    if (index === -1) return;
    const size = buttons.length;
    const keys = { ArrowLeft: (index + size - 1) % size, ArrowRight: (index + 1) % size, Home: 0, End: size - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const target = buttons[keys[event.key]];
    target.focus({ preventScroll: true });
    target.click();
  };
  return { bar, first: photos[0], initial, loading, cancel, sync, translate, title };
}

const byId = (id) => document.getElementById(id);
const fmt = (b) => b.toLocaleString(en ? "en-US" : "zh-CN");
const canvas = byId("canvas"),
  ctx = canvas.getContext("2d"),
  video = byId("video");
const source = document.createElement("canvas"),
  sourceCtx = source.getContext("2d", { willReadFrequently: true });
const variant = byId("variant");
const fixedCanvas = document.createElement("canvas");
fixedCanvas.width = 576;
fixedCanvas.height = 320;
const fixedCtx = fixedCanvas.getContext("2d", { willReadFrequently: true });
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
  mode: 3,
  kind: "idle",
  cut: 0.4,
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
  rasters: [],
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
  if (state.example) return gallery ? gallery.title(state.example) : t("骑行者 · 示例照片", "Cyclist · Example");
  if (state.kind === "camera") return t("实时相机", "Live camera");
  if (state.still) return t("相机快照", "Camera still");
  return state.title || t("准备画面…", "Preparing…");
}
function showComparisons() {
  const list = Object.entries(variants).filter(([, v]) => v.count === 20);
  byId("compare").hidden = list.length < 2;
  if (list.length < 2) return;
  byId("compareTitle").textContent = t("对比 " + list.length + " 款检测器", "Compare " + list.length + " detectors");
  const length = (v) => v.cbytes || v.source;
  list.sort((a, b) => length(a[1]) - length(b[1]));
  byId("compareRows").replaceChildren(
    ...list.map(([key, v]) => {
      const button = document.createElement("button");
      button.className = "columns";
      button.type = "button";
      button.setAttribute("aria-pressed", String(key === modelName));
      const wasm = v.wbytes || v.pbytes + kernels[v.count].wbytes;
      for (const field of [t(v.title, v.en), fmt(length(v)), fmt(wasm), v.ap.toFixed(2) + "%"]) {
        const cell = document.createElement("span");
        cell.textContent = field;
        button.appendChild(cell);
      }
      button.lastElementChild.style.setProperty("--ap", v.ap + "%");
      button.onclick = () => {
        if (state.loading) return;
        byId("compare").open = false;
        byId("compareTitle").focus({ preventScroll: true });
        if (key !== modelName) {
          variant.value = key;
          variant.dispatchEvent(new Event("change"));
        }
        byId("footprint").scrollIntoView({ block: "nearest" });
      };
      const row = document.createElement("div"),
        link = document.createElement("a");
      row.className = "compare-item";
      link.href = "#code-" + key;
      link.className = "open-code";
      link.setAttribute("aria-haspopup", "dialog");
      link.title = t("查看" + v.title + "源码", "View " + v.en + " source");
      link.setAttribute("aria-label", link.title);
      row.append(button, link);
      return row;
    })
  );
}
function quickModel() {
  if (maskEditor.enabled && variants.duo && modelName !== "duo") return "duo";
  return variants[modelName]?.compact ? "swiftbox" : "s10";
}
function showBytes(v) {
  const compact = !!v.compact;
  const size = (n) => n.toLocaleString(en ? "en-US" : "zh-CN") + " B";
  const exact = (n) => size(n) + " · " + (n / 1024).toFixed(3) + " KiB";
  const w = engine.codeBytes,
    p = engine.paramBytes;
  byId("footprint").hidden = false;
  showComparisons();
  byId("sizeLabel").textContent = v.x64 ? t("x86-64 含参数", "x86-64 + data") : compact ? t("内嵌参数表", "Data table") : t("模型大小", "Model size");
  byId("modelSize").textContent = size(v.x64 || v.pbytes);
  byId("modelSize").title = exact(v.x64 || v.pbytes);
  byId("sourceLabel").textContent = compact ? t("C 源码含参数", "C + data") : t("C++ 源码＋参数", "C++ + model");
  byId("sourceSize").textContent = size(compact ? v.cbytes : v.source);
  byId("sourceSize").title = exact(compact ? v.cbytes : v.source);
  const primary = compact && !v.x64 ? "sourceSize" : "modelSize";
  for (const field of ["sourceSize", "modelSize"]) byId(field).parentElement.classList.toggle("major", field === primary);
  byId("sourceFiles").hidden = compact;
  if (!compact) {
    const k = kernels[v.count],
      base = v.count === 20 ? "swiftbox" : "swiftbox80";
    const archive = byId("getArchive");
    archive.hidden = !v.archive;
    if (v.archive) {
      archive.href = v.archive;
      archive.download = "SwiftBox-Core.zip";
      archive.textContent = t("源码与参数 ZIP", "Source and model ZIP") + " · " + size(v.archiveBytes);
    }
    for (const [id, file, url, caption] of [
      ["getSource", base + ".cpp", k.code, t("下载 C++ 源码", "C++ source") + " · " + size(k.cppbytes)],
      ["getModel", modelName + ".sbx", v.params, t("模型参数", "Model weights") + " · " + size(p)],
      ["getWasm", base + (engine.scalar ? "-scalar" : "") + ".wasm", engine.scalar ? k.scalar : k.wasm, "Wasm · " + size(w)],
    ]) {
      const a = byId(id);
      a.href = remote ? url : "data:application/octet-stream;base64," + url;
      a.download = file;
      a.textContent = caption;
    }
  }
  byId("engineLabel").textContent = compact ? t("Wasm 含参数", "Wasm + data") : t("Wasm 含参数", "Wasm + model");
  byId("engineSize").textContent = size(w + p);
  byId("engineSize").title = exact(w + p);
  byId("byteDetails").textContent = v.x64
    ? t("浏览器使用 Wasm · 内嵌表 ", "Browser runs Wasm · Table ") + size(v.pbytes)
    : compact
      ? t("参数已内嵌 · 无外部导入", "Embedded data · Zero imports")
      : size(w) + t(" 程序 + ", " code + ") + size(p) + t(" 参数", " data");
  byId("measure").textContent =
    (compact
      ? t("C 文件和 Wasm 是同一算法的两种形式，大小分别计算。", "C and Wasm are two representations of one detector, measured separately.")
      : t("本机使用的 Wasm 和模型参数共 ", "This Wasm and its parameters total ") +
        size(p + w) +
        t("。C++ 推理源码连同参数共 ", ". C++ inference source plus parameters totals ") +
        size(v.source) +
        t("。", ".")) +
    t(
      " 均按文件实际字节计，不含网页、图片解码、界面和浏览器运行时。1 KiB 等于 1,024 B。",
      " Sizes are file bytes, excluding the page, image decoding, UI and browser runtime. 1 KiB equals 1,024 B."
    );
  const link = byId("quick");
  link.hidden = !variants.s10;
  link.disabled = state.loading && !engine;
  if (variants.s10) {
    const target = quickModel(),
      m = variants[target];
    link.textContent = target === "swiftbox" ? t("返回标准版 →", "Try Standard →") : m.en + " · C " + size(m.cbytes) + " →";
  }
  if (v.bundled) byId("byteDetails").textContent = t("Duo · 检测＋分割", "Duo · Boxes + masks");
  else if (v.work) byId("byteDetails").textContent = t("S10 · 20 类检测", "S10 · 20 classes");
  if (modelName === "c100") byId("byteDetails").textContent = t("压缩实验 · 误检率很高", "Size experiment · Many false alarms");
  if (variants.c100?.tiny && variants.pin?.tiny && variants.seed?.tiny && variants.weave?.tiny) {
    byId("tinyPages").hidden = false;
    byId("tinyTitle").textContent = remote
      ? t("极简相机 · 整页大小", "Mini camera · Full page size")
      : t("下载极简相机 · 整页大小", "Download mini camera · Full page size");
    for (const key of ["c100", "pin", "seed", "weave", "s10", "duo"]) {
      const m = variants[key],
        a = byId(key + "Page");
      a.href = remote ? m.tiny : "data:application/octet-stream;base64," + m.tiny;
      if (!remote) a.download = key + ".html";
      a.textContent = m.en + " · " + size(m.pageSize) + (remote ? " ↗" : " ↓");
    }
  }
}
function labels() {
  gallery?.translate();
  document.documentElement.lang = en ? "en" : "zh-CN";
  document.title = t("HeurSwiftBox · 本地检测与分割", "HeurSwiftBox · Detection and segmentation") + " | SOARLAB";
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
  updateRaster();
  const current = variant.value || initial;
  variant.replaceChildren();
  const standard = document.createElement("optgroup"),
    small = document.createElement("optgroup");
  standard.label = t("多目标检测", "Object detectors");
  small.label = t("极简 C 实验 · 含参数源码", "Single-file C · Experimental");
  for (const [id, m] of Object.entries(variants)) {
    const text = t(m.title, m.en) + " · " + (m.compact ? m.cbytes + " B" : m.count + t(" 类", " classes") + " · " + m.kib + " KiB");
    (m.compact && !m.work ? small : standard).appendChild(new Option(text, id));
  }
  variant.appendChild(standard);
  if (small.children.length) variant.appendChild(small);
  variant.value = current;
  const selected = modelName || initial;
  byId("viewSource").href = byId("modelCode").href = "#code-" + selected;
  byId("sourceFile").textContent = variants[selected].filename;
  byId("maskPart").title = t("查看 SwiftMask 源码", "View SwiftMask source");
  if (modelName) {
    const v = variants[modelName],
      count = v.count;
    english = engine.labels;
    const spaced = { pottedplant: "potted plant", tvmonitor: "TV monitor", diningtable: "dining table" };
    names = en ? english.map((s) => spaced[s] || s.replace(/_/g, " ")) : kernels[count].labels;
    byId("categoryCount").textContent = t("支持 " + count + " 类物体 · 原理与限制", count + " classes · How it works and limits");
    showBytes(v);
    byId("weight").textContent = v.compact ? t("含参数源码", "C + data") : v.kib + " KiB " + t("参数", "weights");
    byId("compact").hidden = !v.compact;
    byId("presetControls").hidden = !!v.compact;
    if (v.compact) {
      byId("asmLine").hidden = !v.asm;
      if (v.asm) {
        const a = byId("downloadAsm");
        a.href = remote ? v.asm : "data:application/octet-stream;base64," + v.asm;
        a.download = modelName + ".S";
        a.textContent = t("汇编源码", "Assembly") + " · " + v.abytes + " B";
        const raw = byId("nativeBytes");
        raw.textContent = ".text · " + v.x64 + " B";
        raw.title = t("下载 x86-64 机器码段，需由程序调用", "Download the x86-64 code section for use with a host program");
        raw.href = remote ? v.native : "data:application/octet-stream;base64," + v.native;
        raw.download = modelName + "-x64.bin";
      }
      byId("compactNote").textContent =
        v.slots === 3
          ? t(
              "多目标压缩实验，每类最多三个框。误检和漏检仍较多。",
              "Compact multi-object experiment. Up to three boxes per class. Expect false alarms and misses."
            )
          : t(
              "20 类极限压缩实验。每类最多一个框，误检和漏检都较多。",
              "20 classes. One box per class at most. Expect false alarms and missed objects."
            );
      if (v.work)
        byId("compactNote").textContent = t(
          "20 类 · 512 × 384。每类最多三个框。照片中的小物体容易漏检，可切回标准版高精度档。",
          "20 classes at 512 × 384. Up to three boxes per class. Small objects are often missed. For higher accuracy, use Standard in Max mode."
        );
      const name = v.bundled ? "duomask" : modelName;
      for (const [id, key, ext, label, total] of [
        ["downloadCode", "code", "c", t("下载 C", "C source"), v.cbytes],
        ["downloadWasm", engine.scalar ? "scalar" : "wasm", "wasm", "Wasm", engine.codeBytes],
      ]) {
        const link = byId(id);
        link.href = remote ? v[key] : "data:application/octet-stream;base64," + v[key];
        link.download = name + (key === "scalar" ? "-scalar" : "") + "." + ext;
        link.textContent = label + " · " + total + " B";
      }
      if (modelName === "c100")
        byId("compactNote").textContent = t(
          "仅供压缩实验。每类只有两个覆盖中心的候选框。VOC 2007 测试集 mAP@50 为 " +
            v.measured +
            "，随机打乱图片与输出的配对 " +
            fmt(v.repeats) +
            " 次，平均为 " +
            v.shuffled +
            "。定位不可靠。",
          "Compression experiment only. Both boxes per class cover the center. VOC 2007 test mAP@50 is " +
            v.measured +
            ". Shuffling outputs across images " +
            fmt(v.repeats) +
            " times averages " +
            v.shuffled +
            ". Localization is unreliable."
        );
    }
    byId("classes").textContent = names.join(t("、", ", "));
    byId("experimental").hidden = count !== 80;
    byId("method").textContent = t(
      "检测器使用方向梯度、颜色和局部纹理，通过线性模板和决策树打分，再用邻近框修正边界。分数表示排序，不代表正确概率。小目标和被遮挡物体容易漏检。",
      "The detector measures edges, color and texture. Linear templates and decision trees rank regions. Nearby boxes vote on the final boundaries. Scores are for ranking. Small and occluded objects are often missed."
    );
    if (v.compact)
      byId("method").textContent =
        t(
          "C 源文件包含特征提取、分类参数和框解码，编译出的 WebAssembly 没有外部函数导入。",
          "Each C source includes feature extraction, classifier parameters and box decoding. The Wasm module has zero imports."
        ) + (v.fixed ? t(" 浏览器将画面缩放为 ", " The browser resizes each frame to ") + v.fixed + " × " + v.height + t(" RGBA。", " RGBA.") : "");
    if (v.work)
      byId("method").textContent =
        v.en +
        t(
          " 在五种网格上测量梯度和局部纹理，用三值模板为候选框打分。邻近框投票后，按类别校正边界。参数全部内嵌，检测时另用 4 MiB 可复用工作区。",
          " measures gradients and texture on five grids. Ternary templates score regions. Nearby boxes vote on coordinates, then class-specific offsets refine the edges. All parameters are embedded. Detection reuses a 4 MiB scratch buffer."
        ) +
        (v.bundled
          ? t(" Duo 用更稀疏的模板，给同一个程序里的分割器留出空间。", " Duo uses sparser templates to fit the mask function in the same program.")
          : "");
    if (v.x64) {
      byId("measure").textContent += t(
        " x86-64 大小只计算含全部参数的机器码段，不含 ELF 容器。手机浏览器实际运行 Wasm。",
        " x86-64 size counts the complete machine-code section and parameters, excluding the ELF container. Mobile browsers run the Wasm version."
      );
      if (modelName === "pin")
        byId("method").textContent += t(
          " Pin 为每类比较两个区域的颜色，按明暗方向在两个框中选一个。C 和汇编都为每类输出 8 字节的整数坐标和对比度。仅适合研究压缩，容易误报和漏检。",
          " Pin compares two color regions per class. The sign of the difference selects one of two boxes. Both C and assembly return eight bytes of coordinates and contrast per class. Expect frequent misses and false alarms."
        );
    }
    if (modelName === "c100")
      byId("method").textContent = t(
        "C100 只读红色通道最高位，每个类别对应一条水平带。每类只有两个预设的边距组合。100 字节含 C 函数与常量。调用方提供已清零的输出区，把打包的分数和四条边距换算到原图。",
        "C100 reads one bit of red per pixel in 20 horizontal strips. Each class can select only two margin tuples. The 100 bytes include the C function and constants. The caller provides zeroed output and converts packed scores and margins to image units."
      );
    byId("scores").textContent = v.metric
      ? (v.compact ? t("C 和 Wasm 实测，", "C and Wasm, ") : t("原生 CPU 版实测，", "Native CPU evaluation, ")) + v.metric[state.mode]
      : t("实验版本", "Experimental build");
    if (!v.compact && v.web && state.mode === 3 && !engine.scalar) byId("scores").textContent = t("本页 Wasm 实测，", "Wasm benchmark, ") + v.web;
    const shared = byId("sharedScore"),
      webScore = (!engine.scalar || v.compact) && v.webShared;
    shared.hidden = (!v.compact && state.mode !== 3) || !(webScore || v.shared);
    if (!shared.hidden)
      shared.textContent =
        t("VOC 和 COCO 共有的 20 类", "20 classes shared by VOC and COCO") +
        " · COCO val2017 · " +
        t("5,000 张", "5,000 images") +
        " · " +
        (webScore ? "Wasm · " + webScore : "C++ · " + v.shared);
    if (modelName === "swiftbox")
      byId("method").textContent += t(
        " 标准版还沿物体四边测量颜色变化，再校正两次位置。",
        " Standard also measures color changes along each edge and refines the box twice."
      );
    if (!v.compact && state.mode === 3)
      byId("method").textContent += t(
        " 合并视图时，小目标在粗网格中的权重较低。",
        " When combining views, the detector gives coarse grids less weight for small objects."
      );
    byId("modeNote").textContent = [
      t("一次扫描，适合实时预览。", "One pass for live preview."),
      t("一次扫描，保留更多候选框。", "One pass with more candidate regions."),
      t("综合三个视图，改善定位。", "Three views refine box positions."),
      t("综合 18 个视图，共用同一份参数。", "18 views share one model."),
    ][state.mode];
    byId("limits").textContent = t(
      "单帧时间只统计浏览器内的 WebAssembly 检测。每次检测的短边至少 320 像素。预览会缩放大图和视频，低分辨率素材会标记放大。保存图使用画布尺寸，JSON 使用原图像素坐标。视频只导出当前帧。",
      "Frame time measures WebAssembly inference only. Every pass analyzes a raster at least 320 pixels on its short edge. Large previews are scaled down. Smaller originals are marked as upscaled. Image exports use the canvas resolution. JSON uses the original pixel coordinates. Video exports save the current frame."
    );
  }
  maskEditor.info();
  updateMetrics();
  control();
}
function updateMetrics() {
  const point = byId("pr"),
    series = variants[modelName]?.curve;
  point.hidden = !series || (!variants[modelName].compact && (state.mode !== 3 || !!engine?.scalar));
  if (point.hidden) return;
  const k = 2 * (Math.round(state.cut * 100) - 5);
  const val = (j) => (series[j] / 10).toFixed(1) + "%";
  point.textContent = t("VOC 2007 测试集 · 精确率 ", "VOC 2007 test · Precision ") + val(k) + t(" · 召回率 ", " · Recall ") + val(k + 1);
}
function updateRaster() {
  const mark = Math.min(state.width, state.height) < 320 ? t(" · 放大", " · upscaled") : "";
  const sizes = state.rasters.map((pair) => pair.join("×"));
  byId("raster").textContent = sizes.length
    ? (sizes.length <= 3
        ? sizes.join(" · ")
        : t(sizes.length + " 轮 · 最短边 ", sizes.length + " passes · Min. side ") + Math.min(...state.rasters.flat()) + " px") + mark
    : "—";
  byId("allRasters").textContent = sizes.length ? t("实际检测尺寸为 ", "Analysis dimensions are ") + sizes.join(" · ") + mark : "";
  byId("raster").title = sizes.join(" / ");
}
function control() {
  if (gallery) gallery.bar.disabled = !engine || state.loading;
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
  byId("quick").disabled = state.loading;
  byId("stage").classList.toggle("empty", !state.width);
  byId("busy").hidden = !state.loading && !(state.busy && !state.ready);
  byId("save").disabled = byId("json").disabled = !state.ready;
  maskEditor.renderControls();
}
const cached = new Map();
async function bytes(asset) {
  if (!remote) return base64(asset);
  if (!cached.has(asset)) {
    const u = new URL(asset, location.href);
    if (u.origin !== location.origin) throw new Error("Cross-origin asset");
    const get = async () => {
      // A fresh deploy can momentarily mix a cached file with a new page.
      for (let i = 0; ; i++) {
        try {
          const r = await fetch(u, { cache: i ? "reload" : "default", credentials: "omit", referrerPolicy: "no-referrer" });
          if (!r.ok) throw new Error("Missing " + asset);
          const data = new Uint8Array(await r.arrayBuffer());
          if (!data.length || data[0] === 60) throw new Error("Invalid response");
          return data;
        } catch (e) {
          if (i >= 2) throw e;
          await new Promise((resolve) => setTimeout(resolve, 240 * (i + 1)));
        }
      }
    };
    cached.set(
      asset,
      get().catch((e) => {
        cached.delete(asset);
        throw e;
      })
    );
  }
  return cached.get(asset);
}
// Thresholds are specific to each detector, which may use a different score scale.
const cutByModel = new Map();
// Validate a module with i8x16.splat before choosing which binary to fetch.
// Older browsers only need the scalar file.
function supportsSIMD() {
  return WebAssembly.validate(Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 8, 1, 6, 0, 65, 0, 253, 15, 11));
}
async function switchModel(id) {
  const m = variants[id],
    k = kernels[m.count];
  state.loading = true;
  control();
  try {
    const program = m.compact ? m : k;
    const scalar = !!program.scalar && !supportsSIMD();
    const asset = scalar ? program.scalar : program.wasm;
    const [runtime, params] = await Promise.all([
      bytes(asset),
      m.compact
        ? {
            compact: true,
            margins: id === "c100",
            packed: id === "pin",
            names: k.names,
            fixed: m.fixed,
            height: m.height,
            slots: m.slots,
            work: m.work,
          }
        : bytes(m.params),
    ]);
    const next = await connectEngine(runtime, params);
    if (next.labels.length !== m.count) {
      next.close();
      throw new Error("Incompatible labels");
    }
    next.scalar = scalar;
    next.codeBytes = runtime.byteLength;
    next.maskAsset = m.bundled ? asset : maskProgram.wasm;
    next.paramBytes = m.compact ? 0 : params.byteLength;
    const prev = engine;
    engine = next;
    modelName = id;
    variant.value = id;
    const fallback = m.cut ?? (id === "swiftbox" ? 0.4 : 0.28);
    state.cut = cutByModel.get(id) ?? fallback;
    byId("cut").value = Math.round(state.cut * 100);
    byId("val").textContent = state.cut.toFixed(2);
    if (prev) prev.close();
    clearResults();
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
byId("quick").onclick = () => {
  if (state.loading) return;
  variant.value = quickModel();
  variant.dispatchEvent(new Event("change"));
};
variant.onchange = async () => {
  try {
    await switchModel(variant.value);
  } catch (e) {
    variant.value = modelName;
    error(t("该模型载入失败。请检查网络后重试。", "Could not load this model. Check your connection and try again."));
  }
  if (remote && modelName) {
    const u = new URL(location.href);
    if (modelName === "swiftbox") u.searchParams.delete("model");
    else u.searchParams.set("model", modelName);
    try {
      history.replaceState(null, "", u);
    } catch {}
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
  gallery?.cancel();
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
function clearResults() {
  state.ready = false;
  state.active = state.boxes = [];
  state.hover = -1;
  maskEditor.reset();
  state.rasters = [];
  updateRaster();
  byId("count").textContent = byId("ms").textContent = "—";
  byId("items").replaceChildren();
  byId("blank").hidden = true;
  byId("save").disabled = byId("json").disabled = true;
}
function setSize(w, h, name) {
  const maxSide = state.kind === "image" ? 1600 : 720;
  // If a long phone video needs more than the ordinary preview budget,
  // preserve its short edge. Only exceptionally long panoramas hit 4096.
  const f = Math.min(1, 4096 / Math.max(w, h), Math.max(320 / Math.min(w, h), maxSide / Math.max(w, h)));
  state.width = w;
  state.height = h;
  clearResults();
  canvas.width = source.width = Math.max(1, Math.round(w * f));
  canvas.height = source.height = Math.max(1, Math.round(h * f));
  state.still = false;
  state.title = name;
  byId("name").textContent = title();
  byId("dims").textContent = w + " × " + h;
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
  const segmenting = maskEditor.paint(force);
  const z = Math.max(0.6, canvas.width / Math.max(220, canvas.clientWidth || 730), canvas.height / Math.max(160, canvas.clientHeight || 640));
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
    if (segmenting && b.mask) continue;
    ctx.strokeStyle = "rgba(13,31,43,.65)";
    ctx.lineWidth = line + 1.8 * z;
    ctx.strokeRect(left, top, w, h);
    ctx.strokeStyle = color;
    ctx.lineWidth = line;
    ctx.strokeRect(left, top, w, h);
    const text = names[b.label] + "  " + b.score.toFixed(2),
      ww = ctx.measureText(text).width + 15 * z;
    // Keep captions off faces and other detected regions where there is room.
    let x = 0,
      y = 0,
      cost = Infinity;
    const right = left + w,
      bottom = top + h;
    const ys = top + bottom > canvas.height ? [bottom, top - height] : [top - height, bottom];
    const tag = [
      [left, ys[0]],
      [left, ys[1]],
      [right - ww, ys[0]],
      [right - ww, ys[1]],
      [right, top],
      [left - ww, top],
      [left, top],
    ];
    for (const [px, py] of tag) {
      const tx = Math.max(0, Math.min(canvas.width - ww, px)),
        ty = Math.max(0, Math.min(canvas.height - height, py));
      const area = (l, t, r, b) => Math.max(0, Math.min(tx + ww, r) - Math.max(tx, l)) * Math.max(0, Math.min(ty + height, b) - Math.max(ty, t));
      let loss = 0;
      for (const l of labels) loss += 8 * area(l.x, l.y, l.x + l.w, l.y + height);
      for (const obj of state.active) loss += area(obj.x0, obj.y0, obj.x1, obj.y1);
      if (loss < cost) {
        x = tx;
        y = ty;
        cost = loss;
      }
      if (!cost) break;
    }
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
  maskEditor.update();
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
      li.tabIndex = 0;
      li.setAttribute("role", "button");
      li.onclick = () => {
        if (video.paused) {
          if (maskEditor.enabled) maskEditor.select(b);
          else {
            state.hover = state.hover === i ? -1 : i;
            paint();
          }
        }
      };
      li.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          li.click();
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
  maskEditor.renderControls();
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
    const fixed = variants[modelName].fixed;
    const fw = fixed || w,
      fh = fixed ? variants[modelName].height : h;
    if (fixed) {
      if (fixedCanvas.width !== fw) fixedCanvas.width = fw;
      if (fixedCanvas.height !== fh) fixedCanvas.height = fh;
      fixedCtx.drawImage(source, 0, 0, fw, fh);
    }
    const data = (fixed ? fixedCtx : sourceCtx).getImageData(0, 0, fw, fh).data;
    const ans = await active.detect(data, fw, fh, mode);
    if (fixed)
      for (const b of ans.boxes) {
        b.x0 *= w / fw;
        b.x1 *= w / fw;
        b.y0 *= h / fh;
        b.y1 *= h / fh;
      }
    if (token !== state.token || active !== engine || mode !== state.mode) return;
    state.clock = ans.ms;
    state.boxes = ans.boxes;
    state.rasters = ans.rasters;
    updateRaster();
    state.hover = -1;
    maskEditor.reset();
    state.ready = true;
    results(force);
    if (maskEditor.pending) await maskEditor.pending;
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
    gallery?.sync(example);
    byId("photoCredit").hidden = !example;
    setSize(img.naturalWidth, img.naturalHeight, name);
    sourceCtx.fillStyle = "#ffffff";
    sourceCtx.fillRect(0, 0, source.width, source.height);
    sourceCtx.drawImage(img, 0, 0, source.width, source.height);
    paint();
    infer();
  };
  img.onerror = () => {
    if (token !== state.token) return;
    gallery?.cancel();
    error(
      example
        ? t("示例加载失败，请重试或切换照片。", "Could not load this example. Retry or pick another photo.")
        : t("无法读取图片，请尝试 JPG 或 PNG。", "The browser could not read this image. Try JPEG or PNG.")
    );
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
  gallery?.sync(false);
  byId("photoCredit").hidden = true;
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
function mode(n) {
  state.mode = n;
  document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.mode) === n)));
  if (modelName) labels();
  if (state.width) {
    clearResults();
    paint();
    infer();
  }
}
function openFile(file) {
  if (!file || !engine) return;
  error();
  stop();
  const clip = file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm|ogv|mkv)$/i.test(file.name);
  state.url = URL.createObjectURL(file);
  if (clip) videoSource(state.url, file.name);
  else imageSource(state.url, file.name);
}
function chooseSample(photo = gallery?.first) {
  error();
  stop();
  gallery?.loading(photo);
  imageSource(photo?.url || sample, photo?.en || "Cyclist", photo || true);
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
      video: { facingMode: { ideal: facing }, width: { min: 320, ideal: 960 }, height: { min: 320, ideal: 540 }, frameRate: { ideal: 24, max: 30 } },
    });
    if (token !== state.token || document.hidden) {
      feed.getTracks().forEach((track) => track.stop());
      return;
    }
    feed.getVideoTracks()[0].onended = () => {
      if (token === state.token) stop();
    };
    state.stream = feed;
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
    clearResults();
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
byId("reset").onclick = () => {
  if (engine) chooseSample();
  else if (!state.loading) start();
};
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
  cutByModel.set(modelName, state.cut);
  byId("val").textContent = state.cut.toFixed(2);
  updateMetrics();
  if (state.ready) results(true);
};
document.querySelectorAll("[data-mode]").forEach((btn) => (btn.onclick = () => mode(Number(btn.dataset.mode))));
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
    ...maskEditor.json(),
    model: modelName,
    width: state.width,
    height: state.height,
    rasters: state.rasters,
    mode: variants[modelName].compact ? "single" : ["fast", "balanced", "detail", "quality"][state.mode],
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
async function start() {
  labels();
  try {
    await switchModel(initial);
    chooseSample(gallery?.initial);
  } catch (e) {
    error(
      t(
        "无法启动本机检测。请刷新页面，或换用支持 WebAssembly 的新版浏览器。",
        "Could not start the detector. Refresh the page or try a current browser that supports WebAssembly."
      )
    );
    control();
  }
}
const gallery = remote ? createGallery() : null;
const maskEditor = createMaskEditor();
// Re-size captions when the phone rotates, without running inference again.
if ("ResizeObserver" in window)
  new ResizeObserver(() => {
    if (state.ready && state.width && video.paused) paint();
  }).observe(canvas);
start();

// A source link also works as a bookmark. Keep the reader out of the demo's
// initial request path, including when the model itself fails to start.
(function loadReader() {
  let loading = false;
  function open() {
    if (loading || !/^#code-[a-z0-9]+$/.test(location.hash)) return;
    loading = true;
    const script = document.createElement("script");
    script.src = "./source.js?v=32829c7be0fb";
    script.onload = () => removeEventListener("hashchange", open);
    script.onerror = () => {
      loading = false;
      if (location.hash.startsWith("#code-")) {
        history.replaceState(null, "", location.pathname + location.search);
        error(t("源码暂时无法加载，请重试。", "Could not load the source. Try again."));
      }
      script.remove();
    };
    document.head.append(script);
  }
  addEventListener("hashchange", open);
  open();
})();
