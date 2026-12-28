/* Realistic everyday inbox noise + anonymous rejection letter for emotional contrast */
(function () {
  function tsDaysAgo(days, h, m) {
    const d = new Date(Date.now() - days * 86400000);
    d.setHours(h, m, 0, 0);
    return d.getTime();
  }

  function makeNoiseEmail(opts) {
    const d = new Date(opts.timestamp);
    return {
      id: opts.id,
      isHero: false,
      folder: opts.folder || "inbox",
      sender: opts.sender,
      senderShort: opts.short || opts.sender.slice(0, 1),
      senderColor: opts.color || "#64748b",
      email: opts.email,
      to: opts.to || "zhiyuan.lin@foxmail.com",
      cc: "",
      subject: opts.subject,
      snippet: opts.snippet,
      timestamp: opts.timestamp,
      timeDisplay: window.OfferTemplates.formatTimeShort(d),
      fullDate: window.OfferTemplates.formatDateCn(d) + ` ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`,
      unread: !!opts.unread,
      starred: !!opts.starred,
      verified: !!opts.verified,
      label: opts.label || "",
      labelColor: opts.labelColor || "#64748b",
      bodyHtml: `<div class="noise-body">${opts.body}<div class="noise-footer">${opts.footer || "此邮件由系统自动发送，请勿直接回复。"}</div></div>`,
      attachments: opts.attachments || [],
      thread: [],
    };
  }

  function buildInboxNoise(userEmail, includeRejection) {
    const list = [
      makeNoiseEmail({
        id: "n-github",
        sender: "GitHub",
        short: "G",
        color: "#24292f",
        email: "noreply@github.com",
        to: userEmail,
        subject: "[GitHub] A new SSH key was added to your account",
        snippet: "The following SSH key was added to your account: MacBook-Pro-M3 (SHA256:9xK2...)",
        timestamp: tsDaysAgo(0, 19, 42),
        verified: true,
        body: `<p>Hi,</p><p>The following SSH key was added to your account:</p><p style="font-family:monospace;background:#f6f8fa;padding:10px 12px;border-radius:4px;">MacBook-Pro-M3 — SHA256:9xK2mQpL7vR4dT8nF1sC3hW6yB0eJ5uA</p><p>If you did not perform this action, please review your security settings immediately.</p>`,
      }),
      makeNoiseEmail({
        id: "n-invoice",
        sender: "电子发票服务平台",
        short: "票",
        color: "#0284c7",
        email: "invoice@fapiao-service.example",
        to: userEmail,
        subject: "【电子普通发票】您有 1 张新的电子发票已开具（¥ 128.00）",
        snippet: "发票号码：26312000004819273，开票日期：2026-12-27，点击查看 PDF 附件。",
        timestamp: tsDaysAgo(1, 14, 15),
        body: `<p>尊敬的用户：</p><p>您申请的增值税电子普通发票已开具成功，金额为 <strong>¥ 128.00</strong>，价税合计已核验。请查收下方附件存档报销。</p>`,
        attachments: [{ name: "dzfp_26312000004819273.pdf", size: "94 KB", kind: "secondary" }],
      }),
      makeNoiseEmail({
        id: "n-cloud",
        sender: "云服务控制台通知",
        short: "云",
        color: "#2563eb",
        email: "billing@cloud-console.example",
        to: userEmail,
        subject: "12月轻量应用服务器用量账单提醒",
        snippet: "本期产生按量计费 ¥ 18.40，当前账户余额充足，无需手动充值。",
        timestamp: tsDaysAgo(2, 9, 3),
        verified: true,
        body: `<p>您好，您的账号本月（12月）云资源结算概览已生成：</p><p>轻量应用服务器（2C4G）包月续费正常，对象存储外网流出流量 4.2 GB，当前无欠费风险。</p>`,
      }),
      makeNoiseEmail({
        id: "n-didi",
        sender: "出行月度账单",
        short: "行",
        color: "#ea580c",
        email: "receipt@ride-service.example",
        to: userEmail,
        subject: "您 12 月的电子行程单与发票汇总已送达",
        snippet: "本月共完成 9 次行程，总里程 112.4 公里，点击可导出报销明细。",
        timestamp: tsDaysAgo(3, 18, 22),
        body: `<p>您好，12 月电子行程单已整理完毕，共计 9 笔订单（¥ 264.50）。如需开具汇总发票请前往 App 行程中心操作。</p>`,
      }),
      makeNoiseEmail({
        id: "n-newsletter",
        sender: "Frontend & AI Weekly",
        short: "W",
        color: "#4f46e5",
        email: "digest@weekly-read.example",
        to: userEmail,
        subject: "Issue #318: Designing calm interfaces & local-first apps",
        snippet: "This week: why restrained typography feels more trustworthy, Web Audio micro-feedback...",
        timestamp: tsDaysAgo(4, 8, 30),
        body: `<p>Good morning! Here are three reads from this week:</p><p>1. Designing calm, realistic user interfaces that respect attention.<br/>2. Why latency and pacing shape emotional reward in software.<br/>3. Local-first state patterns without heavy backend overhead.</p>`,
      }),
      makeNoiseEmail({
        id: "n-security",
        sender: "账号安全中心",
        short: "安",
        color: "#0b875b",
        email: "security@mail-guard.example",
        to: userEmail,
        subject: "新设备登录提醒（Windows · Chrome）",
        snippet: "您的邮箱账号于近期在一台新设备登录，如为本人操作请忽略。",
        timestamp: tsDaysAgo(5, 21, 11),
        verified: true,
        body: `<p>我们检测到您的邮箱于 21:11 在 Chrome 浏览器完成登录。</p><p>登录 IP 属地与常用城市一致。如非本人操作，建议立即修改密码并开启二次验证。</p>`,
      }),
      makeNoiseEmail({
        id: "n-member",
        sender: "流媒体会员中心",
        short: "V",
        color: "#7c3aed",
        email: "service@stream-vip.example",
        to: userEmail,
        subject: "连续包月会员续费成功通知",
        snippet: "已自动续费 1 个月（¥ 15.00），下次扣费日期为下月同日。",
        timestamp: tsDaysAgo(6, 12, 4),
        body: `<p>感谢您的支持！您的标准会员权益已顺延 31 天。如需管理自动续费，可在个人中心“订阅管理”中随时取消。</p>`,
      }),
      makeNoiseEmail({
        id: "n-recruit-confirm",
        sender: "某招聘平台通知",
        short: "聘",
        color: "#0ea5e9",
        email: "notice@job-board.example",
        to: userEmail,
        subject: "本周职位投递状态汇总（3 个流程已更新）",
        snippet: "有 2 家用人单位查看了您的在线简历，1 个职位进入终面阶段。",
        timestamp: tsDaysAgo(7, 17, 50),
        body: `<p>您好，以下是您近 7 天的求职动态：</p><p>· 简历已查看：2 次<br/>· 面试邀约已确认：1 场<br/>· 流程更新提醒：1 条</p>`,
      }),
      makeNoiseEmail({
        id: "n-credit",
        sender: "银行电子对账单",
        short: "银",
        color: "#b91c1c",
        email: "ebill@bank-card.example",
        to: userEmail,
        subject: "12月信用卡电子账单已出（本期应还 ¥ 2,416.80）",
        snippet: "最后还款日：2027-01-12，可设置自动全额还款免除逾期风险。",
        timestamp: tsDaysAgo(9, 10, 8),
        verified: true,
        body: `<p>尊敬的持卡人：</p><p>您名下尾号 6842 信用卡 12 月账单已生成，本期账单金额 ¥ 2,416.80，最低还款额 ¥ 241.68，最后还款日为 2027 年 1 月 12 日。</p>`,
      }),
      makeNoiseEmail({
        id: "n-draft",
        folder: "drafts",
        sender: "我（草稿）",
        short: "我",
        color: "#64748b",
        email: userEmail,
        to: "",
        subject: "面试自我介绍与反问问题清单（备忘）",
        snippet: "1. 团队未来半年最核心的业务目标是什么？ 2. 对新入职成员 90 天的期待…",
        timestamp: tsDaysAgo(4, 23, 20),
        body: `<p>1. 团队未来半年最核心的业务目标是什么？<br/>2. 当前项目最大的技术/增长瓶颈在哪里？<br/>3. 绩效考核周期与晋升路径大致如何安排？<br/>4. 保持冷静，语速放慢，结论先行。</p>`,
      }),
      makeNoiseEmail({
        id: "n-spam-1",
        folder: "spam",
        sender: "限量课程顾问",
        short: "课",
        color: "#94a3b8",
        email: "promo@ads-course.example",
        to: userEmail,
        subject: "最后 3 小时！零基础 7 天年薪翻倍秘籍限时领取",
        snippet: "点击立即抢购特惠名额，前 100 名赠送内部真题资料包……",
        timestamp: tsDaysAgo(2, 16, 4),
        body: `<p>这是一封被系统自动拦截的推广邮件。</p>`,
      }),
    ];

    if (includeRejection) {
      list.splice(
        4,
        0,
        makeNoiseEmail({
          id: "n-reject",
          sender: "辰光网络招聘部",
          short: "辰",
          color: "#64748b",
          email: "hr@chenguang-net.example",
          to: userEmail,
          subject: "关于您应聘辰光网络的流程反馈",
          snippet: "很遗憾通知您，经过综合评估，本次岗位暂未能与您继续推进。",
          timestamp: tsDaysAgo(3, 15, 18),
          verified: true,
          label: "已结束",
          labelColor: "#64748b",
          body: `<p>您好：</p><p>非常感谢您抽出宝贵时间参与辰光网络的面试流程。经过面试官及用人部门的综合评估，考虑到岗位现阶段的能力匹配侧重，我们很遗憾地通知您，本次未能与您继续推进后续环节。</p><p>您的简历已保留至公司人才库，未来有更契合的机会我们会优先联系您。祝您求职顺利，一切顺意！</p>`,
          footer: "辰光网络人才招聘组",
        })
      );
    }

    return list;
  }

  window.OfferNoise = { buildInboxNoise };
})();
