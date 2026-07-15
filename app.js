const styles = {
  "modern-cn": {
    title: "新中式搭配",
    tag: "红金 · 团圆 · 仪式感",
    boxPieces: 8,
    palette: ["#9f2732", "#d7a44d", "#f8efe2", "#2f483b", "#25211c"],
    package: "正红硬盒、烫金双喜、米白内衬",
    table: "每桌 2 个浅口碟，错落摆放",
    mix: [
      ["黑芝麻酥心糖", "新中式双喜图案", 30, "#9f2732"],
      ["草莓果汁棒棒糖", "新中式宫格图案", 22, "#d7a44d"],
      ["椰蓉酥心糖", "如意纹图案", 18, "#c46f52"],
      ["草莓卷心酥", "和睦喜字图案", 18, "#f0d7b3"],
      ["枣味软糖", "早生贵子图案", 12, "#b83f45"],
    ],
  },
  french: {
    title: "法式浪漫搭配",
    tag: "玫瑰 · 香槟 · 柔和甜感",
    boxPieces: 8,
    palette: ["#d996a6", "#f3d9d8", "#c9a45a", "#fff7ed", "#5e5b64"],
    package: "雾粉抽屉盒、香槟缎带、珍珠贴标",
    table: "每桌搭配玻璃糖盅，粉白金比例更轻盈",
    mix: [
      ["夹心巧克力", "高级浪漫花束图案", 28, "#8e5b64"],
      ["草莓奶糖", "粉色缎带图案", 24, "#d996a6"],
      ["杏仁太妃", "香槟金徽章图案", 20, "#c9a45a"],
      ["玫瑰软糖", "玫瑰花窗图案", 16, "#f0b4bd"],
      ["海盐焦糖", "法式信封图案", 12, "#c78657"],
    ],
  },
  minimal: {
    title: "极简高级搭配",
    tag: "黑白 · 低糖 · 质感",
    boxPieces: 6,
    palette: ["#242424", "#f4f1ec", "#a9a49c", "#b9a16b", "#68776c"],
    package: "哑光白盒、黑色细线标签、无多余装饰",
    table: "每桌少量陈列，优先选择独立包装与低饱和色",
    mix: [
      ["黑巧克力", "极简深色封套图案", 34, "#242424"],
      ["海盐奶糖", "米白线条图案", 24, "#b9a16b"],
      ["抹茶牛轧", "低饱和绿标图案", 18, "#68776c"],
      ["杏仁酥糖", "金色细边图案", 14, "#c6b186"],
      ["无糖薄荷", "灰白简标图案", 10, "#a9a49c"],
    ],
  },
  garden: {
    title: "森系户外搭配",
    tag: "橄榄绿 · 果香 · 自然感",
    boxPieces: 8,
    palette: ["#6f815e", "#d8b35f", "#f4ead8", "#c98968", "#35463b"],
    package: "牛皮纸盒、橄榄绿缎带、植物纹封签",
    table: "每桌用木质托盘或藤编小篮，加入果香糖",
    mix: [
      ["坚果牛轧", "森系植物纹图案", 30, "#d8b35f"],
      ["青提软糖", "橄榄绿叶片图案", 22, "#6f815e"],
      ["榛子巧克力", "木质徽章图案", 20, "#795548"],
      ["柑橘硬糖", "果香圆标图案", 16, "#c98968"],
      ["椰蓉酥", "自然纸感图案", 12, "#f0dec2"],
    ],
  },
  luxury: {
    title: "轻奢金调搭配",
    tag: "香槟金 · 浓郁 · 精致",
    boxPieces: 8,
    palette: ["#b98945", "#2c2a33", "#f4e4bf", "#8f2633", "#ffffff"],
    package: "香槟金天地盖、深色烫印、丝绒内托",
    table: "每桌控制色块，金色包装占比不超过三成",
    mix: [
      ["松露巧克力", "轻奢黑金图案", 34, "#2c2a33"],
      ["焦糖太妃", "香槟金章图案", 24, "#b98945"],
      ["夏威夷果糖", "丝绒托盘图案", 18, "#f4e4bf"],
      ["酒心软糖", "酒红礼章图案", 14, "#8f2633"],
      ["奶香脆球", "珍珠金边图案", 10, "#d8c7a4"],
    ],
  },
  party: {
    title: "甜酷派对搭配",
    tag: "撞色 · 轻松 · 年轻化",
    boxPieces: 6,
    palette: ["#ec5b7a", "#5d5fef", "#35a8a0", "#ffe15a", "#241f2f"],
    package: "透明抽拉盒、撞色贴纸、亮面丝带",
    table: "每桌用小色块分区，保持热闹但不杂乱",
    mix: [
      ["爆浆软糖", "甜酷撞色图案", 30, "#ec5b7a"],
      ["脆皮巧克力", "蓝紫派对图案", 24, "#5d5fef"],
      ["水果硬糖", "青绿电光图案", 20, "#35a8a0"],
      ["奶片", "亮黄色贴纸图案", 16, "#ffe15a"],
      ["跳跳糖包", "黑色节奏图案", 10, "#241f2f"],
    ],
  },
};

const candyImages = {
  "modern-cn": [
    "喜糖样式/单颗糖/modern-01.jpg",
    "喜糖样式/单颗糖/modern-02.jpg",
    "喜糖样式/单颗糖/modern-03.jpg",
    "喜糖样式/单颗糖/modern-04.jpg",
    "喜糖样式/单颗糖/modern-05.jpg",
  ],
  french: [
    "喜糖样式/单颗糖/french-01.jpg",
    "喜糖样式/单颗糖/french-02.jpg",
    "喜糖样式/单颗糖/french-03.jpg",
    "喜糖样式/单颗糖/french-04.jpg",
    "喜糖样式/单颗糖/french-05.jpg",
  ],
  minimal: [
    "喜糖样式/单颗糖/minimal-01.jpg",
    "喜糖样式/单颗糖/minimal-02.jpg",
    "喜糖样式/单颗糖/minimal-03.jpg",
    "喜糖样式/单颗糖/minimal-04.jpg",
    "喜糖样式/单颗糖/minimal-05.jpg",
  ],
  garden: [
    "喜糖样式/单颗糖/garden-01.jpg",
    "喜糖样式/单颗糖/garden-02.jpg",
    "喜糖样式/单颗糖/garden-03.jpg",
    "喜糖样式/单颗糖/garden-04.jpg",
    "喜糖样式/单颗糖/garden-05.jpg",
  ],
  luxury: [
    "喜糖样式/单颗糖/luxury-01.jpg",
    "喜糖样式/单颗糖/luxury-02.jpg",
    "喜糖样式/单颗糖/luxury-03.jpg",
    "喜糖样式/单颗糖/luxury-04.jpg",
    "喜糖样式/单颗糖/luxury-05.jpg",
  ],
  party: [
    "喜糖样式/单颗糖/party-01.jpg",
    "喜糖样式/单颗糖/party-02.jpg",
    "喜糖样式/单颗糖/party-03.jpg",
    "喜糖样式/单颗糖/party-04.jpg",
    "喜糖样式/单颗糖/party-05.jpg",
  ],
  birth: [
    "喜糖样式/单颗糖/birth-01.jpg",
    "喜糖样式/单颗糖/birth-02.jpg",
    "喜糖样式/单颗糖/birth-03.jpg",
    "喜糖样式/单颗糖/birth-04.jpg",
    "喜糖样式/单颗糖/birth-05.jpg",
  ],
};

const occasionPatternOverrides = {
  birth: ["宝宝报喜图案", "满月礼图案", "百天礼图案", "粉蓝童趣图案", "新生祝福图案"],
};

const boxVisuals = {
  "modern-cn": {
    name: "新中式",
    tone: "红金仪式感",
    note: "新中式礼盒，适合结婚、寿辰和正式家宴。",
    sceneNote: "可用于宴席桌面、迎宾台和家里陈列。",
    box: {
      economy: "喜糖盒子样式/盒子-新中式经济.png",
      balanced: "喜糖盒子样式/盒子-新中式均衡.png",
      premium: "喜糖盒子样式/盒子-新中式体面.png",
    },
    scene: {
      economy: "盒子场景样式/新中式盒子场景-经济.png",
      balanced: "盒子场景样式/新中式盒子场景-均衡.png",
      premium: "盒子场景样式/新中式盒子场景-体面.png",
    },
  },
  luxury: {
    name: "轻奢",
    tone: "香槟金精致感",
    note: "轻奢礼盒，适合重视质感、预算更体面的喜事。",
    sceneNote: "适合签到台、伴手礼堆头和精致桌面陈列。",
    box: {
      economy: "喜糖盒子样式/盒子-轻奢经济.png",
      balanced: "喜糖盒子样式/盒子-轻奢均衡.png",
      premium: "喜糖盒子样式/盒子-轻奢体面.png",
    },
    scene: {
      economy: "盒子场景样式/轻奢盒子场景-经济.png",
      balanced: "盒子场景样式/轻奢盒子场景-均衡.png",
      premium: "盒子场景样式/轻奢盒子场景-体面.png",
    },
  },
  birth: {
    name: "诞生礼",
    tone: "柔和彩色报喜感",
    note: "诞生礼盒，适合满月、百天、探望亲友和报喜分送。",
    sceneNote: "适合探望回礼、亲友分送和宝宝宴签到区。",
    box: {
      economy: "喜糖盒子样式/盒子-诞生礼经济.png",
      balanced: "喜糖盒子样式/盒子-诞生礼均衡.png",
      premium: "喜糖盒子样式/盒子-诞生礼体面.png",
    },
    scene: {
      economy: "盒子场景样式/诞生礼盒子场景-经济.png",
      balanced: "盒子场景样式/诞生礼盒子场景-均衡.png",
      premium: "盒子场景样式/诞生礼盒子场景-体面.png",
    },
  },
};

const styleBoxVisualMap = {
  "modern-cn": "modern-cn",
  french: "luxury",
  minimal: "luxury",
  garden: "modern-cn",
  luxury: "luxury",
  party: "luxury",
};

const regions = {
  east: {
    name: "华东",
    giftScale: 1.08,
    tableScale: 0.96,
    welcomeScale: 1,
    reserveBonus: 0.01,
    orderPack: 50,
    note: "华东地区通常更重视伴手礼精致度，礼盒数量略充足，桌面散糖保持克制。",
  },
  south: {
    name: "华南",
    giftScale: 1.04,
    tableScale: 1.12,
    welcomeScale: 1.05,
    reserveBonus: 0.015,
    orderPack: 88,
    note: "华南地区讲究好意头，适合按 8、88 等吉利数凑整，席面与迎宾糖略多。",
  },
  north: {
    name: "华北",
    giftScale: 1.06,
    tableScale: 1.18,
    welcomeScale: 1.06,
    reserveBonus: 0.02,
    orderPack: 50,
    note: "华北地区宴席氛围更热闹，桌面散糖和现场分发建议准备得更宽裕。",
  },
  central: {
    name: "华中",
    giftScale: 1.02,
    tableScale: 1.06,
    welcomeScale: 1.02,
    reserveBonus: 0.01,
    orderPack: 50,
    note: "华中地区适合均衡配置，兼顾礼盒、桌面和亲友临时取用。",
  },
  southwest: {
    name: "西南",
    giftScale: 1,
    tableScale: 1.14,
    welcomeScale: 1.08,
    reserveBonus: 0.018,
    orderPack: 50,
    note: "西南地区喜宴分享感强，桌面散糖、迎宾区和亲友带走的小份糖可稍微加量。",
  },
  northwest: {
    name: "西北",
    giftScale: 1.1,
    tableScale: 1.08,
    welcomeScale: 0.98,
    reserveBonus: 0.02,
    orderPack: 50,
    note: "西北地区亲友往来讲究体面，回礼礼盒建议更充足，备用量也要留足。",
  },
  northeast: {
    name: "东北",
    giftScale: 1.06,
    tableScale: 1.2,
    welcomeScale: 1.08,
    reserveBonus: 0.02,
    orderPack: 50,
    note: "东北地区宴席气氛足，桌面和迎宾区更容易被取用，现场糖量建议偏充裕。",
  },
  hkmo_tw: {
    name: "港澳台",
    giftScale: 1.12,
    tableScale: 0.92,
    welcomeScale: 0.94,
    reserveBonus: 0.012,
    orderPack: 60,
    note: "港澳台地区更偏向精致独立包装与伴手礼，桌面散糖可以少而精。",
  },
};

const occasions = {
  wedding: {
    name: "结婚",
    giftLabel: "伴手喜糖盒",
    tableLabel: "桌面散糖",
    welcomeLabel: "签到迎宾",
    reserveLabel: "预算余量",
    giftScale: 1.25,
    tableScale: 1.15,
    welcomeRate: 0.6,
    reserveBase: 0.1,
    boxPack: 10,
    note: "结婚建议覆盖到场宾客、未到亲友和现场临时分发，礼盒与桌面糖都要完整。",
  },
  birth: {
    name: "诞生",
    giftLabel: "报喜礼盒",
    tableLabel: "探望分享",
    welcomeLabel: "亲友分送",
    reserveLabel: "预算余量",
    giftScale: 0.78,
    tableScale: 0.48,
    welcomeRate: 0.42,
    reserveBase: 0.08,
    boxPack: 10,
    note: "诞生喜糖更常用于报喜和亲友探望，礼盒小而精，桌面用量不必过高。",
  },
  exam: {
    name: "金榜题名",
    giftLabel: "分享礼袋",
    tableLabel: "宴席散糖",
    welcomeLabel: "同学亲友",
    reserveLabel: "预算余量",
    giftScale: 0.68,
    tableScale: 0.72,
    welcomeRate: 0.5,
    reserveBase: 0.07,
    boxPack: 10,
    note: "金榜题名适合轻量分享，重点覆盖升学宴席、老师同学和近亲好友。",
  },
  housewarming: {
    name: "乔迁",
    giftLabel: "到访回礼",
    tableLabel: "茶歇散糖",
    welcomeLabel: "邻里分享",
    reserveLabel: "预算余量",
    giftScale: 0.7,
    tableScale: 0.65,
    welcomeRate: 0.35,
    reserveBase: 0.08,
    boxPack: 10,
    note: "乔迁喜糖更偏到访回礼和邻里分享，数量不用过重，但包装要清爽得体。",
  },
  birthday: {
    name: "寿辰",
    giftLabel: "寿礼糖盒",
    tableLabel: "席面散糖",
    welcomeLabel: "长辈亲友",
    reserveLabel: "预算余量",
    giftScale: 1.02,
    tableScale: 1,
    welcomeRate: 0.52,
    reserveBase: 0.1,
    boxPack: 10,
    note: "寿辰讲究圆满和长辈体面，糖盒与席面糖都建议保留稳妥余量。",
  },
  daily: {
    name: "日常喜事",
    giftLabel: "分享小份",
    tableLabel: "现场散糖",
    welcomeLabel: "同事亲友",
    reserveLabel: "预算余量",
    giftScale: 0.52,
    tableScale: 0.45,
    welcomeRate: 0.28,
    reserveBase: 0.06,
    boxPack: 10,
    note: "日常喜事以轻量分享为主，按人头准备小份糖，再留一点临时分发即可。",
  },
};

const budgets = {
  economy: {
    name: "经济",
    boxPrice: 0.6,
    giftScale: 0.9,
    tableScale: 0.82,
    welcomeScale: 0.78,
    reserveRate: 0.06,
    packBoost: -0.08,
    note: "经济策略优先保证人人有份，减少桌面散糖和额外陈列。",
  },
  balanced: {
    name: "均衡",
    boxPrice: 0.8,
    giftScale: 1,
    tableScale: 1,
    welcomeScale: 1,
    reserveRate: 0.1,
    packBoost: 0,
    note: "均衡策略兼顾体面和成本，适合大多数家庭喜事。",
  },
  premium: {
    name: "体面",
    boxPrice: 1,
    giftScale: 1.12,
    tableScale: 1.16,
    welcomeScale: 1.15,
    reserveRate: 0.15,
    packBoost: 0.12,
    note: "体面策略适合亲友多、讲究排场或临时加客概率高的场景。",
  },
};

const form = document.querySelector("#calculatorForm");
const guestCount = document.querySelector("#guestCount");
const tableCount = document.querySelector("#tableCount");
const boxPerGuest = document.querySelector("#boxPerGuest");
const tableCandy = document.querySelector("#tableCandy");
const regionSelect = document.querySelector("#regionSelect");

const format = new Intl.NumberFormat("zh-CN");
const moneyFormat = new Intl.NumberFormat("zh-CN", {
  style: "currency",
  currency: "CNY",
});
const els = {
  guestOutput: document.querySelector("#guestOutput"),
  tableOutput: document.querySelector("#tableOutput"),
  summaryGuests: document.querySelector("#summaryGuests"),
  summaryTables: document.querySelector("#summaryTables"),
  summaryRegion: document.querySelector("#summaryRegion"),
  summaryOccasion: document.querySelector("#summaryOccasion"),
  totalPieces: document.querySelector("#totalPieces"),
  totalPiecesValue: document.querySelector("#totalPiecesValue"),
  giftBoxes: document.querySelector("#giftBoxes"),
  tablePieces: document.querySelector("#tablePieces"),
  welcomePieces: document.querySelector("#welcomePieces"),
  reservePieces: document.querySelector("#reservePieces"),
  giftMetricLabel: document.querySelector("#giftMetricLabel"),
  tableMetricLabel: document.querySelector("#tableMetricLabel"),
  welcomeMetricLabel: document.querySelector("#welcomeMetricLabel"),
  reserveMetricLabel: document.querySelector("#reserveMetricLabel"),
  styleTitle: document.querySelector("#styleTitle"),
  styleTag: document.querySelector("#styleTag"),
  palette: document.querySelector("#palette"),
  mixList: document.querySelector("#mixList"),
  stackBar: document.querySelector("#stackBar"),
  boxSpec: document.querySelector("#boxSpec"),
  orderSuggestion: document.querySelector("#orderSuggestion"),
  packageSuggestion: document.querySelector("#packageSuggestion"),
  tableSuggestion: document.querySelector("#tableSuggestion"),
  customSuggestion: document.querySelector("#customSuggestion"),
  budgetUnitLabel: document.querySelector("#budgetUnitLabel"),
  totalBudget: document.querySelector("#totalBudget"),
  candyCost: document.querySelector("#candyCost"),
  boxCost: document.querySelector("#boxCost"),
  budgetFormula: document.querySelector("#budgetFormula"),
  boxVisualTitle: document.querySelector("#boxVisualTitle"),
  boxVisualTag: document.querySelector("#boxVisualTag"),
  boxImage: document.querySelector("#boxImage"),
  boxSceneImage: document.querySelector("#boxSceneImage"),
  boxImageLabel: document.querySelector("#boxImageLabel"),
  boxImageNote: document.querySelector("#boxImageNote"),
  boxSceneLabel: document.querySelector("#boxSceneLabel"),
  boxSceneNote: document.querySelector("#boxSceneNote"),
};

function roundToPack(value, packSize = 50) {
  return Math.ceil(value / packSize) * packSize;
}

function getSelection(name) {
  return form.querySelector(`input[name="${name}"]:checked`).value;
}

function calculate() {
  const guests = Number(guestCount.value);
  const tables = Number(tableCount.value);
  const perGuest = Math.max(1, Number(boxPerGuest.value) || 1);
  const perTable = Math.max(8, Number(tableCandy.value) || 24);
  const selectedStyle = styles[getSelection("weddingStyle")];
  const selectedRegion = regions[regionSelect.value];
  const selectedOccasion = occasions[getSelection("occasion")];
  const selectedBudget = budgets[getSelection("budgetStrategy")];
  const effectiveBoxPieces = Math.max(
    4,
    Math.round(selectedStyle.boxPieces * (1 + selectedBudget.packBoost)),
  );

  const boxCount = Math.ceil(
    guests *
      perGuest *
      selectedOccasion.giftScale *
      selectedRegion.giftScale *
      selectedBudget.giftScale,
  );
  const giftCandyPieces = boxCount * effectiveBoxPieces;
  const tablePieces = Math.ceil(
    tables * perTable * selectedOccasion.tableScale * selectedRegion.tableScale * selectedBudget.tableScale,
  );
  const welcomePieces = Math.ceil(
    guests * selectedOccasion.welcomeRate * selectedRegion.welcomeScale * selectedBudget.welcomeScale,
  );
  const subtotal = giftCandyPieces + tablePieces + welcomePieces;
  const reserveRate = selectedOccasion.reserveBase + selectedBudget.reserveRate + selectedRegion.reserveBonus;
  const reservePieces = Math.ceil(subtotal * reserveRate);
  const totalPieces = subtotal + reservePieces;
  const orderPieces = roundToPack(totalPieces, selectedRegion.orderPack);
  const orderBoxes = roundToPack(boxCount, selectedOccasion.boxPack);
  const candyUnitPrice = 0.5;
  const candyCost = orderPieces * candyUnitPrice;
  const boxCost = orderBoxes * selectedBudget.boxPrice;
  const totalBudget = candyCost + boxCost;

  els.guestOutput.value = `${format.format(guests)} 人`;
  els.tableOutput.value = `${format.format(tables)} 桌`;
  els.summaryGuests.textContent = format.format(guests);
  els.summaryTables.textContent = format.format(tables);
  els.summaryRegion.textContent = selectedRegion.name;
  els.summaryOccasion.textContent = selectedOccasion.name;
  els.totalPiecesValue.textContent = format.format(totalPieces);
  els.totalPieces.setAttribute("aria-label", `${format.format(totalPieces)} 颗`);
  els.giftBoxes.textContent = `${format.format(boxCount)} 份`;
  els.tablePieces.textContent = `${format.format(tablePieces)} 颗`;
  els.welcomePieces.textContent = `${format.format(welcomePieces)} 颗`;
  els.reservePieces.textContent = `${format.format(reservePieces)} 颗`;
  els.giftMetricLabel.textContent = selectedOccasion.giftLabel;
  els.tableMetricLabel.textContent = selectedOccasion.tableLabel;
  els.welcomeMetricLabel.textContent = selectedOccasion.welcomeLabel;
  els.reserveMetricLabel.textContent = selectedOccasion.reserveLabel;
  els.styleTitle.textContent = `${selectedOccasion.name} · ${selectedStyle.title}`;
  els.styleTag.textContent = `${selectedRegion.name} · ${selectedBudget.name}预算 · ${selectedStyle.tag}`;
  els.boxSpec.textContent = `每份 ${effectiveBoxPieces} 颗`;
  els.orderSuggestion.textContent = `喜糖 ${format.format(orderPieces)} 颗 · 包装 ${format.format(orderBoxes)} 份`;
  els.packageSuggestion.textContent = `${selectedStyle.package}；${selectedBudget.note}`;
  els.tableSuggestion.textContent = `${selectedStyle.table}，每桌约 ${format.format(Math.ceil(tablePieces / tables))} 颗`;
  els.customSuggestion.textContent = `${selectedRegion.note}${selectedOccasion.note}`;
  els.budgetUnitLabel.textContent = `喜糖 ${candyUnitPrice} 元/颗 · 喜糖盒 ${selectedBudget.boxPrice} 元/个`;
  els.totalBudget.textContent = moneyFormat.format(totalBudget);
  els.candyCost.textContent = `${moneyFormat.format(candyCost)}（${format.format(orderPieces)} 颗）`;
  els.boxCost.textContent = `${moneyFormat.format(boxCost)}（${format.format(orderBoxes)} 个）`;
  els.budgetFormula.textContent = `${selectedBudget.name}预算：${format.format(orderPieces)} 颗 × ${candyUnitPrice} 元 + ${format.format(orderBoxes)} 个 × ${selectedBudget.boxPrice} 元`;

  renderPalette(selectedStyle.palette);
  renderMix(selectedStyle.mix, totalPieces, getSelection("weddingStyle"), getSelection("occasion"));
  renderBoxVisual(getSelection("weddingStyle"), getSelection("occasion"), getSelection("budgetStrategy"));
  renderStack([
    [selectedOccasion.giftLabel, giftCandyPieces, "#b83f45"],
    [selectedOccasion.tableLabel, tablePieces, "#d8a758"],
    [selectedOccasion.welcomeLabel, welcomePieces, "#7e947b"],
    [selectedOccasion.reserveLabel, reservePieces, "#6e6b82"],
  ]);
}

function renderBoxVisual(styleKey, occasionKey, budgetKey) {
  const visualKey = occasionKey === "birth" ? "birth" : styleBoxVisualMap[styleKey];
  const visual = boxVisuals[visualKey] || boxVisuals["modern-cn"];
  const budget = budgets[budgetKey];
  const title = `${visual.name}盒型`;
  const alt = `${visual.name}${budget.name}喜糖盒`;

  els.boxVisualTitle.textContent = "盒型与场景呈现";
  els.boxVisualTag.textContent = `${visual.name} · ${budget.name}预算 · ${visual.tone}`;
  els.boxImage.src = visual.box[budgetKey];
  els.boxImage.alt = alt;
  els.boxSceneImage.src = visual.scene[budgetKey];
  els.boxSceneImage.alt = `${alt}场景`;
  els.boxImageLabel.textContent = title;
  els.boxImageNote.textContent = visual.note;
  els.boxSceneLabel.textContent = `${visual.name}场景效果`;
  els.boxSceneNote.textContent = visual.sceneNote;
}

function renderPalette(colors) {
  els.palette.innerHTML = colors
    .map((color) => `<span class="swatch" style="--swatch: ${color}" title="${color}"></span>`)
    .join("");
}

function renderMix(mix, totalPieces, styleKey, occasionKey) {
  els.mixList.innerHTML = mix
    .map(([name, pattern, percent, color], index) => {
      const pieces = Math.ceil((totalPieces * percent) / 100);
      const image = getCandyImage(styleKey, occasionKey, index);
      const displayPattern = getCandyPattern(pattern, occasionKey, index);
      return `
        <div class="mix-row">
          <img src="${image}" alt="${displayPattern}" loading="lazy" />
          <div class="mix-copy">
            <strong>${displayPattern}</strong>
            <span>${name}</span>
            <div class="mix-track"><div class="mix-fill" style="--width: ${percent}%; --color: ${color}"></div></div>
          </div>
          <div class="mix-numbers">
            <strong>${format.format(pieces)} 颗</strong>
            <span>${percent}%</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function getCandyImage(styleKey, occasionKey, index) {
  const imageSet = occasionKey === "birth" ? candyImages.birth : candyImages[styleKey];
  return imageSet[index % imageSet.length];
}

function getCandyPattern(pattern, occasionKey, index) {
  const patterns = occasionPatternOverrides[occasionKey];
  return patterns ? patterns[index % patterns.length] : pattern;
}

function renderStack(parts) {
  const sum = parts.reduce((total, [, value]) => total + value, 0);
  els.stackBar.innerHTML = parts
    .map(([label, value, color]) => {
      const width = Math.max(2, (value / sum) * 100);
      return `<span class="stack-part" style="--width: ${width}%; --color: ${color}" title="${label} ${Math.round(width)}%"></span>`;
    })
    .join("");
}

form.addEventListener("input", calculate);
form.addEventListener("change", calculate);
calculate();
