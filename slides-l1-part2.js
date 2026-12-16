window.SLIDES_L1_PART_2 = [
  /* ==================== 模块三（40 min · 4 页） ==================== */
  {
    id: 'l1-m3-1',
    course: 'm3',
    isCover: true,
    moduleTag: '模块三 · 场景与回报',
    timeTag: '80 - 83 min',
    title: '模块三：行业应用场景与投入产出',
    subtitle: '40 分钟看清各岗省哪块时间、算清人效账、避开四大失败坑',
    html: `
      <div class="cover-hero mod-3">
        <div>
          <div class="cover-eyebrow">模块三 · 40 分钟 · 岗位场景拆解、ROI 测算与避坑复盘</div>
          <h1 class="cover-h1">行业应用场景与<span class="accent-gold">投入产出测算</span></h1>
          <p class="cover-lead">
            老板批准预算看两件事：<strong>具体哪个岗位每周能省出真实工时</strong>，以及<strong>怎么确保上线三个月后大家还在用，避免沦为摆设</strong>。
          </p>
        </div>

        <div class="timeline-strip-3">
          <div class="tl-item">
            <div class="tl-time">83 - 96 min</div>
            <div class="tl-name">互动兵器 ② · 岗位场景切换器</div>
            <div class="tl-desc">覆盖老板与行政、财务、销售、运营、人事、市场六大职能高频省时场景。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">96 - 110 min</div>
            <div class="tl-name">互动兵器 ③ · ROI 实时测算器</div>
            <div class="tl-desc">滑块调人数、人均月成本与日均省时，现场算清年省工时与等效编制。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">110 - 120 min</div>
            <div class="tl-name">4 个常见失败坑复盘</div>
            <div class="tl-desc">剖析全员铺开、忽略脱敏、缺少验收、只买不教四大踩坑根因。</div>
          </div>
        </div>

        <div class="cover-foot-strip">
          <div>本模块目标：每个部门挑出 1–2 个高确定性场景，立项汇报有清晰的时间账本。</div>
          <button type="button" class="btn-nav primary" onclick="nextSlide()">打开岗位场景切换器 →</button>
        </div>
      </div>
    `,
    notes: {
      time: '01:20 - 01:23（3分钟）',
      quote: '“再好的工具，如果不落到具体工位和具体时间账上，听完课两天就凉了。模块三把场景和收益全摊在台面上算清楚。”',
      points: [
        '中场休息后快速拉回注意力，预告接下来连续两个全场最受欢迎的互动工具：岗位场景切换器和 ROI 实时测算器。',
        '引导每个部门听众带着纸笔或手机，挑出本部门最想先试的 1 个高频动作。'
      ],
      transition: '“先看互动兵器 ②：老板和六大核心职能部门，到底各自能省哪一块重复时间？”',
      question: '先请大家心里默想一个数字：自己部门里，每周重复抄写、核对、整理格式大概占掉多少小时？',
      rescue: '如果现场属于垂直单一行业（如制造或服务业），说明：“先看通用职能共性，等会选型清单里按贵司行业细化场景。”'
    }
  },
  {
    id: 'l1-m3-2',
    course: 'm3',
    moduleTag: '互动兵器 ② · 岗位场景',
    timeTag: '83 - 96 min',
    title: '老板与六大职能高频场景切换器',
    subtitle: '点击切换岗位，看清每天能省哪块重复时间',
    html: `
      <div class="pill-tabs" id="roleTabs" role="tablist" aria-label="老板与六大职能岗位">
        <button type="button" class="pill-tab active" data-role="boss" onclick="selectRoleTab('boss', this)">老板 / 管理者</button>
        <button type="button" class="pill-tab" data-role="admin" onclick="selectRoleTab('admin', this)">行政</button>
        <button type="button" class="pill-tab" data-role="finance" onclick="selectRoleTab('finance', this)">财务</button>
        <button type="button" class="pill-tab" data-role="sales" onclick="selectRoleTab('sales', this)">销售</button>
        <button type="button" class="pill-tab" data-role="ops" onclick="selectRoleTab('ops', this)">运营</button>
        <button type="button" class="pill-tab" data-role="hr" onclick="selectRoleTab('hr', this)">人事</button>
        <button type="button" class="pill-tab" data-role="mkt" onclick="selectRoleTab('mkt', this)">市场</button>
      </div>

      <div id="roleSwitcherContent" style="flex:1;display:flex;flex-direction:column;"></div>
    `,
    notes: {
      time: '01:23 - 01:36（13分钟）',
      quote: '“不用一上来改造全公司业务，每个岗位先抓 3 件每周必做、最磨人的重复活，省下来的时间立竿见影。”',
      points: [
        '按在场听众的岗位分布切换展示：老板必讲“长文压缩 + 双合同比对”，财务讲“发票整理 + 流水核对”，销售讲“提案初稿 + 客户背调”，行政/人事讲“纪要五要素 + 简历初筛”。',
        '右侧暗色指令框支持现场点「一键复制」，可以鼓励听众拍照带回去下周一直接试跑。'
      ],
      transition: '“每个岗位每天省下 30 到 60 分钟，听起来不多，但乘以人数和一年 250 个工作日是多少钱？下一页现场拉滑块算账。”',
      question: '刚才切到的这几个岗位里，哪一个场景最戳中你们团队现在的加班痛点？',
      rescue: '若现场有研发、客服或供应链人员问“怎么没单列我？”答：“供应链/采购可参照财务比价与运营台账，客服可参照人事制度问答库，研发则直接用前面提过的 CodeBuddy 搭配 WorkBuddy。”'
    }
  },
  {
    id: 'l1-m3-3',
    course: 'm3',
    moduleTag: '互动兵器 ③ · ROI 测算',
    timeTag: '96 - 110 min',
    title: '企业 AI 投入产出（ROI）实时测算器',
    subtitle: '拖动人数、成本与省时滑块，现场算清年度人效账',
    html: `
      <div class="roi-grid" style="flex:1;">
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="card-title" style="margin-bottom:14px;">输入本企业试点或推广参数</div>

            <div class="slider-group">
              <div class="slider-top">
                <span>1. 参与使用人数</span>
                <span class="slider-val"><span id="roiStaffVal">30</span> 人</span>
              </div>
              <input type="range" id="roiStaff" min="5" max="300" step="5" value="30" oninput="calcROI()" aria-label="参与使用人数">
            </div>

            <div class="slider-group">
              <div class="slider-top">
                <span>2. 人均综合月成本（含社保公积金）</span>
                <span class="slider-val">¥<span id="roiSalaryVal">10,000</span> / 月</span>
              </div>
              <input type="range" id="roiSalary" min="5000" max="30000" step="1000" value="10000" oninput="calcROI()" aria-label="人均综合月成本">
            </div>

            <div class="slider-group" style="margin-bottom:12px;">
              <div class="slider-top">
                <span>3. 人均每日净省时（保守估 30–60 分钟）</span>
                <span class="slider-val"><span id="roiMinsVal">45</span> 分钟 / 天</span>
              </div>
              <input type="range" id="roiMins" min="15" max="150" step="15" value="45" oninput="calcROI()" aria-label="人均每日净省时">
            </div>

            <div style="margin-top:8px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-muted);margin-bottom:6px;">一键切换典型规模预设：</div>
              <div class="preset-row">
                <button type="button" class="preset-btn" onclick="applyRoiPreset(10, 10000, 45)">10 人核心试点</button>
                <button type="button" class="preset-btn" onclick="applyRoiPreset(30, 10000, 45)">30 人部门推广</button>
                <button type="button" class="preset-btn" onclick="applyRoiPreset(100, 12000, 45)">100 人中型企业</button>
              </div>
            </div>
          </div>

          <div class="card-soft" style="padding:10px 13px;margin-top:12px;font-size:12px;color:var(--ink-secondary);line-height:1.55;">
            <strong>测算口径说明：</strong>按每年 250 个工作日、每日 8 小时（480 分钟）估算释放的人力时间价值，用于立项参考；实际收益取决于岗位匹配度、资料沉淀与复核执行。工具费用以当期官方公示为准。
          </div>
        </div>

        <div class="roi-result-box">
          <div>
            <span class="badge badge-teal">年度估算释放人力价值</span>
            <div class="roi-big-num">¥<span id="roiMoney">33.8</span> 万 / 年</div>
            <div style="font-size:13px;color:#CBD5E1;line-height:1.55;">
              相当于在不增加招人预算的前提下，为团队腾出 <strong style="color:#FCD34D;" id="roiHeadcountInline">2.8</strong> 名全职人力的有效工作时长。
            </div>

            <div class="roi-kpi-grid">
              <div class="roi-kpi">
                <div class="roi-kpi-lbl">年度省下总工时</div>
                <div class="roi-kpi-val"><span id="roiHours">5,625</span> h</div>
              </div>
              <div class="roi-kpi">
                <div class="roi-kpi-lbl">等效全职编制</div>
                <div class="roi-kpi-val" style="color:#FCD34D;"><span id="roiHeadcount">2.8</span> 名</div>
              </div>
              <div class="roi-kpi">
                <div class="roi-kpi-lbl">人均年增工作日</div>
                <div class="roi-kpi-val" style="color:#5EEAD4;"><span id="roiDays">23.4</span> 天</div>
              </div>
            </div>
          </div>

          <div style="margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.14);font-size:12.5px;color:#CBD5E1;line-height:1.6;">
            <strong style="color:#FFFFFF;">管理层算账提醒：</strong>省出来的时间必须有去处，例如多跟进高意向客户、多做一次合同复核、缩短交付周期，才会真正变成利润。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '01:36 - 01:50（14分钟）',
      quote: '“保守按每人每天只省 45 分钟算，30 人团队一年就能腾出五千多小时，相当于多出将近 3 名全职人手。”',
      points: [
        '现场邀请 1–2 位企业负责人报出自家试点人数和平均月成本，当众拉动滑块算账，把抽象概念变成老板立刻有感的数字。',
        '主动强调口径克制：把滑块默认设在保守的 45 分钟而非夸大的 2 小时，反而更能赢得高管信任。'
      ],
      transition: '“账算出来这么可观，为什么现实中还是有不少企业花了钱、开了会，三个月后活跃度掉到不到两成？下一页复盘四个最常见的失败坑。”',
      question: '现场哪位管理者愿意报一下自己部门的人数，我们当场拉滑块算一笔保守账？',
      rescue: '若财务总监质疑“省下的工时不等于直接省下现金”答：“讲得准确。这笔账测算的是‘产能释放价值’。想转成现金，要把腾出的工时投到增收岗位或减缓新增招人。”'
    }
  },
  {
    id: 'l1-m3-4',
    course: 'm3',
    moduleTag: '模块三 · 避坑复盘',
    timeTag: '110 - 120 min',
    title: '企业上 AI 最常见的 4 个失败坑复盘',
    subtitle: '从真实踩坑案例倒推，避开高投入低活跃的陷阱',
    html: `
      <div class="grid-2" style="margin-bottom:14px;">
        <div class="card-red">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge badge-red">失败坑 01</span>
            <span style="font-size:12px;font-weight:700;color:#A61F1F;">贪大求全</span>
          </div>
          <div class="card-title">一上来就全员铺开采购</div>
          <p class="card-desc" style="margin-bottom:8px;">没验证具体岗位场景，直接给几百人买账号发通知，一个月后登录率不足一成，浪费预算又挫伤信心。</p>
          <div style="font-size:12.5px;font-weight:700;color:var(--brand-teal-deep);">✓ 正确做法：先挑 2–3 个高痛点部门、10% 种子骨干跑通首月试点，再按成效扩面。</div>
        </div>

        <div class="card-red">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge badge-red">失败坑 02</span>
            <span style="font-size:12px;font-weight:700;color:#A61F1F;">裸奔上线</span>
          </div>
          <div class="card-title">不做数据分级与脱敏规范</div>
          <p class="card-desc" style="margin-bottom:8px;">没有提前讲清哪类文件能进、哪类严禁上传，结果要么法务安全一票否决，要么员工私自传敏感表埋隐患。</p>
          <div style="font-size:12.5px;font-weight:700;color:var(--brand-teal-deep);">✓ 正确做法：上线前签清数据进出边界表，黄灯客户表先隐名脱敏，红灯密钥严禁入框。</div>
        </div>

        <div class="card-red">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge badge-red">失败坑 03</span>
            <span style="font-size:12px;font-weight:700;color:#A61F1F;">流于口号</span>
          </div>
          <div class="card-title">没有可量化的成果验收</div>
          <p class="card-desc" style="margin-bottom:8px;">只要求“大家多用 AI”，没规定月底要交出什么模板、哪份报表提速多少，过两周全员回到老习惯。</p>
          <div style="font-size:12.5px;font-weight:700;color:var(--brand-teal-deep);">✓ 正确做法：每个试点岗位定 2 个硬指标，例如“周报耗时减半”“沉淀 1 份部门资料库”。</div>
        </div>

        <div class="card-red">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge badge-red">失败坑 04</span>
            <span style="font-size:12px;font-weight:700;color:#A61F1F;">只买不教</span>
          </div>
          <div class="card-title">只发账号不配场景演练</div>
          <p class="card-desc" style="margin-bottom:8px;">发完安装包让员工自学，一线忙于手头急事，试两次没出好效果就直接卸载。</p>
          <div style="font-size:12.5px;font-weight:700;color:var(--brand-teal-deep);">✓ 正确做法：配半天带电脑实操课 + 部门示范指令集 + 首月内部评比分享，帮大家迈过头三天。</div>
        </div>
      </div>

      <div class="takeaway-bar">
        <div>避坑总原则：<span>小范围种子先行 + 安全红线前置 + 明确验收产出 + 带练陪跑过头周。</span></div>
        <button type="button" class="btn-nav primary" onclick="jumpToCourse('m4')">进入模块四：治理与产出 →</button>
      </div>
    `,
    notes: {
      time: '01:50 - 02:00（10分钟）',
      quote: '“企业推 AI 烂尾，十有八九栽在四个字：铺太宽、没脱敏、无验收、只发不教。”',
      points: [
        '四张卡片两两呼应：左边两个（铺全员、没脱敏）是启动前决策失误，右边两个（无验收、不教用法）是推进期管理断档。',
        '借第 4 个坑自然埋下后续半天实操课（Level 02）的必要性，但措辞保持客观克制、绝不硬销。'
      ],
      transition: '“刚才第 2 个失败坑提到了安全与脱敏，这正是老板、财务和法务最看重的一票否决项。进入最后一个模块：把安全底线立住，再当堂产出贵司的《选型建议清单》。”',
      question: '这四个坑里，如果你们下个月启动试点，最需要先补齐哪一块准备？',
      rescue: '若 HR 问“怎么让老员工不抵触？”答：“两条经验：一是管理层公开承诺提效不借机裁员减薪；二是把标兵做出的好模板在月会上表扬发小额奖金，用同伴示范带动。”'
    }
  },

  /* ==================== 模块四（30 min · 4 页） ==================== */
  {
    id: 'l1-m4-1',
    course: 'm4',
    isCover: true,
    moduleTag: '模块四 · 治理与产出',
    timeTag: '120 - 123 min',
    title: '模块四：安全治理、合规底线与选型产出',
    subtitle: '30 分钟立好权限与四行数据红线，现场生成选型建议清单',
    html: `
      <div class="cover-hero mod-4">
        <div>
          <div class="cover-eyebrow">模块四 · 30 分钟 · 安全护栏、合规边界与当堂交付</div>
          <h1 class="cover-h1">安全治理、合规底线与<span class="accent">选型产出</span></h1>
          <p class="cover-lead">
            敢不敢在企业真用 AI，关键看<strong>风险能不能关进笼子</strong>。最后 30 分钟，用真实权限界面讲清安全底线，并当堂生成贵司可带走的<strong>《企业 AI 工具选型建议清单》</strong>。
          </p>
        </div>

        <div class="timeline-strip-3">
          <div class="tl-item">
            <div class="tl-time">123 - 133 min</div>
            <div class="tl-name">实景 ③ · 权限与四行边界</div>
            <div class="tl-desc">看懂默认权限沙箱、Ask/Plan/Craft 三模式与数据进出四行表。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">133 - 144 min</div>
            <div class="tl-name">互动兵器 ④ · 选型清单生成</div>
            <div class="tl-desc">四步勾选企业画像，一键生成并复制本场结构化交付物。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">144 - 150 min</div>
            <div class="tl-name">总结与三阶进阶路线</div>
            <div class="tl-desc">对齐 Level 01 → Level 02 → Level 03 落地推进阶梯。</div>
          </div>
        </div>

        <div class="cover-foot-strip">
          <div>本模块目标：法务与老板对安全边界心里有底，每位参会者带走结构化选型清单。</div>
          <button type="button" class="btn-nav primary" onclick="nextSlide()">查看权限与数据边界 →</button>
        </div>
      </div>
    `,
    notes: {
      time: '02:00 - 02:03（3分钟）',
      quote: '“效率决定能跑多快，安全决定能跑多远。最后半小时，立规矩、出清单、定下步。”',
      points: [
        '把最后 30 分钟节奏交底，提醒大家准备手机或笔记软件，10 分钟后一起在选型清单生成器里产出本企业专属方案。'
      ],
      transition: '“先看实景导览 ③：WorkBuddy 软件本身怎么拦住高风险操作，企业书面制度又该怎么画清数据红线？”',
      question: '在座负责财务、法务、IT 或管全局的伙伴，上 AI 时最担心哪一类安全事故？',
      rescue: '若现场有人担心“上传文件会不会拿去训练公开模型”答：“企业级场景务必区分个人试用与企业版合规协议，具体数据留存与隐私条款以当期官方企业版协议公示为准，同时前端坚持敏感字段脱敏。”'
    }
  },
  {
    id: 'l1-m4-2',
    course: 'm4',
    moduleTag: '实景导览 ③ · 安全治理',
    timeTag: '123 - 133 min',
    title: '实景导览 ③：权限审批与四行数据边界',
    subtitle: '看懂默认沙箱与三级模式，签清数据进出四行红线',
    html: `
      <div style="display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;">
        <div id="shot_l1_permissions" class="shot-compact"></div>

        <div style="display:grid;grid-template-columns:0.86fr 1.34fr;gap:14px;align-items:stretch;">
          <div class="card-navy" style="padding:12px 15px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:13.5px;font-weight:800;color:var(--brand-deep);margin-bottom:8px;">三级动手模式（按风险切换）</div>
              <ul class="clean-list" style="gap:7px;">
                <li style="font-size:12.5px;"><span class="check-dot" style="background:var(--tint-blue);color:#1648A0;">A</span><strong>Ask 问答：</strong>只答不动手、不改本地文件，适合查概念与润色。</li>
                <li style="font-size:12.5px;"><span class="check-dot" style="background:var(--tint-amber);color:#8A5004;">P</span><strong>Plan 规划：</strong>先出步骤清单、人工点头再动，适合正式报表合同。</li>
                <li style="font-size:12.5px;"><span class="check-dot">C</span><strong>Craft 执行：</strong>直接生成文件，遇删除或跨目录仍弹窗审批。</li>
              </ul>
            </div>
            <div style="margin-top:8px;font-size:11.5px;color:var(--ink-muted);">铁律：只授权最小子目录，改动正式原件前先留备份。</div>
          </div>

          <div class="card" style="padding:12px 15px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;gap:8px;flex-wrap:wrap;">
              <div style="font-size:13.5px;font-weight:800;color:var(--ink-primary);">四行数据进出书面边界（企业上线必签）</div>
              <span class="badge badge-red">账款脱敏进 · 工资密钥禁 · 终审归人</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th style="width:13%;padding:6px 8px;">流向</th>
                  <th style="width:31%;padding:6px 8px;">绿灯放行</th>
                  <th style="width:36%;padding:6px 8px;color:#A61F1F;">红线严禁</th>
                  <th style="width:20%;padding:6px 8px;">把关归属</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:6px 8px;"><strong>1. 进</strong></td>
                  <td style="padding:6px 8px;">授权订单、脱敏账款、通用价表</td>
                  <td style="padding:6px 8px;">工资单、证件号、核心配方、网银密钥</td>
                  <td style="padding:6px 8px;">业务 + 安全双签</td>
                </tr>
                <tr>
                  <td style="padding:6px 8px;"><strong>2. 产</strong></td>
                  <td style="padding:6px 8px;">附行号与来源标注的初稿草表</td>
                  <td style="padding:6px 8px;">禁无据编造数字、禁作法定凭证</td>
                  <td style="padding:6px 8px;">终审结论归人</td>
                </tr>
                <tr>
                  <td style="padding:6px 8px;"><strong>3. 出</strong></td>
                  <td style="padding:6px 8px;">人工复核后的报价、纪要与通知</td>
                  <td style="padding:6px 8px;">禁跳过人工直接群发、签约或打款</td>
                  <td style="padding:6px 8px;">指定专人放行</td>
                </tr>
                <tr>
                  <td style="padding:6px 8px;"><strong>4. 存</strong></td>
                  <td style="padding:6px 8px;">日志、模板与成品存公司合规域</td>
                  <td style="padding:6px 8px;">禁将内部资料私自导出至个人网盘</td>
                  <td style="padding:6px 8px;">按保密审计管</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `,
    shotConfig: {
      containerId: 'shot_l1_permissions',
      image: 'assets/wb_permissions.png',
      pins: [
        {
          n: 1, x: 50, y: 41, label: '默认权限 = 安全沙箱（必保）',
          kid: '所有操作约束在安全沙箱内运行，一旦超出授权目录、涉及删除覆盖或敏感指令，必须暂停弹窗请示。',
          use: '管理层、财务和法务放心交付常规文档，源头防止误删原件与越权读写。',
          how: '全员日常保持「默认权限」，看到审批弹窗时核对文件路径再决定允许或拒绝。'
        },
        {
          n: 2, x: 57, y: 48, label: '允许完全访问（谨慎开关）',
          kid: '仅在独立测试目录且原件已完整备份时，为大批量文件整理临时开启。',
          use: '企业常规办公建议默认关闭，高风险批量动作优先保留人工逐步确认。',
          how: '如确需批量整理，先复制一份备份目录再操作，完工立刻切回默认权限。'
        },
        {
          n: 3, x: 41, y: 69, label: '官方无敏快捷体验入口',
          kid: '软件内置公开热点简报、电脑卡顿排查等零敏感数据示范任务。',
          use: '新员工首日上手先用公开话题练手，不用拿公司机密文件当试验品。',
          how: '首日培训先点一条公开快捷指令体验全流程，熟悉弹窗机制后再进业务场景。'
        }
      ]
    },
    notes: {
      time: '02:03 - 02:13（10分钟）',
      quote: '“软件靠默认权限沙箱和 Ask/Plan/Craft 挡住手滑，制度靠四行书面边界说清账款脱敏能进、工资密钥禁进、终审永远归人。”',
      points: [
        '先点开上方 3 个红点让老板亲眼看到界面原话“当前为默认权限，所有操作都会在安全沙箱约束内进行，超出范围会请求你的允许”。',
        '再快速拆解左下 Ask / Plan / Craft 三级动手权限，最后停在右下四行数据进出书面表，建议管理层直接拍下当首版内控红线。'
      ],
      transition: '“认知、选型、ROI、安全四根柱子全部立齐了。现在进入今天最实用的现场交付环节：4 步生成贵司专属《企业 AI 工具选型建议清单》。”',
      question: '对照右下这张四行边界表，贵司推行 AI 前，最先要写进“红线严禁”的两类文件是什么？',
      rescue: '若 IT 问“企业版有没有管理员后台统一管控权限？”答：“中大型企业可重点评估企业版在成员权限、插件审核与审计留痕上的能力，具体模块配置以当期官方公示与技术对接为准。”'
    }
  },
  {
    id: 'l1-m4-3',
    course: 'm4',
    moduleTag: '互动兵器 ④ · 当堂交付物',
    timeTag: '133 - 144 min',
    title: '现场产出：《企业 AI 工具选型建议清单》',
    subtitle: '选定四项企业画像，一键生成本场可带走的选型建议',
    html: `
      <div class="builder-controls">
        <div>
          <label class="field-label" for="selSize">1. 企业人员规模</label>
          <select id="selSize" class="field-select" onchange="updateSelectionChecklist()">
            <option value="micro">20 人以下小微团队</option>
            <option value="growth" selected>20 - 100 人成长型企业</option>
            <option value="mid">100 - 500 人中型企业</option>
            <option value="enterprise">500 人以上集团机构</option>
          </select>
        </div>

        <div>
          <label class="field-label" for="selIndustry">2. 核心所属行业</label>
          <select id="selIndustry" class="field-select" onchange="updateSelectionChecklist()">
            <option value="mfg" selected>制造与贸易供应链</option>
            <option value="service">专业服务与咨询培训</option>
            <option value="retail">零售电商与消费品</option>
            <option value="tech">科技软件与互联网</option>
            <option value="finance">金融财税与合规机构</option>
          </select>
        </div>

        <div>
          <label class="field-label" for="selPain">3. 首要提效痛点</label>
          <select id="selPain" class="field-select" onchange="updateSelectionChecklist()">
            <option value="docs" selected>文档周报与会议纪要耗时</option>
            <option value="sales">销售提案与客户响应偏慢</option>
            <option value="finance">财务对账与台账核对繁琐</option>
            <option value="kb">跨部门资料散乱难复用</option>
            <option value="mkt">营销文案与视觉出稿吃力</option>
          </select>
        </div>

        <div>
          <label class="field-label" for="selSec">4. 数据敏感度等级</label>
          <select id="selSec" class="field-select" onchange="updateSelectionChecklist()">
            <option value="low">常规办公为主（低敏）</option>
            <option value="medium" selected>含客户报价与账款（中敏）</option>
            <option value="high">含核心机密与强合规（高敏）</option>
          </select>
        </div>
      </div>

      <div class="deliverable-grid">
        <div class="card" id="selSummaryCards" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;"></div>

        <div class="prompt-box" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="prompt-box-top">
              <span class="prompt-box-label">《企业 AI 工具选型与首月试点建议清单》</span>
              <button type="button" class="btn-copy" id="btnCopyDeliverable" onclick="copyDeliverable(this)">一键复制清单</button>
            </div>
            <div class="deliverable-output" id="selDeliverableText"></div>
          </div>
          <div class="prompt-box-hint">
            交付说明：复制后可直接发给管理层或项目群作为立项备忘，商务版本与价格请以当期官方公示为准。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '02:13 - 02:24（11分钟）',
      quote: '“一堂好课的标志，是听众离场手里有东西。现在请一两位代表报出贵司四项画像，我们当场生成一份能直接发管理群的《选型建议清单》。”',
      points: [
        '现场点选 2 组典型企业画像演示（如“成长型制造企业 + 中敏”与“中型零售电商 + 营销痛点”），直观展示主平台、配搭工具、首月试点场景与安全红线的联动变化。',
        '演示点击右上角「一键复制清单」，引导学员拍照或向助教领取清单模板带回公司开立项会。'
      ],
      transition: '“选型建议清单拿到手了，最后 6 分钟，把今天学完之后怎么一步步在公司真正跑起来的三阶路线讲清楚。”',
      question: '现场有哪家企业愿意报一下这四个选项？我们当场替您把首月选型建议跑出来。',
      rescue: '若单家企业内训（所有人同一画像），直接锁定该公司真实规模、行业、痛点与敏感度，逐条与高管确认首月 3 个试点部门与验收标准。'
    }
  },
  {
    id: 'l1-m4-4',
    course: 'm4',
    isCover: true,
    moduleTag: '课程总结与进阶',
    timeTag: '144 - 150 min',
    title: '总结与三阶进阶：听得懂 → 会用 → 会搭',
    subtitle: '从建立认知共识出发，分三阶稳步推进企业 AI 落地',
    html: `
      <div class="cover-hero">
        <div>
          <div class="cover-eyebrow">课程总结 · 企业 AI 落地三阶进阶路线</div>
          <h1 class="cover-h1">从<span class="accent">听得懂</span>，走向<span class="accent-blue">会用它</span>与<span class="accent-gold">会搭它</span></h1>
          <p class="cover-lead">
            今天 2.5 小时完成了最关键的第一步：<strong>全员认知对齐、看清平台选型、立住安全底线、产出选型建议清单</strong>。接下来按三阶稳步推进，避免听完就忘。
          </p>
        </div>

        <div class="cover-cards-3">
          <div class="cover-mini-card static-card" style="border-top:3px solid #2DD4BF;">
            <div class="cover-card-head">
              <span class="badge badge-teal">Level 01 · 已完成</span>
              <span class="cover-card-meta">2.5 小时</span>
            </div>
            <div class="cover-card-title">理论认知与平台选型课</div>
            <div class="cover-card-desc">
              目标：<strong>听得懂、会选型</strong>。<br>
              对齐管理层与全员认知，算清 ROI，明确安全底线，带走《企业 AI 工具选型建议清单》。
            </div>
          </div>

          <div class="cover-mini-card static-card" style="border-top:3px solid #60A5FA;">
            <div class="cover-card-head">
              <span class="badge badge-blue">Level 02 · 下一步推荐</span>
              <span class="cover-card-meta">半天实操</span>
            </div>
            <div class="cover-card-title">WorkBuddy 全岗位实战训练营</div>
            <div class="cover-card-desc">
              目标：<strong>带电脑上手、明天会用它</strong>。<br>
              人人跟着实操文档写作、表格分析、资料库搭建与常用插件，当堂做出本岗位真实工作成果。
            </div>
          </div>

          <div class="cover-mini-card static-card" style="border-top:3px solid #FBBF24;">
            <div class="cover-card-head">
              <span class="badge badge-gold">Level 03 · 深度落地</span>
              <span class="cover-card-meta">1 - 2 天工作坊</span>
            </div>
            <div class="cover-card-title">部门工作流搭建与治理工作坊</div>
            <div class="cover-card-desc">
              目标：<strong>按部门会搭它、建企业资产</strong>。<br>
              梳理部门 SOP、搭建定时任务与专属技能包、配齐权限审计与 90 天验收机制。
            </div>
          </div>
        </div>

        <div class="cover-foot-strip">
          <div id="closingBrandNote">课后三件小事：① 本周内确定 2–3 个试点岗位 ② 签发四行数据边界 ③ 预约 Level 02 半天实操课</div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn-nav" onclick="goToSlide(18)">返回选型清单</button>
            <button type="button" class="btn-nav primary" onclick="goToSlide(0)">回到课程封面</button>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '02:24 - 02:30（6分钟）',
      quote: '“今天 Level 01 帮大家把地图画清、把红线立好；下一步就是让核心骨干带着电脑进 Level 02 半天实操，亲手跑出第一批省时成果，再进 Level 03 把部门经验沉淀成公司资产。”',
      points: [
        '总结本场四大收获：懂智能体原理、会用四维标准选平台、算清 ROI 与避坑、手握四行安全红线与选型清单。',
        '清晰交代三阶演进路线（Level 01 听得懂 → Level 02 会用它 → Level 03 会搭它），自然承接管理层或培训负责人的二期实操内训需求。',
        '留出最后 2–3 分钟答疑，感谢大家全程投入。'
      ],
      transition: '“以上是今天 Level 01 全部内容。最后留出几分钟时间，欢迎大家针对选型、试点和后续实操安排现场提问。”',
      question: '听完两个半小时，大家下周一回到公司准备先启动的第一个动作是什么？',
      rescue: '若客户现场询问 Level 02 实操课准备事项，答：“参训人员带电脑、提前按通知装好 WorkBuddy 客户端，并准备 1–2 份脱敏后的日常真实文档或表格即可。”'
    }
  }
];
