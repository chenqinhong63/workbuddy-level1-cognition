window.SLIDES_L1_PART_1 = [
  /* ==================== 总览（2 页） ==================== */
  {
    id: 'l1-ov-1',
    course: 'overview',
    isCover: true,
    moduleTag: '课程封面',
    timeTag: '开场 3 min',
    title: '企业 AI 认知与 WorkBuddy 选型课',
    subtitle: '2.5 小时建立管理共识，现场带走《企业 AI 工具选型建议清单》',
    html: `
      <div class="cover-hero">
        <div>
          <div class="cover-eyebrow" id="coverBrandEyebrow">Level 01 理论认知与平台选型课 · 2.5 小时企业公开课 / 内训开场</div>
          <h1 class="cover-h1">企业 AI 认知与 <span class="accent">WorkBuddy</span> 选型课</h1>
          <p class="cover-lead">
            面向<strong>企业管理层、业务骨干与全员扫盲</strong>。不讲代码、不堆术语，用 150 分钟理清 AI 发展、看懂工具选型、算清投入产出、立好安全底线，当堂产出<strong>《企业 AI 工具选型建议清单》</strong>。
          </p>
        </div>

        <div class="cover-cards-4">
          <button type="button" class="cover-mini-card" onclick="jumpToCourse('m1')">
            <div class="cover-card-head">
              <span class="badge badge-teal">模块一</span>
              <span class="cover-card-meta">40 min</span>
            </div>
            <div class="cover-card-title">AI 趋势与管理者再认知</div>
            <div class="cover-card-desc">分清聊天 AI 与智能体工作台，立住 80/15/5 人机分工与避坑原则。</div>
          </button>

          <button type="button" class="cover-mini-card" onclick="jumpToCourse('m2')">
            <div class="cover-card-head">
              <span class="badge badge-blue">模块二</span>
              <span class="cover-card-meta">40 min</span>
            </div>
            <div class="cover-card-title">应用全景与平台选型</div>
            <div class="cover-card-desc">腾讯五大产品罗盘、四维评估表，实景看懂 WorkBuddy 主屏与插件生态。</div>
          </button>

          <button type="button" class="cover-mini-card" onclick="jumpToCourse('m3')">
            <div class="cover-card-head">
              <span class="badge badge-gold">模块三</span>
              <span class="cover-card-meta">40 min</span>
            </div>
            <div class="cover-card-title">岗位场景与投入产出</div>
            <div class="cover-card-desc">老板与六大职能省时切换、现场算 ROI 账本、复盘四大落地失败坑。</div>
          </button>

          <button type="button" class="cover-mini-card" onclick="jumpToCourse('m4')">
            <div class="cover-card-head">
              <span class="badge badge-teal">模块四</span>
              <span class="cover-card-meta">30 min</span>
            </div>
            <div class="cover-card-title">安全治理与选型产出</div>
            <div class="cover-card-desc">权限沙箱导览、四行数据书面边界，一键生成本企业选型建议清单。</div>
          </button>
        </div>

        <div class="cover-foot-strip">
          <div id="coverBrandFooter">适用场合：管理层共识会 · 全员 AI 扫盲 · 企业内训周开场 · 客户沙龙</div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn-nav" onclick="openDrawer()">查看 20 页目录</button>
            <button type="button" class="btn-nav primary" onclick="nextSlide()">开始 150 分钟课程 →</button>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '开场 3 分钟',
      quote: '“各位管理层和同事大家好。大家最懂业务和行业，我负责把 AI 工具拆成大白话。今天两个半小时，不写一行代码，带大家听懂原理、选对平台、算清回报，现场带走一份选型清单。”',
      points: [
        '破冰定调：说明本课是 Level 01 认知与选型课，目的是先对齐全员共识，避免买错工具、乱传数据、花钱没人用。',
        '讲师提示：大屏投影时按 N 键保持提词栏收起，听众只看纯净画面；若为合作机构交付，可在网址后加 ?brand=机构名 一键切换署名。'
      ],
      transition: '“两个半小时怎么安排、最终带走什么成果？先花 2 分钟看全局路线图。”',
      question: '开场先摸个底：平时已经在工作里每周用两次以上 AI 的同事请举手？觉得“用了但还不够顺手”的请再举手？',
      rescue: '若现场全是老板或全是业务骨干，补一句：“管理视角看选型、ROI 与安全，一线视角看主屏演示和六大岗位省时场景，两边都能对号入座。”'
    }
  },
  {
    id: 'l1-ov-2',
    course: 'overview',
    moduleTag: '全局议程与产出',
    timeTag: '开场 2 min',
    title: '150 分钟全局议程与产出路线图',
    subtitle: '四段递进，听懂原理、看懂选型、带走落地方案',
    html: `
      <div class="grid-4" style="margin-bottom:16px;">
        <div class="card-teal">
          <div class="badge badge-teal" style="margin-bottom:8px;">00 - 40 min</div>
          <div class="card-title">一 · 认知对齐</div>
          <ul class="clean-list">
            <li><span class="check-dot">1</span>聊天 AI 与智能体差异</li>
            <li><span class="check-dot">2</span>三张图理清 AI 边界</li>
            <li><span class="check-dot">3</span>80/15/5 黄金分工</li>
            <li><span class="check-dot">4</span>管理者三大误区破局</li>
          </ul>
        </div>

        <div class="card-blue">
          <div class="badge badge-blue" style="margin-bottom:8px;">40 - 80 min</div>
          <div class="card-title">二 · 平台选型</div>
          <ul class="clean-list">
            <li><span class="check-dot">1</span>腾讯五大产品选型罗盘</li>
            <li><span class="check-dot">2</span>企业四维评估打分表</li>
            <li><span class="check-dot">3</span>WorkBuddy 主屏实景</li>
            <li><span class="check-dot">4</span>插件生态与工具连接</li>
          </ul>
        </div>

        <div class="card-gold">
          <div class="badge badge-gold" style="margin-bottom:8px;">80 - 120 min</div>
          <div class="card-title">三 · 场景与账本</div>
          <ul class="clean-list">
            <li><span class="check-dot">1</span>老板与六大职能切换</li>
            <li><span class="check-dot">2</span>现场拉滑块测算 ROI</li>
            <li><span class="check-dot">3</span>四大常见失败坑复盘</li>
            <li><span class="check-dot">4</span>选定首月试点突破口</li>
          </ul>
        </div>

        <div class="card-navy">
          <div class="badge badge-navy" style="margin-bottom:8px;">120 - 150 min</div>
          <div class="card-title">四 · 治理与产出</div>
          <ul class="clean-list">
            <li><span class="check-dot">1</span>权限沙箱与三级模式</li>
            <li><span class="check-dot">2</span>四行数据进出书面表</li>
            <li><span class="check-dot">3</span>生成《选型建议清单》</li>
            <li><span class="check-dot">4</span>对齐后续实操进阶路</li>
          </ul>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:14px;">
        <div class="card-soft">
          <div class="card-title" style="font-size:14.5px;">带走收获 ① · 一套共识语言</div>
          <div class="card-desc" style="font-size:13px;">老板、IT 与业务部门用同一套口径谈智能体、分工与边界，减少鸡同鸭讲。</div>
        </div>
        <div class="card-soft">
          <div class="card-title" style="font-size:14.5px;">带走收获 ② · 一笔可算人效账</div>
          <div class="card-desc" style="font-size:13px;">当堂按自家人数与薪资算出年省工时与等效编制，立项汇报有据可查。</div>
        </div>
        <div class="card-soft">
          <div class="card-title" style="font-size:14.5px;">带走收获 ③ · 一份选型建议清单</div>
          <div class="card-desc" style="font-size:13px;">结合行业、规模与数据敏感度，生成可复制带走的《企业 AI 工具选型建议清单》。</div>
        </div>
      </div>

      <div class="takeaway-bar">
        <div>本场定位：<span>先想清楚再动手</span>。听懂为什么选、选哪一款、怎么防风险，下阶段再进半天实操把技能练熟。</div>
        <span class="badge badge-teal">共 20 页 · 4 项互动工具</span>
      </div>
    `,
    notes: {
      time: '开场 2 分钟',
      quote: '“企业上 AI 怕的往往是还没对齐认知就匆忙采购。今天按认知、选型、账本、治理四步走，最后每人带走一份可直接汇报的选型建议清单。”',
      points: [
        '快速点明 4 个时间模块，提醒中间 80 分钟左右可安排 5–10 分钟课间休息。',
        '预告本场包含 4 个现场互动工具：产品罗盘、岗位切换器、ROI 测算器、选型清单生成器，鼓励大家拿自家公司数字参与。'
      ],
      transition: '“全局图看清了，现在正式进入模块一：先解开一个普遍困惑，为什么很多人装了几个 AI 工具，日常工作还是忙得团团转。”',
      question: '看这四个模块，今天大家最想先弄明白哪一块？选型、算账还是安全？',
      rescue: '若现场有听众问“今天教不教电脑实操按钮？”答：“本场用真实界面带大家看懂核心能力与边界，真正动手全流程演练安排在后续 Level 02 半天实操课。”'
    }
  },

  /* ==================== 模块一（40 min · 5 页） ==================== */
  {
    id: 'l1-m1-1',
    course: 'm1',
    isCover: true,
    moduleTag: '模块一 · 认知升级',
    timeTag: '00 - 03 min',
    title: '模块一：AI 发展趋势与管理者再认知',
    subtitle: '40 分钟看清从聊天工具到智能体工作台的代际跨越',
    html: `
      <div class="cover-hero mod-1">
        <div>
          <div class="cover-eyebrow">模块一 · 40 分钟 · 认知对齐与管理重塑</div>
          <h1 class="cover-h1">AI 发展趋势与<span class="accent">管理者再认知</span></h1>
          <p class="cover-lead">
            新闻每天都在刷大模型参数，企业真正该关心的是：<strong>这波 AI 到底帮公司省了哪块工时，管理者应该怎么给人和工具排班</strong>。
          </p>
        </div>

        <div class="timeline-strip-4">
          <div class="tl-item">
            <div class="tl-time">03 - 13 min</div>
            <div class="tl-name">会算 → 会说 → 会干活</div>
            <div class="tl-desc">看清网页聊天 AI 与智能体工作台的本质差别。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">13 - 23 min</div>
            <div class="tl-name">AI 基础认知三张图</div>
            <div class="tl-desc">五层关系、概率猜词原理与能力边界一次理顺。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">23 - 32 min</div>
            <div class="tl-name">80/15/5 黄金分工</div>
            <div class="tl-desc">明确 AI 改变了什么、哪些判断与责任永远归人。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">32 - 40 min</div>
            <div class="tl-name">管理者 3 个认知误区</div>
            <div class="tl-desc">拆解高频踩坑观念，找到务实破局动作。</div>
          </div>
        </div>

        <div class="cover-foot-strip">
          <div>本模块目标：全员用同一套大白话理解智能体，不再把 AI 当成高级搜索框。</div>
          <button type="button" class="btn-nav primary" onclick="nextSlide()">进入第一讲 →</button>
        </div>
      </div>
    `,
    notes: {
      time: '00:00 - 00:03（3分钟）',
      quote: '“技术变化快，但管理常识不变。模块一用 40 分钟剥掉晦涩包装，讲清智能体能干什么、不能干什么。”',
      points: [
        '预告模块一四节内容，强调全程使用企业日常办公案例，零数学公式。',
        '提醒管理层重点关注后两节：80/15/5 黄金分工与三大认知误区。'
      ],
      transition: '“先看第一页：软件从过去几十年的‘会算’，到前两年的‘会说’，今年迈进了什么新阶段？”',
      question: '大家手机和电脑里，现在一共装了几个 AI 软件？最常用的又是哪一个？',
      rescue: '如果现场举手不多，顺势接话：“少用反而少走弯路，今天直接跳过碎片试错，从新一代工作台看起。”'
    }
  },
  {
    id: 'l1-m1-2',
    course: 'm1',
    moduleTag: '模块一 · 代际跨越',
    timeTag: '03 - 13 min',
    title: '从「会算」「会说」到「会干活」',
    subtitle: '聊天 AI 只出文字建议，智能体工作台直接交付文件',
    html: `
      <div class="grid-3" style="margin-bottom:15px;">
        <div class="card">
          <span class="badge badge-soft" style="margin-bottom:8px;">第一代 · 会算</span>
          <div class="card-title">传统办公与业务软件</div>
          <p class="card-desc">Excel 公式、ERP、财务系统按固定规则计算。人得一步步点菜单、背函数、手动搬数据，规则没写就卡壳。</p>
        </div>
        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:8px;">第二代 · 会说</span>
          <div class="card-title">网页 / 手机聊天 AI</div>
          <p class="card-desc">能写段子、改措辞、回答常识。局限在于只能对话框里出文字，碰不到电脑里的文件夹，排版、汇总还得人来回复制粘贴。</p>
        </div>
        <div class="card-teal">
          <span class="badge badge-teal" style="margin-bottom:8px;">第三代 · 会干活</span>
          <div class="card-title">智能体工作台（如 WorkBuddy）</div>
          <p class="card-desc">住进办公电脑，授权后可读取多个文档表格、联网查证、拆步骤执行，直接交出可下载的 Word、Excel 与 PPT 成品。</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:14px;">
        <div class="card-title" style="font-size:15px;margin-bottom:10px;">同一件事，两种用法的时间账（以整理 30 份客户反馈并出汇报为例）</div>
        <table>
          <thead>
            <tr>
              <th style="width:18%;">对比维度</th>
              <th style="width:41%;">普通网页聊天 AI（动嘴顾问）</th>
              <th style="width:41%;color:var(--brand-teal-deep);">智能体工作台（动手同事）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>给资料方式</strong></td>
              <td>逐份打开文件，分段复制粘贴进聊天框</td>
              <td>整个文件夹或文档直接拖入，一次读取对照</td>
            </tr>
            <tr>
              <td><strong>执行方式</strong></td>
              <td>人问一句答一段，遇到多步任务容易忘前文</td>
              <td>先列处理步骤，自动分类、算统计、补校验</td>
            </tr>
            <tr>
              <td><strong>最终交付物</strong></td>
              <td>一段纯文本，人再花 40 分钟建表、贴 PPT</td>
              <td>直接输出可编辑 Excel 统计表 + 汇报提纲文档</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="takeaway-bar">
        <div>一句话记住代差：<span>网页聊天 AI 像只动嘴的电话顾问，智能体工作台像坐你电脑里的实干助理。</span></div>
      </div>
    `,
    notes: {
      time: '00:03 - 00:13（10分钟）',
      quote: '“网页 AI 像只动嘴的电话顾问，干完还得自己排版做表；智能体工作台像坐进电脑里的助理，读完材料直接把成品文件放你桌上。”',
      points: [
        '用“会算 → 会说 → 会干活”三步讲清技术代差，重点强调企业办公 80% 耗时耗在文件整理、跨表核对和成稿排版，而聊天气泡解决不了“最后一公里”。',
        '拿表格里的 30 份客户反馈举实例，让听众联想到自己平时复制粘贴、折腾格式的痛苦。'
      ],
      transition: '“既然聊到智能体，新闻里每天都在提 AI、机器学习、大模型和 Agent，这几个词到底谁包含谁？下一页用三张图 10 分钟一次讲透。”',
      question: '过去半年大家用网页 AI 时，是不是经常出现“回答看着挺像样，但改回公司 Word 和 Excel 还得忙半天”的情况？',
      rescue: '若听众问“手机端豆包、元宝还要不要用？”答：“手机 App 适合通勤查资料、问灵感；坐到办公桌前处理成堆本地合同、报表、方案，就需要桌面工作台。”'
    }
  },
  {
    id: 'l1-m1-3',
    course: 'm1',
    moduleTag: '模块一 · 原理与边界',
    timeTag: '13 - 23 min',
    title: 'AI 基础认知三张图：层级与边界',
    subtitle: '理清技术包含关系，看懂概率猜词的能力与局限',
    html: `
      <div class="grid-3" style="margin-bottom:14px;">
        <div class="card">
          <span class="badge badge-navy" style="margin-bottom:8px;">图 1 · 五层包含关系</span>
          <div class="card-title" style="font-size:15px;">谁是发动机，谁是整车</div>
          <div class="layer-stack">
            <div class="layer-row"><span class="layer-tag">1. AI 人工智能</span><span>技术总称</span></div>
            <div class="layer-row"><span class="layer-tag">2. 机器学习</span><span>看样本找规律</span></div>
            <div class="layer-row"><span class="layer-tag">3. 深度学习</span><span>看图听声读文</span></div>
            <div class="layer-row"><span class="layer-tag">4. 大模型 LLM</span><span>语言发动机</span></div>
            <div class="layer-row highlight"><span class="layer-tag">5. 智能体 Agent</span><span>带工具的整车</span></div>
          </div>
        </div>

        <div class="card">
          <span class="badge badge-blue" style="margin-bottom:8px;">图 2 · 概率猜词原理</span>
          <div class="card-title" style="font-size:15px;">为什么会“一本正经胡说”</div>
          <div class="card-soft" style="padding:10px 12px;margin-bottom:9px;font-size:12.5px;">
            <strong>工作过程：</strong>输入提示 → 拆成词块 → 算下一词最高概率 → 逐字接龙成篇。
          </div>
          <ul class="clean-list">
            <li><span class="check-dot">1</span><strong>给了原文：</strong>按材料归纳提炼，准确率高。</li>
            <li><span class="cross-dot">✕</span><strong>没给依据：</strong>模型为了把话接顺，可能顺口编出看似合理的数字或条款（即幻觉）。</li>
          </ul>
        </div>

        <div class="card">
          <span class="badge badge-teal" style="margin-bottom:8px;">图 3 · 能力与边界对照</span>
          <div class="card-title" style="font-size:15px;">哪些放心交，哪些必须核</div>
          <ul class="clean-list">
            <li><span class="check-dot">✓</span><strong>擅长：</strong>读长文档、提取表格、改写语气、起草方案框架、批量归类整理。</li>
            <li><span class="check-dot">✓</span><strong>擅长：</strong>按明确清单核对两版合同或报表差异。</li>
            <li><span class="cross-dot">✕</span><strong>边界：</strong>不知道公司未上传的最新底价、无法替人签字担责、严禁无人工核对直接付款群发。</li>
          </ul>
        </div>
      </div>

      <div class="card-gold" style="padding:12px 18px;font-size:13.5px;color:#78350F;font-weight:700;">
        防编造铁律：让 AI 做专业分析时，务必附带原始文件或资料库，并加上一句“只依据所给材料作答，查不到直接标注【待确认】”。
      </div>
    `,
    notes: {
      time: '00:13 - 00:23（10分钟）',
      quote: '“大模型是发动机，智能体是装了方向盘和工具箱的整车。AI 本质是算概率接龙，给原文它就准，空口问内部数它就可能替你猜。”',
      points: [
        '图 1 讲清五层包含关系：帮听众把新闻里混用的五个词一次对号入座，日常办公买的是第 5 层“整车”。',
        '图 2 用“逐字猜词接龙”解释 AI 幻觉：听众理解了原理，就会天然接受“必须喂原文 + 必须人工核数”，减少盲信或一棍子打死。',
        '图 3 划清擅长与边界，顺手给出底部那句“查不到标【待确认】”的实用口诀。'
      ],
      transition: '“看懂了 AI 的长板和短板，下一步最关键的是排班：一家公司里，到底哪些事归 AI，哪些事归人？”',
      question: '大家用 AI 写稿时，有没有遇到过它编出不存在的政策编号或者假案例？现在知道背后的原因了吧？',
      rescue: '若有技术背景学员追问 RAG、微调或上下文窗口，简明回应：“给资料库就是检索增强，把公司文件放进参考范围让它照着答，比自己训练模型省钱得多。”'
    }
  },
  {
    id: 'l1-m1-4',
    course: 'm1',
    moduleTag: '模块一 · 人机协同',
    timeTag: '23 - 32 min',
    title: 'AI 改变了什么：80/15/5 黄金分工',
    subtitle: '工具替人扛起初稿搬砖，把关与责任始终归人',
    html: `
      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div class="card-title" style="margin-bottom:0;">职场任务人机协同 80 / 15 / 5 黄金分工比例</div>
          <span class="badge badge-teal">AI 扛效率 · 人守质量与底线</span>
        </div>
        <div class="ratio-bar" aria-hidden="true">
          <div class="ratio-seg-80"></div>
          <div class="ratio-seg-15"></div>
          <div class="ratio-seg-5"></div>
        </div>
        <div class="grid-3">
          <div class="card-teal" style="padding:13px 15px;">
            <div style="font-size:22px;font-weight:900;color:var(--brand-teal-deep);font-variant-numeric:tabular-nums;">80% 交给 AI</div>
            <div style="font-size:13.5px;font-weight:800;margin:4px 0;">信息搬运与初稿搭建</div>
            <div class="card-desc" style="font-size:12.5px;">录音转纪要、多表合并、初稿起草、翻译校对、案例检索、格式统一。</div>
          </div>
          <div class="card-blue" style="padding:13px 15px;">
            <div style="font-size:22px;font-weight:900;color:#1648A0;font-variant-numeric:tabular-nums;">15% 人机共创</div>
            <div style="font-size:13.5px;font-weight:800;margin:4px 0;">业务核验与口径微调</div>
            <div class="card-desc" style="font-size:12.5px;">核对金额日期人名、补足客户隐性诉求、调整对外措辞与策略侧重。</div>
          </div>
          <div class="card-gold" style="padding:13px 15px;">
            <div style="font-size:22px;font-weight:900;color:#8A5004;font-variant-numeric:tabular-nums;">5% 永远归人</div>
            <div style="font-size:13.5px;font-weight:800;margin:4px 0;">最终拍板与责任担当</div>
            <div class="card-desc" style="font-size:12.5px;">底价审批、合同签字、人事任免、危机公关、建立客户信任关系。</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card-soft">
          <div class="card-title" style="font-size:15px;">AI 真正改变了什么</div>
          <ul class="clean-list">
            <li><span class="check-dot">✓</span><strong>初稿速度：</strong>从空白页苦想 2 小时，缩短到 5 分钟拿到结构完整初稿。</li>
            <li><span class="check-dot">✓</span><strong>经验下沉：</strong>把老员工的检查清单与模板装进资料库，新人更快达标。</li>
          </ul>
        </div>
        <div class="card-navy">
          <div class="card-title" style="font-size:15px;">AI 从未改变什么</div>
          <ul class="clean-list">
            <li><span class="check-dot">1</span><strong>商业常识与判断：</strong>客户真正要什么、利润怎么算，仍取决于人的业务洞察。</li>
            <li><span class="check-dot">2</span><strong>责任归属：</strong>对外发出的每份报价、合同与通知，第一责任人永远是签发者。</li>
          </ul>
        </div>
      </div>
    `,
    notes: {
      time: '00:23 - 00:32（9分钟）',
      quote: '“好的协作比例是 80% 苦活交给 AI 起草整理，15% 由懂业务的人核对打磨，最后 5% 的拍板、信任与责任永远留在人手里。”',
      points: [
        '打消基层员工“AI 会不会抢饭碗”的焦虑，同时点醒管理者：别指望买个软件就全自动无人值守。',
        '用“AI 改变起草速度，没改变商业责任”帮管理层建立稳定的预期管理。'
      ],
      transition: '“分工明确了，但很多企业启动 AI 项目还是会走偏。模块一最后一页，直接盘点管理者最容易掉进去的三个认知误区。”',
      question: '回想一下本周最耗时的一份材料，里面大概有百分之多少其实属于可以交给 AI 先搭架子的 80%？',
      rescue: '若老板问“员工省出时间后去摸鱼怎么办？”答：“AI 省下的是低价值抄表排版时间，管理层把省下的时间导向多拜访客户、多复盘复购，考核看业绩结果而非加班时长。”'
    }
  },
  {
    id: 'l1-m1-5',
    course: 'm1',
    moduleTag: '模块一 · 误区复盘',
    timeTag: '32 - 40 min',
    title: '管理者的 3 个认知误区与破局思路',
    subtitle: '避开问答机、追参数、缺复核，先把一件事跑通',
    html: `
      <div class="grid-3" style="margin-bottom:15px;">
        <div class="card-red">
          <span class="badge badge-red" style="margin-bottom:8px;">误区 01</span>
          <div class="card-title">把 AI 当高配问答机</div>
          <p class="card-desc" style="margin-bottom:10px;">只问“帮我写个营销方案”，不给背景、不挂资料、不提格式，看到泛泛回复就下结论说“AI 不实用”。</p>
          <div class="card-teal" style="padding:10px 12px;font-size:12.5px;">
            <strong>破局思路：</strong>按真实工位派活，明确角色、挂入历史样本、规定交付表格或文档格式。
          </div>
        </div>

        <div class="card-red">
          <span class="badge badge-red" style="margin-bottom:8px;">误区 02</span>
          <div class="card-title">盲目追逐最新大模型</div>
          <p class="card-desc" style="margin-bottom:10px;">隔两周就换模型、比排行榜分数，却从不整理公司自己的产品手册、报价表和标准模板。</p>
          <div class="card-teal" style="padding:10px 12px;font-size:12.5px;">
            <strong>破局思路：</strong>模型能力已够用，决定上限的是工作台能否接文件、建资料库、连办公生态。
          </div>
        </div>

        <div class="card-red">
          <span class="badge badge-red" style="margin-bottom:8px;">误区 03</span>
          <div class="card-title">放手不管、忽略人工审核</div>
          <p class="card-desc" style="margin-bottom:10px;">把 AI 生成的报价、法务条款或数据图表直接发给客户，一旦出错反而引发团队抵触、叫停项目。</p>
          <div class="card-teal" style="padding:10px 12px;font-size:12.5px;">
            <strong>破局思路：</strong>立下“草稿归 AI、终审归人”规范，对外材料必经数字、出处、人名三项复核。
          </div>
        </div>
      </div>

      <div class="takeaway-bar">
        <div>模块一小结：<span>好结果 = 选对智能体工作台 × 给足真实业务资料 × 做好 15% 人工把关。</span></div>
        <button type="button" class="btn-nav primary" onclick="jumpToCourse('m2')">进入模块二：平台选型 →</button>
      </div>
    `,
    notes: {
      time: '00:32 - 00:40（8分钟）',
      quote: '“买 AI 工具跟招新人一样：你不给资料、只看毕业院校排名、干完还不验收，换谁来都做不出好结果。”',
      points: [
        '逐一拆解三大误区：很多企业试水失败，根因往往是把工作台当成了搜索引擎，或者盲目折腾底层模型参数。',
        '用底部公式收束模块一，自然引出模块二的平台选型主题。'
      ],
      transition: '“认知对齐之后，马上进入大家最关心的模块二：市面上工具这么多，企业到底怎么选平台？先从腾讯五大 AI 产品选型罗盘看起。”',
      question: '这三个误区里，各位在过去一年自己或者身边同行踩过哪一个？',
      rescue: '若现场有管理层纠结“要不要等明年模型更强再上？”答：“工作流程梳理、资料沉淀和团队习惯养成至少需要一个季度，现在从低门槛日常文档跑起，模型越升级越顺手。”'
    }
  },

  /* ==================== 模块二（40 min · 5 页） ==================== */
  {
    id: 'l1-m2-1',
    course: 'm2',
    isCover: true,
    moduleTag: '模块二 · 平台选型',
    timeTag: '40 - 43 min',
    title: '模块二：企业 AI 应用全景与平台选型',
    subtitle: '40 分钟学会看矩阵、按四维打分、实景检验 WorkBuddy',
    html: `
      <div class="cover-hero mod-2">
        <div>
          <div class="cover-eyebrow">模块二 · 40 分钟 · 产品矩阵、评估框架与实景导览</div>
          <h1 class="cover-h1">企业 AI 应用全景与<span class="accent-blue">平台选型</span></h1>
          <p class="cover-lead">
            选错工具，提示词写得再好也事倍功半。本模块带管理层<strong>看清腾讯五大 AI 产品分工、建立四维选型标准</strong>，并用真实界面检验 <strong>WorkBuddy v5.13.1</strong> 的办公与连接能力。
          </p>
        </div>

        <div class="timeline-strip-4">
          <div class="tl-item">
            <div class="tl-time">43 - 53 min</div>
            <div class="tl-name">互动兵器 ① · 选型罗盘</div>
            <div class="tl-desc">切换对比腾讯五大 AI 产品定位、适用人群与边界。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">53 - 61 min</div>
            <div class="tl-name">四维度平台评估表</div>
            <div class="tl-desc">从上手门槛、生态对接、安全权限与成本四维评估。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">61 - 71 min</div>
            <div class="tl-name">实景 ① · 主界面速览</div>
            <div class="tl-desc">交互红点拆解 WorkBuddy 主屏，看懂一句话出文档。</div>
          </div>
          <div class="tl-item">
            <div class="tl-time">71 - 80 min</div>
            <div class="tl-name">实景 ② · 插件与连接</div>
            <div class="tl-desc">看清如何连接腾讯办公生态、行业插件与企业系统。</div>
          </div>
        </div>

        <div class="cover-foot-strip">
          <div>本模块目标：用结构化标准做采购决策，避免拍脑袋买一堆互不打通的零散工具。</div>
          <button type="button" class="btn-nav primary" onclick="nextSlide()">打开产品选型罗盘 →</button>
        </div>
      </div>
    `,
    notes: {
      time: '00:40 - 00:43（3分钟）',
      quote: '“工具选不对，培训再多也难推开。模块二先看全局选型罗盘，再用真实软件界面眼见为实。”',
      points: [
        '预告本模块既有方法论（五产品罗盘 + 四维评估表），又有两页 WorkBuddy v5.13.1 真实界面交互导览。',
        '提前声明严谨口径：课堂只讲官方公开定位，涉及企业版商务档位与定价统一以当期官方公示为准。'
      ],
      transition: '“先看互动兵器 ①：腾讯五大 AI 产品到底怎么分工，不同部门各该选哪款？”',
      question: '大家平时选型办公软件，最先看重哪一点？员工好不好上手、能不能接微信文档，还是价格？',
      rescue: '如现场有 IT 负责人关注私有化或对接，说明：“后面四维评估表与插件实景会专门拆解部署与连接器口径。”'
    }
  },
  {
    id: 'l1-m2-2',
    course: 'm2',
    moduleTag: '互动兵器 ① · 产品罗盘',
    timeTag: '43 - 53 min',
    title: '腾讯五大 AI 产品选型罗盘',
    subtitle: '点击切换五大产品，对照适用人群与选型边界',
    html: `
      <div class="pill-tabs" id="compassTabs" role="tablist" aria-label="腾讯五大 AI 产品">
        <button type="button" class="pill-tab active" data-product="workbuddy" onclick="selectCompassTab('workbuddy', this)">
          <span>WorkBuddy</span><span class="pill-tab-sub">全员办公</span>
        </button>
        <button type="button" class="pill-tab" data-product="codebuddy" onclick="selectCompassTab('codebuddy', this)">
          <span>CodeBuddy</span><span class="pill-tab-sub">研发编程</span>
        </button>
        <button type="button" class="pill-tab" data-product="adp" onclick="selectCompassTab('adp', this)">
          <span>ADP</span><span class="pill-tab-sub">企业开发</span>
        </button>
        <button type="button" class="pill-tab" data-product="miora" onclick="selectCompassTab('miora', this)">
          <span>Miora</span><span class="pill-tab-sub">创意内容</span>
        </button>
        <button type="button" class="pill-tab" data-product="ardot" onclick="selectCompassTab('ardot', this)">
          <span>Ardot</span><span class="pill-tab-sub">设计协作</span>
        </button>
      </div>

      <div id="compassContent" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:12px;"></div>

      <div class="takeaway-bar" style="margin-top:12px;">
        <div>选型口诀：<span>办公用 WorkBuddy，写码用 CodeBuddy，建业务应用用 ADP，出创意用 Miora，改设计稿用 Ardot。</span></div>
        <span class="badge badge-navy">报价与档位以当期官方公示为准</span>
      </div>
    `,
    notes: {
      time: '00:43 - 00:53（10分钟）',
      quote: '“办公找 WorkBuddy，写码排错找 CodeBuddy，搭业务应用找 ADP，想创意找 Miora，做设计协作找 Ardot。先对岗选产品，再谈怎么用。”',
      points: [
        '逐个点击 5 个标签页展示：重点花时间在 WorkBuddy（面向 90% 通用办公人群），另外 4 款各讲 1 分钟划清专业边界。',
        '严守口径：对 Miora、Ardot 与企业版价格只讲公开定位分工，绝不编造未公开参数或报价，明确提示以当期官方公示为准。',
        '呼应后文：WorkBuddy 插件市场里已能直接看到「腾讯设计 Ardot」，说明五产品按岗位分工又能联动。'
      ],
      transition: '“看清了五款产品各自负责什么，如果管理层要在不同厂商之间做横向评估，该拿哪几把尺子来量？看下一页四维度评估表。”',
      question: '对照自家公司的部门构成，除了全员通用的 WorkBuddy，你们最可能搭配另外哪一款？',
      rescue: '若听众问“小公司预算有限，五款都要买吗？”答：“完全不用。先聚焦全员办公主干 WorkBuddy，跑出实际省时回报后，再按研发、设计或 IT 专项需求按需增配。”'
    }
  },
  {
    id: 'l1-m2-3',
    course: 'm2',
    moduleTag: '模块二 · 选型尺子',
    timeTag: '53 - 61 min',
    title: '企业级平台选型 4 维度评估表',
    subtitle: '看门槛、生态、权限与成本，买得明白用得长久',
    html: `
      <div class="card" style="margin-bottom:14px;">
        <table>
          <thead>
            <tr>
              <th style="width:18%;">评估维度</th>
              <th style="width:28%;">管理层必问核查题</th>
              <th style="width:26%;">常见踩坑信号（✕）</th>
              <th style="width:28%;color:var(--brand-teal-deep);">达标工作台特征（✓）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. 上手门槛</strong><br><span style="font-size:11.5px;color:var(--ink-muted);">决定全员活跃度</span></td>
              <td>行政、财务、销售零代码基础，半小时能不能自己跑出第一份文件？</td>
              <td>需要写脚本、配复杂参数，全公司只有两三个技术爱好者在用</td>
              <td>中文自然语言派活，拖文件即可做 Word / Excel / PPT，配场景模板</td>
            </tr>
            <tr>
              <td><strong>2. 办公生态对接</strong><br><span style="font-size:11.5px;color:var(--ink-muted);">决定能否进日常</span></td>
              <td>能不能接上现有的微信、腾讯文档、腾讯会议、邮箱和本地文件夹？</td>
              <td>工具孤立在浏览器里，每天反复下载、复制、上传、再导出</td>
              <td>直接处理本地文件，原生对接常见办公套件、行业插件与自定义连接器</td>
            </tr>
            <tr>
              <td><strong>3. 模型与权限可控</strong><br><span style="font-size:11.5px;color:var(--ink-muted);">决定老板敢不敢批</span></td>
              <td>高风险删改能不能拦住？企业版能否管人员权限、数据范围与审计？</td>
              <td>权限全放开，员工随便把工资单和合同传向未知来源，出事难追责</td>
              <td>默认安全沙箱弹窗确认，支持按任务切模型，企业版具备权限与审计治理</td>
            </tr>
            <tr>
              <td><strong>4. 成本与部署</strong><br><span style="font-size:11.5px;color:var(--ink-muted);">决定试点风险</span></td>
              <td>能否先小团队轻量化验证，跑通后再按需扩规模或升级企业版？</td>
              <td>未验证业务价值先投几十万做重开发，周期长、改动慢</td>
              <td>个人/小团队可快速试点，中大型组织按治理需求评估企业版（以当期官方公示为准）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="grid-3">
        <div class="card-teal" style="padding:12px 15px;">
          <div style="font-size:13px;font-weight:800;color:var(--brand-teal-deep);">小微企业（20 人内）</div>
          <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px;">优先看维度 1 和 4：上手快、少折腾，老板带核心骨干先跑出真实产出。</div>
        </div>
        <div class="card-blue" style="padding:12px 15px;">
          <div style="font-size:13px;font-weight:800;color:#1648A0;">成长型企业（20–200 人）</div>
          <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px;">重点看维度 2 和 3：接好办公生态，建部门共享资料库，立数据分级底线。</div>
        </div>
        <div class="card-navy" style="padding:12px 15px;">
          <div style="font-size:13px;font-weight:800;color:var(--brand-deep);">中大型机构（200 人以上）</div>
          <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px;">四维缺一不可：关注组织权限管理、插件审核下发、合规留痕与企业版服务。</div>
        </div>
      </div>
    `,
    notes: {
      time: '00:53 - 01:01（8分钟）',
      quote: '“企业买 AI 平台，看四把尺子就够了：普通人能不能上手、能不能接现有办公软件、高风险能不能管住、能不能先小步试再扩面。”',
      points: [
        '逐行带过四个维度，建议听众拍下这张表，日后无论评估哪家厂商，都拿这 4 个问题去追问销售。',
        '强调底部按企业规模分层看重点，避免 15 人小公司一上来照搬大集团的复杂采购流程。'
      ],
      transition: '“标准立好了，光听理论不够直观。接下来直接打开 WorkBuddy v5.13.1 真实界面，看看这四把尺子落在屏幕上是什么样。”',
      question: '四个维度里，如果是您代表公司签采购审批单，您会给哪一维打最高权重？',
      rescue: '若听众问“我们公司平时用钉钉或飞书多，怎么看生态对接？”答：“WorkBuddy 桌面端天然能处理本机所有 Word/Excel/PDF 与邮箱文件，同时支持插件与自定义连接器，先跑通本地高频文件再评估系统对接。”'
    }
  },
  {
    id: 'l1-m2-4',
    course: 'm2',
    moduleTag: '实景导览 ① · 主界面',
    timeTag: '61 - 71 min',
    title: '实景导览 ①：WorkBuddy 主界面速览',
    subtitle: '点击红点认清六大区域，看懂一句话出文档表格',
    html: `<div id="shot_l1_newtask"></div>`,
    shotConfig: {
      containerId: 'shot_l1_newtask',
      image: 'assets/wb_newtask.png',
      pins: [
        {
          n: 1, x: 10.5, y: 18, label: '左侧 5 大工作台入口',
          kid: '新建任务、助理、定时任务、资料库、发现，全部办公能力收在五个清晰入口里。',
          use: '管理层一眼看懂全局架构：日常派活、定时自动跑、沉淀公司资料、连接外部工具各归其位。',
          how: '新员工 3 分钟认全界面，80% 高频事务直接从「新建任务」开始。'
        },
        {
          n: 2, x: 55, y: 31, label: '6 大高频场景胶囊',
          kid: '创作文档、分析数据、代码开发、设计创意、生图生视频、金融服务六大一键入口。',
          use: '行政写通知、财务算报表、市场做海报、老板看行业数据，点场景胶囊直接开干。',
          how: '选对应胶囊即可载入场景能力，一句话输出 Word、Excel 或 PPT 初稿。'
        },
        {
          n: 3, x: 34, y: 47, label: '一句话派活与文件直拖',
          kid: '大输入框支持桌面直接拖入 Word/Excel/PDF，<code class="kbd-chip">@</code> 引用资料库，<code class="kbd-chip">/</code> 调技能，<code class="kbd-chip">+</code> 截图或选模式。',
          use: '告别一段段复制粘贴，把整份合同、会议录音或财务明细直接交进去整理。',
          how: '拖入文件后用大白话写清目标与格式要求，点击右侧发送按钮即可生成成品。'
        },
        {
          n: 4, x: 84, y: 47, label: '模型按需切换 + 语音派活',
          kid: '支持按任务难易切换底层大模型，旁边麦克风按钮支持直接口述布置任务。',
          use: '管理层打字慢可直接语音说需求；简单润色用快模型，复杂对比切强推理模型。',
          how: '点模型名称按需切换，或点麦克风口述需求，降低全员使用门槛。'
        },
        {
          n: 5, x: 41, y: 53, label: '项目分组 & 默认权限护栏',
          kid: '「选择分组」按客户或项目隔离文件；「默认权限」在安全沙箱内运行，敏感改动先弹窗确认。',
          use: '多项目并行不串资料，财务与法务把文件放进来也有清楚的安全边界。',
          how: '日常保持「默认权限」，重要专项通过「选择分组」归档管理。'
        },
        {
          n: 6, x: 96.5, y: 7, label: '右侧产物区 & 左下角设置',
          kid: '右上角 <code class="kbd-chip">[|]</code> 展开右侧产物预览区；左下角头像进设置可改存储目录与长期偏好。',
          use: '生成好的 Word、Excel、PPT 直接在右侧预览并保存，像同事做好文件递到眼前。',
          how: '点击右上角图标查看产物列表，建议首次使用将存储目录设在空间充足的磁盘。'
        }
      ]
    },
    notes: {
      time: '01:01 - 01:11（10分钟）',
      quote: '“把 WorkBuddy 主界面想成一张数字化办公桌：左边放工具抽屉，中间一句话派活，右边直接收成品文件。”',
      points: [
        '逐一点开红点 ① 到 ⑥，也可以点右下角“放大看大图”给后排听众看清界面细节。',
        '对管理层重点突出三处：② 场景胶囊（不用背提示词也能开干）、④ 语音派活与切模型（老板和一线都顺手）、⑤ 默认权限护栏（高风险先请示）。'
      ],
      transition: '“看完了主界面怎么‘一句话出文件’，大家一定会问：它能不能连上我们每天用的腾讯文档、会议、邮箱和其他行业软件？下一页看插件实景。”',
      question: '看完这张主界面，大家觉得公司里最不擅长折腾电脑的行政或老业务员，能不能看懂这六个区域？',
      rescue: '若现场有人问“一定要 Windows 吗，Mac 行不行？”答：“支持主流桌面系统，具体系统版本要求和下载入口以官网当期说明为准。”'
    }
  },
  {
    id: 'l1-m2-5',
    course: 'm2',
    moduleTag: '实景导览 ② · 插件与连接',
    timeTag: '71 - 80 min',
    title: '实景导览 ②：插件与工具连接能力',
    subtitle: '连接腾讯办公生态、行业工具与企业自有系统',
    html: `
      <div style="display:flex;flex-direction:column;gap:10px;flex:1;min-height:0;">
        <div id="shot_l1_plugins" class="shot-compact" style="flex:1;display:flex;flex-direction:column;"></div>
        <div class="grid-3" style="gap:10px;">
          <div class="card-teal" style="padding:10px 14px;font-size:12.5px;">
            <strong style="color:var(--brand-teal-deep);">腾讯办公生态直连</strong><br>
            支持接入腾讯文档、腾讯会议、ima 知识库与常用邮箱，减少跨软件倒腾。
          </div>
          <div class="card-blue" style="padding:10px 14px;font-size:12.5px;">
            <strong style="color:#1648A0;">垂直行业插件即装即用</strong><br>
            覆盖法律检索、电商 ERP、专利查新、财经行情、公众号与设计工具。
          </div>
          <div class="card-navy" style="padding:10px 14px;font-size:12.5px;">
            <strong style="color:var(--brand-deep);">自定义连接器与审核</strong><br>
            支持通过标准协议对接企业内部系统；企业版支持后台统一审核与下发。
          </div>
        </div>
      </div>
    `,
    shotConfig: {
      containerId: 'shot_l1_plugins',
      image: 'assets/wb_plugins.png',
      pins: [
        {
          n: 1, x: 78, y: 7, label: '搜索栏 + 技能 / 专家 / 我的',
          kid: '顶部可按关键词搜索插件，右上角切换技能、专家角色与「我的」已装清单。',
          use: '不同岗位按需挑工具，不用的随时关闭，界面干净不干扰。',
          how: '输入行业词如“法律”“电商”“设计”，点卡片 <code class="kbd-chip">+</code> 号即可添加。'
        },
        {
          n: 2, x: 47, y: 26, label: 'ima 知识库 & 通达信行情',
          kid: '连接个人与团队沉淀的 ima 知识库，或通过通达信 MCP 查股市与行业数据。',
          use: '员工直接调用沉淀好的资料库，管理者见大客户前快速查上市公司背景。',
          how: '安装后在任务中开启插件开关，自然语言提问即可调取信息。'
        },
        {
          n: 3, x: 47, y: 40, label: '领星 ERP & 北大法宝',
          kid: '电商团队用口语查领星 ERP 库存销量；法务与老板用北大法宝查权威法条判例。',
          use: '业务员不用学复杂后台报表，签大合同前先查法条降风险。',
          how: '按页面提示完成授权绑定即可启用，随时可在授权管理中撤销。'
        },
        {
          n: 4, x: 47, y: 54, label: '智慧芽专利 & LibTV',
          kid: '研发立项前用智慧芽检索专利防侵权；市场用 LibTV 制作图片与音视频素材。',
          use: '把过去分散在多个网站的外部查询与制图动作收到同一张桌面。',
          how: '点开插件卡片即可查看官方示范指令，照着改词就能跑通。'
        },
        {
          n: 5, x: 47, y: 74, label: '公众号助手 & 抖音提取',
          kid: '批量提取公开视频口播结构，或辅助写稿、排版、配图检查。',
          use: '市场部做竞品拆解与日常推文初稿，减少重复搬运时间。',
          how: '安装后按岗位场景启用，初稿完成后由运营人员终审发布。'
        },
        {
          n: 6, x: 47, y: 89, label: 'WPS 笔记 & 腾讯设计 Ardot',
          kid: '读取个人笔记，并直接联动腾讯创意设计协作工具 Ardot。',
          use: '把零散灵感变成完整方案，并与视觉设计团队顺畅衔接。',
          how: '点 <code class="kbd-chip">+</code> 接入，也支持在「发现」中接入腾讯文档、会议、邮箱与自定义连接器。'
        }
      ]
    },
    notes: {
      time: '01:11 - 01:20（9分钟）',
      quote: '“好工作台像插线板：自己能干文档表格的活，还能把腾讯文档、腾讯会议、ima、邮箱和行业工具插上来一起干。”',
      points: [
        '根据在场企业所属行业重点点开 2–3 个相关插件（如贸易电商讲领星 ERP、老板与法务讲北大法宝、市场讲公众号与 Ardot）。',
        '特别呼应底部三张卡片，回应管理层最关心的“现有办公系统能不能连”和“员工乱装插件安不安全”。'
      ],
      transition: '“到此，模块二全部讲完。建议中场休息 5 分钟；回来进入模块三，我们按岗位看具体能省哪块时间，并现场拿贵司数字算一笔投入产出账。”',
      question: '刚看到的这些办公与行业插件里，哪个最贴近大家部门每周最头疼的工作？',
      rescue: 'IT 负责人问“公司自研的老业务系统能连吗？”答：“支持按标准 MCP 连接器方式对接，若暂无接口也可用桌面规范化模板分步处理，具体对接方案可在后续企业版调研阶段评估。”'
    }
  }
];
