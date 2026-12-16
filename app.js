const ALL_SLIDES = [
  ...(window.SLIDES_L1_PART_1 || []),
  ...(window.SLIDES_L1_PART_2 || [])
];

let currentIndex = 0;
let isFirstRender = true;
let notesOpen = false; // Default collapsed for clean projector view; press N to toggle
let activeShotPinMap = {};

// ===== White-Label & Theme Params (?brand=机构名 & ?theme=neutral) =====
const URL_PARAMS = new URLSearchParams(window.location.search);
const WHITE_LABEL_BRAND = (URL_PARAMS.get('brand') || '').trim();
const WHITE_LABEL_THEME = (URL_PARAMS.get('theme') || '').trim().toLowerCase();

function initWhiteLabel() {
  if (WHITE_LABEL_THEME) {
    document.documentElement.setAttribute('data-theme', WHITE_LABEL_THEME);
  }

  const titleEl = document.getElementById('brandTitle');
  const subEl = document.getElementById('brandSub');
  const logoEl = document.getElementById('brandLogo');
  const tpLink = document.getElementById('teleprompterLink');

  if (tpLink && window.location.search) {
    tpLink.setAttribute('href', 'teleprompter.html' + window.location.search);
  }

  if (WHITE_LABEL_BRAND) {
    document.title = `${WHITE_LABEL_BRAND} · 企业 AI 认知与平台选型课（Level 01）`;
    if (titleEl) titleEl.textContent = `${WHITE_LABEL_BRAND} · AI 落地内训`;
    if (subEl) subEl.textContent = 'Level 01 · 理论认知与平台选型（2.5h · 20页）';
    if (logoEl) {
      const firstChar = WHITE_LABEL_BRAND.charAt(0).toUpperCase();
      logoEl.innerHTML = '';
      const badge = document.createElement('div');
      badge.className = 'brand-logo-custom';
      badge.textContent = firstChar;
      logoEl.appendChild(badge);
    }
  } else {
    document.title = 'WorkBuddy 企业AI认知与选型课 · Level 01（2.5小时）';
    if (titleEl) titleEl.textContent = 'WorkBuddy 企业AI认知与选型课';
    if (subEl) subEl.textContent = 'Level 01 · 理论认知与平台选型（2.5h · 20页）';
  }
}

function applyCoverWhiteLabel() {
  if (!WHITE_LABEL_BRAND) return;
  const eyebrow = document.getElementById('coverBrandEyebrow');
  if (eyebrow) {
    eyebrow.textContent = `${WHITE_LABEL_BRAND} · AI 落地内训 · Level 01 理论认知与平台选型课（2.5 小时）`;
  }
  const foot = document.getElementById('coverBrandFooter');
  if (foot) {
    foot.textContent = `出品机构：${WHITE_LABEL_BRAND} · 适用场合：管理层共识会 · 全员 AI 扫盲 · 客户沙龙`;
  }
  const closing = document.getElementById('closingBrandNote');
  if (closing) {
    closing.textContent = `${WHITE_LABEL_BRAND} · 课后三件小事：① 确定试点岗位 ② 签发四行边界 ③ 预约 Level 02 半天实操课`;
  }
}

const COURSE_LABELS = {
  overview: '课程总览',
  m1: '模块一 · 认知升级 (40m)',
  m2: '模块二 · 平台选型 (40m)',
  m3: '模块三 · 场景与 ROI (40m)',
  m4: '模块四 · 治理与产出 (30m)'
};

function getModuleBadgeClass(tag) {
  if (!tag) return 'badge-navy';
  if (tag.includes('互动兵器')) return 'badge-lab';
  if (tag.includes('实景导览')) return 'badge-teal';
  if (tag.includes('误区') || tag.includes('避坑')) return 'badge-red';
  if (tag.includes('选型')) return 'badge-blue';
  return 'badge-navy';
}

function renderSlide() {
  const slide = ALL_SLIDES[currentIndex];
  if (!slide) return;

  const headerEl = document.getElementById('slideHeader');
  const bodyEl = document.getElementById('slideBody');
  const cardEl = document.getElementById('slideCard');

  if (isFirstRender) {
    cardEl.style.animation = 'none';
  } else {
    cardEl.style.animation = 'none';
    void cardEl.offsetWidth;
    cardEl.style.animation = '';
  }

  if (slide.isCover) {
    cardEl.classList.add('is-cover');
    headerEl.classList.add('cover-hidden');
    bodyEl.classList.add('full-bleed');
  } else {
    cardEl.classList.remove('is-cover');
    headerEl.classList.remove('cover-hidden');
    bodyEl.classList.remove('full-bleed');

    const modEl = document.getElementById('slideModuleTag');
    modEl.textContent = slide.moduleTag;
    modEl.className = 'badge ' + getModuleBadgeClass(slide.moduleTag);

    document.getElementById('slideCourseBadge').textContent = COURSE_LABELS[slide.course] || '';

    const timeEl = document.getElementById('slideTimeTag');
    timeEl.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    timeEl.appendChild(document.createTextNode(slide.timeTag || ''));

    document.getElementById('slideTitle').textContent = slide.title;
    document.getElementById('slideSubtitle').textContent = slide.subtitle;
  }

  bodyEl.innerHTML = slide.html;
  bodyEl.scrollTop = 0;

  applyCoverWhiteLabel();

  if (slide.shotConfig) {
    renderAnnotatedShot(slide.shotConfig);
  }
  if (document.getElementById('compassContent')) {
    renderCompassCard('workbuddy');
  }
  if (document.getElementById('roleSwitcherContent')) {
    renderRoleCard('boss');
  }
  if (document.getElementById('roiStaff')) {
    calcROI();
  }
  if (document.getElementById('selDeliverableText')) {
    updateSelectionChecklist();
  }

  renderNotes(slide.notes);

  document.querySelectorAll('.course-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.course === slide.course);
  });

  const total = ALL_SLIDES.length;
  const pct = `${((currentIndex + 1) / total) * 100}%`;
  const curPad = String(currentIndex + 1).padStart(2, '0');
  const totPad = String(total).padStart(2, '0');
  document.getElementById('slideCounter').textContent = `${curPad} / ${totPad}`;

  const topProg = document.getElementById('topProgressFill');
  const botProg = document.getElementById('progressFill');
  if (isFirstRender) {
    if (topProg) { topProg.style.transition = 'none'; topProg.style.width = pct; void topProg.offsetWidth; topProg.style.transition = ''; }
    if (botProg) { botProg.style.transition = 'none'; botProg.style.width = pct; void botProg.offsetWidth; botProg.style.transition = ''; }
    isFirstRender = false;
  } else {
    if (topProg) topProg.style.width = pct;
    if (botProg) botProg.style.width = pct;
  }

  document.getElementById('btnPrev').disabled = currentIndex === 0;
  document.getElementById('btnNext').disabled = currentIndex === total - 1;

  document.querySelectorAll('.drawer-item').forEach((item, idx) => {
    item.classList.toggle('active', idx === currentIndex);
  });
}

// ===== Annotated Real Screenshot Stage =====
function renderAnnotatedShot(cfg) {
  const container = document.getElementById(cfg.containerId);
  if (!container) return;
  const activePinIdx = activeShotPinMap[cfg.containerId] ?? 0;

  const pinsHtml = cfg.pins.map((p, idx) => `
    <button
      type="button"
      class="shot-pin ${idx === activePinIdx ? 'active' : ''}"
      style="left:${p.x}%;top:${p.y}%;"
      onclick="selectShotPin('${cfg.containerId}', ${idx})"
      title="${p.n}. ${p.label}"
    >${p.n}</button>
  `).join('');

  const pillsHtml = cfg.pins.map((p, idx) => `
    <button
      type="button"
      class="shot-pill ${idx === activePinIdx ? 'active' : ''}"
      onclick="selectShotPin('${cfg.containerId}', ${idx})"
    >${p.n}. ${p.label}</button>
  `).join('');

  const cur = cfg.pins[activePinIdx] || cfg.pins[0];

  container.innerHTML = `
    <div class="shot-layout">
      <div class="shot-stage">
        <div class="shot-window-bar" aria-hidden="true">
          <div class="shot-window-dots">
            <span></span><span></span><span></span>
          </div>
          <span class="shot-window-title">WorkBuddy v5.13.1 实景界面导览</span>
        </div>
        <div class="shot-canvas">
          <div class="shot-inner">
            <img class="shot-img" src="${cfg.image}" alt="WorkBuddy 界面操作示意" />
            ${pinsHtml}
          </div>
        </div>
        <button type="button" class="shot-zoom-btn" onclick="openLightbox('${cfg.image}')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
          </svg>
          <span>放大看大图</span>
        </button>
      </div>

      <div class="shot-info-panel">
        <div>
          <div class="shot-guide-hint">点击左图红点或下方编号，逐项查看对应能力：</div>
          <div class="shot-pills">${pillsHtml}</div>
          <div class="shot-current-title">
            <span class="shot-current-num">${cur.n}</span>
            <span>${cur.label}</span>
          </div>

          <div class="eli5-block eli5-kid">
            <span class="eli5-tag">白话说明（这是什么）</span>
            ${cur.kid}
          </div>

          <div class="eli5-block eli5-use">
            <span class="eli5-tag">企业价值（老板与员工怎么用）</span>
            ${cur.use}
          </div>

          <div class="eli5-block eli5-how" style="margin-bottom:0;">
            <span class="eli5-tag">上手方式（怎么操作）</span>
            ${cur.how}
          </div>
        </div>

        <div class="shot-step-footer">
          <button type="button" class="btn-tool btn-tool-sm" onclick="stepShotPin('${cfg.containerId}', -1)">← 上一个</button>
          <span class="shot-step-count">第 ${activePinIdx + 1} / ${cfg.pins.length} 个功能点</span>
          <button type="button" class="btn-tool btn-tool-sm active" onclick="stepShotPin('${cfg.containerId}', 1)">下一个 →</button>
        </div>
      </div>
    </div>
  `;
}

function selectShotPin(containerId, pinIdx) {
  const slide = ALL_SLIDES[currentIndex];
  if (!slide || !slide.shotConfig || slide.shotConfig.containerId !== containerId) return;
  activeShotPinMap[containerId] = pinIdx;
  renderAnnotatedShot(slide.shotConfig);
}

function stepShotPin(containerId, delta) {
  const slide = ALL_SLIDES[currentIndex];
  if (!slide || !slide.shotConfig || slide.shotConfig.containerId !== containerId) return;
  const total = slide.shotConfig.pins.length;
  const cur = activeShotPinMap[containerId] ?? 0;
  activeShotPinMap[containerId] = (cur + delta + total) % total;
  renderAnnotatedShot(slide.shotConfig);
}

function openLightbox(imgSrc) {
  const lb = document.getElementById('lightboxOverlay');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = imgSrc;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightboxOverlay')?.classList.remove('open');
}

// ===== 互动兵器 ①：腾讯五大 AI 产品选型罗盘 =====
const COMPASS_PRODUCTS = {
  workbuddy: {
    badge: '01 · 办公智能体工作台',
    name: 'WorkBuddy',
    audience: '企业全员、管理层、行政、财务、销售、人事、运营',
    role: '全场景桌面办公主平台。直接读写整理本地 Word / Excel / PPT、挂资料库、配插件、设定时任务，企业版支持项目协作与权限治理。',
    fit: [
      '需要 90% 非技术员工快速上手，处理日常文档、报表、合同对比与汇报。',
      '希望直接处理本机文件夹，同时连接腾讯文档、会议、ima 与常用行业插件。',
      '需要默认安全沙箱弹窗审批，且后续可按治理需要评估企业版管控。'
    ],
    avoid: [
      '需要深度重构大型工程代码库或做复杂代码仓库研发（优先用 CodeBuddy）。',
      '需要从零开发高并发企业级专属业务系统与外部客户门户（优先用 ADP）。'
    ],
    synergy: '作为企业全员主入口，按需串联 Ardot 设计、行业插件及企业连接器；版本与价格以当期官方公示为准。'
  },
  codebuddy: {
    badge: '02 · 研发编码智能体',
    name: 'CodeBuddy',
    audience: '软件工程师、前后端开发者、测试与运维人员',
    role: '新一代编码智能体，覆盖插件、IDE 与命令行形态，辅助代码补全、评审、错误诊断、单元测试与工程修改。',
    fit: [
      '企业自有研发或 IT 团队，希望缩短写代码、查报错、改接口与写测试的周期。',
      '需要对官网、小程序、内部 ERP 页面或数据脚本做高频开发与维护。',
      '与设计团队协作时，对接设计稿快速还原前端页面。'
    ],
    avoid: [
      '让行政、销售、财务等非程序员学习编程 IDE（学习成本过高、偏离日常需求）。',
      '拿编程工具处理常规合同审阅、日常周报与行政制度问答。'
    ],
    synergy: '研发团队用 CodeBuddy 提效代码交付，业务与管理部门用 WorkBuddy 提效日常办公，各自专精。'
  },
  adp: {
    badge: '03 · 企业级智能体开发平台',
    name: 'ADP（腾讯云智能体开发平台）',
    audience: '企业 IT 部门、信息中心、系统集成与专业开发者',
    role: '企业级智能体开发、编排与治理底座。把大模型与公司内部业务系统、数据库和审批流打通，定制垂直业务应用。',
    fit: [
      '需要搭建面向外部客户或全员的高并发客服问答、查库存、自动接单等定制应用。',
      '公司具备专职 IT 开发力量，需要做多智能体编排与细粒度接口鉴权。',
      '需要把企业已有数据库和核心业务系统沉淀成长期运行的服务。'
    ],
    avoid: [
      '没有 IT 团队的小微企业，在业务流程和基础台账还没理顺时直接投入重开发。',
      '只想解决日常写方案、算报表、理纪要等桌面办公需求（WorkBuddy 即可覆盖）。'
    ],
    synergy: 'IT 团队在 ADP 上搭建企业核心业务服务，一线员工在 WorkBuddy 桌面侧调用日常成果；商用计费以当期官方公示为准。'
  },
  miora: {
    badge: '04 · 全场景创意智能体工作室',
    name: 'Miora（腾讯妙境 Miora）',
    audience: '市场营销团队、品牌策划、新媒体内容与创意人员',
    role: '面向内容与创意生产的智能体工作室，负责推广思路发散、品牌创意方案、多平台视觉与视频内容概念生成。',
    fit: [
      '市场或电商品牌团队需要高频产出活动主题、卖点创意、分镜脚本与视觉方向。',
      '需要成套构思新品推广创意，缩短“从零想点子到出方案”的前期策划耗时。',
      '希望把品牌调性与创意偏好沉淀下来，持续产出风格统一的内容创意。'
    ],
    avoid: [
      '拿创意工具去做财务对账、工资核算、长合同逐条比对等强严谨文书任务。',
      '把最终需要多人反复精准改像素排版的平面定稿全压在概念阶段（需衔接 Ardot）。'
    ],
    synergy: '营销推广分步协作：先用 Miora 想创意定方向，再用 Ardot 做排版定稿，最后用 WorkBuddy 复盘投放数据；开放节奏与报价以当期官方公示为准。'
  },
  ardot: {
    badge: '05 · AI 原生在线设计协作平台',
    name: 'Ardot（腾讯设计 Ardot）',
    audience: '产品经理、UI/UX 设计师、平面与电商视觉团队',
    role: 'AI 原生一站式在线创意设计与协作平台，支持多人实时矢量编辑与改稿，并可通过标准协议与工作台及研发工具联动。',
    fit: [
      '需要多人在线评审海报、详情页、产品界面原型并精准微调版式与细节。',
      '设计与研发需要更顺畅的交付衔接，减少手工切图与反复口头核对标注。',
      '希望从 WorkBuddy 插件入口直接呼应创意与设计协作。'
    ],
    avoid: [
      '仅需做基础 Word/Excel 汇总与内部通知的行政岗位（WorkBuddy 即可直接处理）。',
      '缺乏基础审稿把关就直接将初版视觉素材用于印刷或大型投放。'
    ],
    synergy: 'WorkBuddy 插件市场已可见「腾讯设计 Ardot」，文案策划在 WorkBuddy 起草，视觉在 Ardot 协作定稿；商务政策以当期官方公示为准。'
  }
};

function selectCompassTab(prodKey, btnEl) {
  document.querySelectorAll('#compassTabs .pill-tab').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderCompassCard(prodKey);
}

function renderCompassCard(prodKey) {
  const item = COMPASS_PRODUCTS[prodKey];
  const box = document.getElementById('compassContent');
  if (!item || !box) return;

  box.innerHTML = `
    <div class="compass-panel" style="flex:1;">
      <div class="card-navy" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <span class="badge badge-teal" style="margin-bottom:9px;">${item.badge}</span>
          <div style="font-size:22px;font-weight:900;color:var(--ink-primary);margin-bottom:8px;">${item.name}</div>
          <div style="font-size:13px;color:var(--ink-secondary);line-height:1.65;margin-bottom:12px;">${item.role}</div>
          <div class="card-soft" style="padding:10px 13px;font-size:12.5px;">
            <strong style="color:var(--brand-deep);">核心适用人群：</strong>${item.audience}
          </div>
        </div>
        <div class="role-time-bar" style="margin-top:12px;">
          <span>协同与口径：${item.synergy}</span>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="card-teal" style="flex:1;">
          <div class="card-title" style="font-size:14.5px;color:var(--brand-teal-deep);">什么时候该选它（✓）</div>
          <ul class="clean-list">
            ${item.fit.map(t => `<li><span class="check-dot">✓</span>${t}</li>`).join('')}
          </ul>
        </div>
        <div class="card-red">
          <div class="card-title" style="font-size:14.5px;color:#A61F1F;">什么时候别错选它（✕）</div>
          <ul class="clean-list">
            ${item.avoid.map(t => `<li><span class="cross-dot">✕</span>${t}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

// ===== 互动兵器 ②：老板 + 六大职能岗位高频场景切换器 =====
const ROLE_SCENARIOS = {
  boss: {
    badge: '老板 / 管理者',
    pain: '长汇报看不完、合同条款怕踩坑、跨部门进展追着问',
    save: '典型省时：长材料审阅与合同初查 90 分钟 → 12 分钟',
    tasks: [
      '<strong>长文与会议压缩：</strong>2 万字录音或调研报告，几分钟提炼成一页决策摘要与待办分工。',
      '<strong>新旧合同逐条比对：</strong>标出金额、账期、违约金改动位置与页码，站在己方提示风险。',
      '<strong>行业与客户背调：</strong>见重要客户前快速汇总公开财报、主营动向与谈判切入点。'
    ],
    prompt: '请对比【旧版合同】和【新版合同】，用表格列出金额、账期、交付与违约条款的所有差异并标注页码，站在我方角度标出需要重点复核的条款；如原文未提及请写【待确认】。'
  },
  admin: {
    badge: '行政 / 总经办',
    pain: '会议纪要整理慢、通知公文反复改、制度答疑天天重复',
    save: '典型省时：会后整理与制度起草 60 分钟 → 8 分钟',
    tasks: [
      '<strong>五要素会议纪要：</strong>录音或速记直接拆出「议题 / 结论 / 待办 / 责任人 / 截止日」，缺项自动标红。',
      '<strong>规范通知与公文：</strong>按公司过往通知风格，一键生成放假、接待、评优等正式通告初稿。',
      '<strong>行政资料库问答：</strong>把报销、印章、差旅、会议室制度整理入库，减少同事反复私信询问。'
    ],
    prompt: '请读取【本次例会速记】，整理成标准会议纪要：1) 核心结论不超过 5 条；2) 用表格列出待办事项、责任人、截止日期，缺少责任人或日期的单元格标注【待补充】。'
  },
  finance: {
    badge: '财务 / 核算 / 采购',
    pain: '发票归档贴表累、多月流水查异常慢、供应商比价口径杂',
    save: '典型省时：月度票据整理与多方比价 180 分钟 → 25 分钟',
    tasks: [
      '<strong>批量票据整理建表：</strong>先备份原件，按【日期_开票方_金额】规范命名并汇总成核对表。',
      '<strong>多月台账异常排查：</strong>合并脱敏后的明细账，自动筛查重复单号、毛利异常与账期超期项。',
      '<strong>多供应商同口径比价：</strong>把 5 家不同格式报价单统一换算为同单位价格、税率与账期对比表。'
    ],
    prompt: '请读取已脱敏的【5家供应商报价单】，忽略修饰宣传语，整理成同口径比价 Excel 表格，列明单价、含税率、起订量、交付周期与账期，缺项统一标注【待核实】。'
  },
  sales: {
    badge: '销售 / 商务 BD',
    pain: '方案定制耗时久、拜访前背调来不及、跟进邮件写得生硬',
    save: '典型省时：定制提案与客户跟进 120 分钟 → 18 分钟',
    tasks: [
      '<strong>快速定制提案初稿：</strong>调取资料库里的产品手册与同行业案例，按客户痛点生成初版方案。',
      '<strong>客户拜访 1 分钟简报：</strong>梳理客户公开业务动态、核心关切与 3 个开场破冰问题。',
      '<strong>高情商跟进邮件：</strong>按背景、价值、行动项写出得体跟进信，妥善回应客户议价。'
    ],
    prompt: '参考资料库中的【产品介绍】与【制造行业案例】，为一家【200人精密加工企业负责人】起草初访后跟进邮件，包含会谈要点回顾、针对性建议与下一步沟通时间提议，语气诚恳克制。'
  },
  ops: {
    badge: '项目 / 业务运营',
    pain: '周报汇总催半天、多渠道反馈杂乱、跨部门进度难对齐',
    save: '典型省时：周报整合与数据复盘 90 分钟 → 15 分钟',
    tasks: [
      '<strong>四模块标准周报：</strong>把零散群聊和项目日志整理为「核心结论 / 关键数据 / 卡点支持 / 下周计划」。',
      '<strong>用户反馈自动归类：</strong>几百条售后或工单记录按问题类型聚类统计，直接产出改进优先级表。',
      '<strong>多项目分空间管理：</strong>按项目建立独立工作空间，历史版本、复盘表与模板井然有序。'
    ],
    prompt: '请读取本周【项目进度记录】与【客户反馈表】，按「核心成果、关键指标、当前卡点及所需支持、下周计划」四个模块输出一页简洁周报，并附一份高频问题TOP5统计表。'
  },
  hr: {
    badge: '人事 HR / 招聘培训',
    pain: '简历海选看花眼、面试题临时想、员工制度问题反复答',
    save: '典型省时：30 份简历初筛与面试准备 150 分钟 → 20 分钟',
    tasks: [
      '<strong>简历结构化初筛：</strong>按岗位硬条件与加分项批量打分，输出候选人对比表与核验重点。',
      '<strong>岗位定制面试题库：</strong>针对候选人简历里的项目经历，生成追问细节与评分参考标准。',
      '<strong>入职与制度指南：</strong>把考勤、转正、绩效、培训流程整理成通俗问答手册，缩短新人适应期。'
    ],
    prompt: '请读取已隐藏身份证号与联系方式的【候选人简历包】，按硬条件（3年ToB销售、可接受出差）与加分项（制造行业经验）整理成排序对比表，并为前 5 位各拟 3 个具体面试追问题。'
  },
  mkt: {
    badge: '市场 / 品牌新媒体',
    pain: '多平台改稿忙不过来、竞品拆解耗时长、创意初稿卡壳',
    save: '典型省时：一稿多平台改写与竞品梳理 120 分钟 → 20 分钟',
    tasks: [
      '<strong>核心卖点一稿多用：</strong>同一份产品更新说明，快速改写为公众号长文、小红书笔记与朋友圈配文。',
      '<strong>竞品公开内容拆解：</strong>结合插件整理同行公开宣传结构、卖点侧重与常见客户疑问。',
      '<strong>活动与视觉协同：</strong>起草活动页框架与视觉需求单，衔接 Ardot 等设计协作工具定稿。'
    ],
    prompt: '根据【新品核心卖点说明】，生成三套初稿：1) 800 字公众号深度介绍；2) 2 篇面向企业管理者的场景化短文案；3) 3 条销售转发朋友圈配文。要求用大白话，不编造未提供的数据。'
  }
};

function selectRoleTab(roleKey, btnEl) {
  document.querySelectorAll('#roleTabs .pill-tab').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderRoleCard(roleKey);
}

function renderRoleCard(roleKey) {
  const data = ROLE_SCENARIOS[roleKey];
  const box = document.getElementById('roleSwitcherContent');
  if (!data || !box) return;

  box.innerHTML = `
    <div class="role-panel" style="flex:1;">
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:9px;">
            <span class="badge badge-navy">${data.badge}</span>
            <span style="font-size:12px;font-weight:700;color:#A61F1F;">痛点：${data.pain}</span>
          </div>
          <ul class="clean-list" style="margin-top:8px;">
            ${data.tasks.map((t, i) => `<li><span class="check-dot">${i + 1}</span>${t}</li>`).join('')}
          </ul>
        </div>
        <div class="role-time-bar">
          <span>${data.save}</span>
        </div>
      </div>

      <div class="prompt-box" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="prompt-box-top">
            <span class="prompt-box-label">该岗位明天即可试跑的示范指令</span>
            <button type="button" class="btn-copy" onclick="copyPrompt(this)">一键复制</button>
          </div>
          <div class="prompt-box-text">${data.prompt}</div>
        </div>
        <div class="prompt-box-hint">
          操作提醒：把指令里【括号】内容换成脱敏后的真实文件并拖入输入框，结果经人工复核后再对外使用。
        </div>
      </div>
    </div>
  `;
}

// ===== 互动兵器 ③：企业 AI 投入产出（ROI）实时测算器 =====
function applyRoiPreset(staff, salary, mins) {
  const sEl = document.getElementById('roiStaff');
  const salEl = document.getElementById('roiSalary');
  const mEl = document.getElementById('roiMins');
  if (sEl) sEl.value = staff;
  if (salEl) salEl.value = salary;
  if (mEl) mEl.value = mins;
  calcROI();
}

function calcROI() {
  const staff = Number(document.getElementById('roiStaff')?.value || 30);
  const salary = Number(document.getElementById('roiSalary')?.value || 10000);
  const mins = Number(document.getElementById('roiMins')?.value || 45);

  const staffVal = document.getElementById('roiStaffVal');
  const salVal = document.getElementById('roiSalaryVal');
  const minsVal = document.getElementById('roiMinsVal');
  if (staffVal) staffVal.textContent = staff;
  if (salVal) salVal.textContent = salary.toLocaleString('zh-CN');
  if (minsVal) minsVal.textContent = mins;

  const annualHours = Math.round((staff * mins * 250) / 60);
  const annualDaysPerPerson = ((mins * 250) / 480).toFixed(1);
  const ratio = mins / 480;
  const equivHeadcount = (staff * ratio).toFixed(1);
  const annualMoneyWan = ((staff * salary * 12 * ratio) / 10000).toFixed(1);

  const moneyEl = document.getElementById('roiMoney');
  const hcEl = document.getElementById('roiHeadcount');
  const hcInlineEl = document.getElementById('roiHeadcountInline');
  const hoursEl = document.getElementById('roiHours');
  const daysEl = document.getElementById('roiDays');

  if (moneyEl) moneyEl.textContent = annualMoneyWan;
  if (hcEl) hcEl.textContent = equivHeadcount;
  if (hcInlineEl) hcInlineEl.textContent = equivHeadcount;
  if (hoursEl) hoursEl.textContent = annualHours.toLocaleString('zh-CN');
  if (daysEl) daysEl.textContent = annualDaysPerPerson;
}

// ===== 互动兵器 ④：现场产出《企业 AI 工具选型建议清单》生成器 =====
const SEL_SIZE_MAP = {
  micro: {
    label: '20 人以下小微团队',
    deploy: '以 WorkBuddy 桌面端轻量启动，老板与 3–5 名核心业务直接试跑，无需先期重 IT 投入。',
    version: '个人或小团队基础方案起步（具体档位与报价以当期官方公示为准）',
    pilot: '挑选 3 名骨干，2 周内跑通核心模板并沉淀共享文件夹。'
  },
  growth: {
    label: '20 - 100 人成长型企业',
    deploy: '以 WorkBuddy 为通用办公主工作台，挑 2–3 个高痛点部门组成 10–15 人首月种子营。',
    version: '首月小范围验证成效，同步评估企业版权限与共享资料库能力（以当期官方公示为准）',
    pilot: '第 1 周种子实操，第 2–3 周建部门模板库，第 4 周开 30 分钟内部复盘验收会。'
  },
  mid: {
    label: '100 - 500 人中型企业',
    deploy: 'WorkBuddy 作为全员办公底座，由信息中心或行政牵头立项，按部门分批推广。',
    version: '建议重点评估 WorkBuddy 企业版成员管理、插件审核与审计留痕（以当期官方公示为准）',
    pilot: '首月选 20–30 名种子骨干先行，签发四行数据边界，跑通后再分批扩至全员。'
  },
  enterprise: {
    label: '500 人以上集团机构',
    deploy: 'WorkBuddy 负责办公桌面侧提效，联动 IT 团队评估 ADP 定制核心业务应用与系统接入。',
    version: '按组织合规与权限审计要求对接企业版方案与技术评估（以当期官方公示为准）',
    pilot: '选定 1–2 个标杆子公司或职能中心试点 30 天，形成可复制验收指标后再集团推广。'
  }
};

const SEL_INDUSTRY_MAP = {
  mfg: {
    label: '制造与贸易供应链',
    extraTool: '若涉及多渠道外贸报价、商品详情页或老系统报表，可按需配合 Ardot 或评估 ADP 接入。',
    scenarios: ['供应商多方报价同口径比价表', '新旧采购/销售合同条款差异初查', '周度产销与交付异常汇报整理']
  },
  service: {
    label: '专业服务与咨询培训',
    extraTool: '高频产出方案与视觉演示，可主用 WorkBuddy 资料库沉淀历史案例，设计定稿搭配 Ardot。',
    scenarios: ['历史标杆案例检索与定制提案初稿', '客户访谈录音转五要素会议纪要', '标准化交付报告排版与多版本改写']
  },
  retail: {
    label: '零售电商与消费品',
    extraTool: '建议在 WorkBuddy 启用电商 ERP 与内容类插件，创意策划与海报改稿可配合 Miora + Ardot。',
    scenarios: ['店铺经营数据与商品退货原因归类', '新品核心卖点一稿改多平台文案', '大促排期表与跨部门对账清单核对']
  },
  tech: {
    label: '科技软件与互联网',
    extraTool: '非研发全员用 WorkBuddy 处理文档与汇报，研发工程团队配 CodeBuddy，定制业务服务用 ADP。',
    scenarios: ['产品需求评审纪要与用户反馈聚类', '客户技术方案与售后问答资料库', '项目周报四模块整合与风险预警']
  },
  finance: {
    label: '金融财税与合规机构',
    extraTool: '以 WorkBuddy 本地审阅与法条/投研插件为主，强合规需求务必先完成脱敏与权限评估。',
    scenarios: ['脱敏账表异常排查与同口径汇总', '法规条款检索辅助与合规文档初审', '客户尽调公开信息简报快速整理']
  }
};

const SEL_PAIN_MAP = {
  docs: {
    label: '文档周报与会议纪要耗时',
    firstWin: '首周先攻克「五要素会议纪要 + 四模块周报」，把每次会后整理压到 10 分钟内。'
  },
  sales: {
    label: '销售提案与客户响应偏慢',
    firstWin: '首周把公司报价口径、产品手册与 5 个标杆案例装进资料库，实现 15 分钟出定制提案初稿。'
  },
  finance: {
    label: '财务对账与台账核对繁琐',
    firstWin: '首周用脱敏样本跑通「票据命名汇总 + 多表异常核查」，先备份原件再交工具整理。'
  },
  kb: {
    label: '跨部门资料散乱难复用',
    firstWin: '首周按部门建 3 个标准资料库（制度/销售/交付），让新人与业务员自助查口径。'
  },
  mkt: {
    label: '营销文案与视觉出稿吃力',
    firstWin: '首周跑通「卖点一稿多平台改写 + 竞品公开结构拆解」，创意与视觉按需搭配 Miora/Ardot。'
  }
};

const SEL_SEC_MAP = {
  low: {
    label: '常规办公为主（低敏）',
    guard: '保持默认权限沙箱开启；对外发出的方案与通知执行数字、人名、出处三步人工核对。'
  },
  medium: {
    label: '含客户报价与账款（中敏）',
    guard: '上线前签发四行数据边界；客户名称与底价先脱敏再分析；改正式文件前切 Plan 先审计划并备份。'
  },
  high: {
    label: '含核心机密与强合规（高敏）',
    guard: '严格区分绿黄红灯，红灯机密严禁入框；全员仅开放最小授权目录，建议对接企业版权限审计与插件白名单（以当期官方公示为准）。'
  }
};

function updateSelectionChecklist() {
  const sizeKey = document.getElementById('selSize')?.value || 'growth';
  const indKey = document.getElementById('selIndustry')?.value || 'mfg';
  const painKey = document.getElementById('selPain')?.value || 'docs';
  const secKey = document.getElementById('selSec')?.value || 'medium';

  const sz = SEL_SIZE_MAP[sizeKey];
  const ind = SEL_INDUSTRY_MAP[indKey];
  const pn = SEL_PAIN_MAP[painKey];
  const sc = SEL_SEC_MAP[secKey];
  if (!sz || !ind || !pn || !sc) return;

  const cardsEl = document.getElementById('selSummaryCards');
  if (cardsEl) {
    cardsEl.innerHTML = `
      <div>
        <div class="card-title" style="font-size:15px;margin-bottom:8px;">实时匹配建议摘要</div>
        <ul class="clean-list" style="gap:8px;">
          <li style="font-size:12.8px;"><span class="check-dot">1</span><strong>主平台策略：</strong>${sz.deploy}</li>
          <li style="font-size:12.8px;"><span class="check-dot">2</span><strong>行业配搭：</strong>${ind.extraTool}</li>
          <li style="font-size:12.8px;"><span class="check-dot">3</span><strong>首周突破口：</strong>${pn.firstWin}</li>
          <li style="font-size:12.8px;"><span class="check-dot" style="background:var(--tint-red);color:#A61F1F;">4</span><strong>安全与权限：</strong>${sc.guard}</li>
        </ul>
      </div>
      <div class="card-teal" style="padding:10px 13px;font-size:12.5px;">
        <strong>推荐首月 3 个验收场景：</strong><br>
        ① ${ind.scenarios[0]}　② ${ind.scenarios[1]}　③ ${ind.scenarios[2]}
      </div>
    `;
  }

  const brandLine = WHITE_LABEL_BRAND ? `生成机构：${WHITE_LABEL_BRAND}\n` : '';
  const outputText =
`【企业 AI 工具选型与首月试点建议清单】
${brandLine}企业画像：${sz.label} | ${ind.label}
首要痛点：${pn.label} | 数据敏感度：${sc.label}

一、推荐平台与产品组合
1. 办公主平台：WorkBuddy（覆盖全员文档、表格、资料库与常用插件）
2. 行业协同建议：${ind.extraTool}
3. 版本与采购口径：${sz.version}

二、首月优先试点场景（选 3 项定验收指标）
1. 首周突破：${pn.firstWin}
2. 行业高频场景：
   - ${ind.scenarios[0]}
   - ${ind.scenarios[1]}
   - ${ind.scenarios[2]}

三、数据安全与权限底线
- 权限策略：全员保持「默认权限」安全沙箱；修改正式文件优先用 Plan 模式先审步骤。
- 四行边界：授权与脱敏业务单可进，工资单/证件/配方/网银密钥严禁入框，终审与外发一律归人。
- 专项要求：${sc.guard}

四、首月 30 天推进节奏
- ${sz.pilot}
- 配套建议：安排 Level 02 半天全岗位实操课，带脱敏真实文件现场练熟，迈过头三天上手关。`;

  const outEl = document.getElementById('selDeliverableText');
  if (outEl) outEl.textContent = outputText;
}

function copyDeliverable(btnEl) {
  const text = document.getElementById('selDeliverableText')?.textContent?.trim() || '';
  if (!text) return;
  if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent.trim();
  copyTextToClipboard(text, '已复制《企业 AI 工具选型建议清单》，可直接粘贴到微信或文档。', () => {
    btnEl.textContent = '✓ 已复制清单';
    btnEl.classList.add('copied');
    clearTimeout(btnEl._copyTimer);
    btnEl._copyTimer = setTimeout(() => {
      btnEl.textContent = btnEl.dataset.origLabel || '一键复制清单';
      btnEl.classList.remove('copied');
    }, 2000);
  });
}

// ===== Speaker Teleprompter Panel =====
function renderNotes(notes) {
  const container = document.getElementById('notesContent');
  if (!container) return;
  if (!notes) {
    container.innerHTML = '<div class="note-box"><div class="note-text">本页暂无讲师提词。</div></div>';
    return;
  }
  const pointsHtml = (notes.points || []).map(p => `<li>${p}</li>`).join('');
  container.innerHTML = `
    <div class="note-box">
      <div class="note-label">控场时间建议</div>
      <div class="note-text">${notes.time || ''}</div>
    </div>
    <div class="note-box golden">
      <div class="note-label">课堂可直接引用的金句</div>
      <div class="note-text" style="font-weight:700;color:#78350F;">${notes.quote || ''}</div>
    </div>
    <div class="note-box">
      <div class="note-label">讲师逐条讲稿</div>
      <div class="note-text"><ul>${pointsHtml}</ul></div>
    </div>
    ${notes.transition ? `
    <div class="note-box transition">
      <div class="note-label">下一页过渡句</div>
      <div class="note-text" style="font-weight:600;color:#1648A0;">${notes.transition}</div>
    </div>` : ''}
    <div class="note-box interactive">
      <div class="note-label">现场互动提问</div>
      <div class="note-text">${notes.question || ''}</div>
    </div>
    <div class="note-box rescue">
      <div class="note-label">现场追问应对</div>
      <div class="note-text">${notes.rescue || ''}</div>
    </div>
  `;
}

// ===== Navigation =====
function goToSlide(idx) {
  if (idx < 0 || idx >= ALL_SLIDES.length) return;
  currentIndex = idx;
  const s = ALL_SLIDES[currentIndex];
  if (s && s.id) {
    history.replaceState(null, '', window.location.search + '#' + s.id);
  }
  renderSlide();
}

function nextSlide() {
  if (currentIndex < ALL_SLIDES.length - 1) goToSlide(currentIndex + 1);
}

function prevSlide() {
  if (currentIndex > 0) goToSlide(currentIndex - 1);
}

function jumpToCourse(courseKey) {
  const idx = ALL_SLIDES.findIndex(s => s.course === courseKey);
  if (idx !== -1) {
    goToSlide(idx);
    closeDrawer();
  }
}

// ===== Clipboard & Toast =====
function copyPrompt(btnEl) {
  const box = btnEl.closest('.prompt-box');
  const text = box?.querySelector('.prompt-box-text')?.textContent?.trim() || '';
  if (!text) return;
  if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent.trim();
  copyTextToClipboard(text, '示范指令已复制，可直接粘贴试用。', () => {
    btnEl.textContent = '✓ 已复制';
    btnEl.classList.add('copied');
    clearTimeout(btnEl._copyTimer);
    btnEl._copyTimer = setTimeout(() => {
      btnEl.textContent = btnEl.dataset.origLabel || '一键复制';
      btnEl.classList.remove('copied');
    }, 1800);
  });
}

function copyTextToClipboard(text, successMsg, onSuccess) {
  if (!text) return;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => {
        showToast(successMsg);
        if (typeof onSuccess === 'function') onSuccess();
      })
      .catch(() => fallbackCopy(text, successMsg, onSuccess));
  } else {
    fallbackCopy(text, successMsg, onSuccess);
  }
}

function fallbackCopy(text, successMsg, onSuccess) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
    if (typeof onSuccess === 'function') onSuccess();
  } catch (e) {
    showToast('复制失败，请手动选中复制');
  }
  document.body.removeChild(ta);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// ===== Drawer, Notes, Fullscreen =====
function buildDrawer() {
  const list = document.getElementById('drawerList');
  if (!list) return;
  let html = '';
  let lastCourse = '';
  ALL_SLIDES.forEach((s, idx) => {
    if (s.course !== lastCourse) {
      html += `<div class="drawer-group-title">${COURSE_LABELS[s.course] || s.course}</div>`;
      lastCourse = s.course;
    }
    html += `
      <button type="button" class="drawer-item ${idx === currentIndex ? 'active' : ''}" onclick="goToSlide(${idx});closeDrawer();">
        <span class="drawer-num">${String(idx + 1).padStart(2, '0')}</span>
        <div>
          <div class="drawer-item-title">${s.title}</div>
          <div class="drawer-item-sub">${s.moduleTag} · ${s.timeTag}</div>
        </div>
      </button>
    `;
  });
  list.innerHTML = html;
}

function openDrawer() {
  document.getElementById('drawer')?.classList.add('open');
  document.getElementById('drawerBackdrop')?.classList.add('open');
}

function closeDrawer() {
  document.getElementById('drawer')?.classList.remove('open');
  document.getElementById('drawerBackdrop')?.classList.remove('open');
}

function toggleNotes() {
  notesOpen = !notesOpen;
  document.getElementById('notesPanel')?.classList.toggle('collapsed', !notesOpen);
  document.getElementById('btnNotes')?.classList.toggle('active', notesOpen);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

  if (e.key === 'ArrowRight' || e.key === 'PageDown') {
    e.preventDefault();
    nextSlide();
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    prevSlide();
  } else if (e.key === 'n' || e.key === 'N') {
    toggleNotes();
  } else if (e.key === 'm' || e.key === 'M') {
    const isOpen = document.getElementById('drawer')?.classList.contains('open');
    isOpen ? closeDrawer() : openDrawer();
  } else if (e.key === 'f' || e.key === 'F') {
    toggleFullscreen();
  } else if (e.key === 'Escape') {
    closeDrawer();
    closeLightbox();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  initWhiteLabel();
  const hash = (window.location.hash || '').replace('#', '').trim();
  if (hash) {
    const found = ALL_SLIDES.findIndex(s => s.id === hash);
    if (found !== -1) currentIndex = found;
  }
  buildDrawer();
  renderSlide();
});
