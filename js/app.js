/* Main Interactive App State Machine for Offer Simulator Web MVP */
(function () {
  const T = window.OfferTemplates;
  const N = window.OfferNoise;
  const A = window.OfferAudio;
  const E = window.OfferExport;

  const STORAGE_KEY = "offer_sim_state_v6";
  const PROFILE_KEY = "offer_sim_profile_v2";
  const COLLECTION_KEY = "offer_sim_collection_v1";

  const ICONS = {
    inbox: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
    starred: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    sent: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    drafts: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    spam: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    starOutline: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starFilled: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    paperclip: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    back: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>`,
    mailDomestic: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>`,
    mailModern: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5.2-8-5.2V6l8 5.2L20 6v2.2z"/></svg>`,
  };

  const FOLDERS = [
    { id: "inbox", label: "收件箱", icon: ICONS.inbox },
    { id: "starred", label: "已加星标", icon: ICONS.starred },
    { id: "sent", label: "已发送", icon: ICONS.sent },
    { id: "drafts", label: "草稿箱", icon: ICONS.drafts },
    { id: "spam", label: "垃圾邮件", icon: ICONS.spam },
  ];

  const LABELS = [
    { id: "录用通知", color: "#1e5ed8" },
    { id: "拟录取", color: "#b91c1c" },
    { id: "Admission", color: "#0f766e" },
    { id: "拟录用", color: "#991b1b" },
  ];

  /* Reactive App State */
  const state = {
    skin: "domestic",
    soundEnabled: true,
    privacyMode: false,
    folder: "inbox",
    labelFilter: null,
    unreadOnly: false,
    searchQuery: "",
    selectedId: null,
    showSenderDetails: false,
    expandedThreads: {},
    user: {
      name: "猫猫",
      email: "maomao@foxmail.com",
    },
    customBrands: [],
    emails: [],
    // Console drafts
    cfgTrack: "offer",
    cfgTier: "ideal",
    cfgDelay: "3",
    // PDF viewer state
    pdfEmailId: null,
    pdfZoom: 1,
    // Reply composer context
    composerMode: null, // 'accept' | 'decline' | 'argue' | 'compose'
    composerEmailId: null,
    // Auto-drop continuous offer mode (default ON, initial pool: 马哈鱼游戏 only)
    autoDropEnabled: true,
    autoDropMinSec: 3,
    autoDropMaxSec: 20,
    autoDropTracks: ["offer"],
    autoDropTiers: ["solid", "ideal", "ssp"],
    autoDropBrandIds: ["mahafish"], // empty = all brands matching selected tracks
    autoDropOnlyCustom: false,
    autoDropIncludeReject: false,
    fullPoolUnlocked: false,
    autoDropTimer: null,
    lastAutoBrandId: null,
    // Stamp Collection Book (R / SR / SSR)
    collection: {
      stamps: {}, // key: `${brandId}::${roleRarity}` -> { count, firstAt, roleTitle, companyRarity, roleRarity }
      totalDraws: 0,
      pityCounter: 0,
    },
    collectionFilter: "all",
    // Timers
    pendingTimers: [],
    lockClockTimer: null,
    lastNotifEmailId: null,
  };

  /* Shortcuts to DOM */
  const $ = (id) => document.getElementById(id);

  function getAllBrands() {
    return [...T.BUILTIN_BRANDS, ...state.customBrands];
  }

  function saveProfileOnly() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({
        user: state.user,
        soundEnabled: state.soundEnabled,
        privacyMode: state.privacyMode,
      }));
    } catch (_) {}
  }

  function loadProfileOnly() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p && p.user && p.user.name) {
        state.user = {
          name: p.user.name,
          email: p.user.email || "maomao@foxmail.com",
        };
      }
      if (typeof p.soundEnabled === "boolean") state.soundEnabled = p.soundEnabled;
      if (typeof p.privacyMode === "boolean") state.privacyMode = p.privacyMode;
    } catch (_) {}
  }

  function saveCollection() {
    try {
      localStorage.setItem(COLLECTION_KEY, JSON.stringify(state.collection));
    } catch (_) {}
  }

  function loadCollection() {
    try {
      const raw = localStorage.getItem(COLLECTION_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p && typeof p === "object") {
        state.collection = {
          stamps: p.stamps || {},
          totalDraws: Number(p.totalDraws) || 0,
          pityCounter: Number(p.pityCounter) || 0,
        };
      }
    } catch (_) {}
  }

  function getStampKey(brandId, roleRarity) {
    return `${brandId}::${roleRarity}`;
  }

  function recordStamp(email) {
    if (!email || !email.isHero) return { isNew: false };
    const cR = email.companyRarity || (email.brandSnapshot && email.brandSnapshot.rarity) || "SR";
    const rR = email.roleRarity || "SR";
    const key = getStampKey(email.brandId, rR);
    const existing = state.collection.stamps[key];
    const isNew = !existing;
    state.collection.totalDraws += 1;
    if (rR === "SSR") state.collection.pityCounter = 0;
    else state.collection.pityCounter += 1;

    if (isNew) {
      state.collection.stamps[key] = {
        count: 1,
        firstAt: Date.now(),
        roleTitle: email.cfgSnapshot ? email.cfgSnapshot.role : "",
        companyRarity: cR,
        roleRarity: rR,
      };
    } else {
      existing.count += 1;
    }
    saveCollection();
    syncCollectionBadge(isNew);
    return { isNew, companyRarity: cR, roleRarity: rR, count: state.collection.stamps[key].count };
  }

  function syncCollectionBadge(animate = false) {
    const allBrands = getAllBrands();
    const totalSlots = allBrands.length * 3;
    const gotSlots = Object.keys(state.collection.stamps).filter((k) => {
      const bid = k.split("::")[0];
      return allBrands.some((b) => b.id === bid);
    }).length;
    const el = $("collectionBadge");
    if (el) el.textContent = `${gotSlots}/${totalSlots}`;
    if (animate && $("btnCollection")) {
      $("btnCollection").classList.remove("bump");
      void $("btnCollection").offsetWidth;
      $("btnCollection").classList.add("bump");
    }
  }

  function saveState() {
    saveProfileOnly();
    try {
      const payload = {
        skin: state.skin,
        soundEnabled: state.soundEnabled,
        autoDropEnabled: state.autoDropEnabled,
        autoDropMinSec: state.autoDropMinSec,
        autoDropMaxSec: state.autoDropMaxSec,
        autoDropTracks: state.autoDropTracks,
        autoDropTiers: state.autoDropTiers,
        autoDropBrandIds: state.autoDropBrandIds,
        autoDropOnlyCustom: state.autoDropOnlyCustom,
        autoDropIncludeReject: state.autoDropIncludeReject,
        fullPoolUnlocked: state.fullPoolUnlocked,
        user: state.user,
        customBrands: state.customBrands,
        emails: state.emails.slice(0, 50),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.emails) && parsed.emails.length > 0) {
        state.skin = parsed.skin || "domestic";
        state.soundEnabled = parsed.soundEnabled !== false;
        state.autoDropEnabled = typeof parsed.autoDropEnabled === "boolean" ? parsed.autoDropEnabled : true;
        if (typeof parsed.autoDropMinSec === "number") state.autoDropMinSec = Math.max(3, parsed.autoDropMinSec);
        if (typeof parsed.autoDropMaxSec === "number") state.autoDropMaxSec = Math.max(state.autoDropMinSec, parsed.autoDropMaxSec);
        if (Array.isArray(parsed.autoDropTracks) && parsed.autoDropTracks.length) state.autoDropTracks = parsed.autoDropTracks;
        if (Array.isArray(parsed.autoDropTiers) && parsed.autoDropTiers.length) state.autoDropTiers = parsed.autoDropTiers;
        if (Array.isArray(parsed.autoDropBrandIds)) state.autoDropBrandIds = parsed.autoDropBrandIds;
        state.autoDropOnlyCustom = !!parsed.autoDropOnlyCustom;
        state.autoDropIncludeReject = !!parsed.autoDropIncludeReject;
        state.fullPoolUnlocked = !!parsed.fullPoolUnlocked;
        if (parsed.user && parsed.user.name) state.user = parsed.user;
        if (Array.isArray(parsed.customBrands)) state.customBrands = parsed.customBrands;
        state.emails = parsed.emails;
        return true;
      }
    } catch (_) {}
    return false;
  }

  function showToast(msg, ms = 2600) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), ms);
  }

  function clearPendingTimers() {
    state.pendingTimers.forEach((t) => clearTimeout(t));
    state.pendingTimers = [];
    $("arrivalProgressBar").classList.add("hidden");
  }

  function updateDocumentTitle() {
    const unread = state.emails.filter((e) => e.folder === "inbox" && e.unread).length;
    const suffix = state.skin === "modern" ? "Mail" : "星邮 Mail";
    document.title = unread > 0 ? `(${unread}) 收件箱 - ${suffix}` : `收件箱 - ${suffix}`;
  }

  function applySkin() {
    document.body.classList.toggle("skin-domestic", state.skin === "domestic");
    document.body.classList.toggle("skin-modern", state.skin === "modern");
    $("brandMark").innerHTML = state.skin === "modern" ? ICONS.mailModern : ICONS.mailDomestic;
    $("brandText").textContent = state.skin === "modern" ? "Mail" : "星邮 Mail";
    $("skinMenuLabel").textContent = state.skin === "modern" ? "切换为经典国内邮箱风" : "切换为现代国际邮箱风";
    document.querySelectorAll(".skin-card").forEach((c) => {
      c.classList.toggle("active", c.dataset.skin === state.skin);
    });
    updateDocumentTitle();
  }

  function applyUserProfileUpdate(newName, newEmail, syncExisting = true) {
    const oldName = state.user.name;
    const oldEmail = state.user.email;
    const cleanName = (newName || "").trim() || oldName || "猫猫";
    const cleanEmail = (newEmail || "").trim() || oldEmail || "maomao@foxmail.com";

    state.user = { name: cleanName, email: cleanEmail };

    if (syncExisting && (cleanName !== oldName || cleanEmail !== oldEmail)) {
      state.emails.forEach((em) => {
        if (em.to === oldEmail) em.to = cleanEmail;
        if (em.isHero && em.cfgSnapshot && em.brandSnapshot) {
          em.cfgSnapshot.name = cleanName;
          em.cfgSnapshot.email = cleanEmail;
          if (oldName && oldName !== cleanName) {
            em.subject = em.subject.split(oldName).join(cleanName);
            em.bodyHtml = em.bodyHtml.split(oldName).join(cleanName);
            if (Array.isArray(em.attachments)) {
              em.attachments.forEach((att) => {
                att.name = att.name.split(oldName).join(cleanName);
              });
            }
            if (Array.isArray(em.thread)) {
              em.thread.forEach((t) => {
                t.body = t.body.split(oldName).join(cleanName);
                if (t.isSent) t.sender = `我（${cleanName}）`;
              });
            }
          }
        }
      });
    }

    syncUserProfileUI();
    saveState();
    renderAll();
  }

  function syncUserProfileUI() {
    const first = (state.user.name || "我").slice(0, 1);
    $("btnAvatar").textContent = first;
    $("menuAvatar").textContent = first;
    $("menuName").textContent = state.user.name;
    $("menuEmail").textContent = state.user.email;
  }

  function getFilteredEmails() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.emails
      .filter((e) => {
        if (state.labelFilter) {
          if (e.label !== state.labelFilter) return false;
        } else if (state.folder === "starred") {
          if (!e.starred) return false;
        } else if (e.folder !== state.folder) {
          return false;
        }
        if (state.unreadOnly && !e.unread) return false;
        if (q) {
          const hay = `${e.sender} ${e.email} ${e.subject} ${e.snippet} ${(e.attachments || []).map((a) => a.name).join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.timestamp - a.timestamp);
  }

  /* Render Sidebar */
  function renderSidebar() {
    const inboxUnread = state.emails.filter((e) => e.folder === "inbox" && e.unread).length;
    const starredCount = state.emails.filter((e) => e.starred).length;
    const sentCount = state.emails.filter((e) => e.folder === "sent").length;
    const draftCount = state.emails.filter((e) => e.folder === "drafts").length;
    const spamCount = state.emails.filter((e) => e.folder === "spam").length;

    const counts = { inbox: inboxUnread, starred: starredCount, sent: sentCount, drafts: draftCount, spam: spamCount };

    $("folderList").innerHTML = FOLDERS.map((f) => {
      const active = !state.labelFilter && state.folder === f.id;
      const cnt = counts[f.id];
      return `
        <button class="folder-item ${active ? "active" : ""}" data-folder="${f.id}">
          ${f.icon}
          <span>${f.label}</span>
          ${cnt > 0 ? `<span class="folder-count">${cnt}</span>` : ""}
        </button>
      `;
    }).join("");

    $("labelList").innerHTML = LABELS.map((l) => {
      const active = state.labelFilter === l.id;
      const cnt = state.emails.filter((e) => e.label === l.id).length;
      return `
        <button class="folder-item ${active ? "active" : ""}" data-label="${l.id}">
          <span class="label-dot" style="background:${l.color};"></span>
          <span>${l.id}</span>
          ${cnt > 0 ? `<span class="folder-count">${cnt}</span>` : ""}
        </button>
      `;
    }).join("");

    $("folderList").querySelectorAll(".folder-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.folder = btn.dataset.folder;
        state.labelFilter = null;
        closeMobileSidebar();
        renderAll();
      });
    });

    $("labelList").querySelectorAll(".folder-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.labelFilter = state.labelFilter === btn.dataset.label ? null : btn.dataset.label;
        closeMobileSidebar();
        renderAll();
      });
    });
  }

  /* Render Center Email List */
  function renderEmailList() {
    const folderObj = FOLDERS.find((f) => f.id === state.folder);
    $("currentFolderTitle").textContent = state.labelFilter ? `标签：${state.labelFilter}` : (folderObj ? folderObj.label : "收件箱");
    const list = getFilteredEmails();
    const unreadCnt = list.filter((e) => e.unread).length;
    $("listStatusText").textContent = list.length ? `${list.length} 封${unreadCnt ? ` · ${unreadCnt} 未读` : ""}` : "";

    if (list.length === 0) {
      $("emailList").innerHTML = `<div class="empty-list">当前筛选下没有邮件</div>`;
      return;
    }

    $("emailList").innerHTML = list.map((e) => {
      const isSelected = e.id === state.selectedId;
      const hasAtt = e.attachments && e.attachments.length > 0;
      const threadCnt = e.thread && e.thread.length > 0 ? e.thread.length + 1 : 0;
      let statusTag = "";
      if (e.decisionStatus === "accepted") statusTag = `<span class="row-tag status-accepted">已接受</span>`;
      else if (e.decisionStatus === "declined") statusTag = `<span class="row-tag status-declined">已婉拒</span>`;
      else if (e.decisionStatus === "negotiating") statusTag = `<span class="row-tag status-negotiating">沟通中</span>`;
      else if (e.isHero && (e.companyRarity || e.roleRarity)) {
        const cr = e.companyRarity || "SR";
        const rr = e.roleRarity || "SR";
        const topR = (cr === "SSR" || rr === "SSR") ? "SSR" : (cr === "SR" || rr === "SR") ? "SR" : "R";
        statusTag = `<span class="rarity-pill r-${topR}">${cr}/${rr}</span>`;
      } else if (e.label) statusTag = `<span class="row-tag" style="color:${e.labelColor};background:${e.labelColor}14;">${e.label}</span>`;

      return `
        <div class="email-row ${e.unread ? "unread" : ""} ${isSelected ? "selected" : ""} ${e._fresh ? "fresh-arrival" : ""}" data-id="${e.id}">
          <div class="row-top">
            <input type="checkbox" class="mail-checkbox" data-check="${e.id}" />
            <span class="row-sender">${escapeHtml(e.sender)}${threadCnt > 1 ? `<span class="row-thread-count"> (${threadCnt})</span>` : ""}</span>
            <span class="row-time">${e.timeDisplay}</span>
          </div>
          <div class="row-mid">
            <span class="row-subject">${escapeHtml(e.subject)}</span>
            ${hasAtt ? `<span class="row-paperclip" title="包含附件">${ICONS.paperclip}</span>` : ""}
            <button class="row-star ${e.starred ? "starred" : ""}" data-star="${e.id}" title="星标">${e.starred ? ICONS.starFilled : ICONS.starOutline}</button>
          </div>
          <div class="row-bottom">
            <span class="row-snippet">${escapeHtml(e.snippet)}</span>
            ${statusTag}
          </div>
        </div>
      `;
    }).join("");

    // Clear _fresh flags after animation starts
    list.forEach((e) => { delete e._fresh; });

    $("emailList").querySelectorAll(".email-row").forEach((row) => {
      row.addEventListener("click", (ev) => {
        if (ev.target.closest(".mail-checkbox") || ev.target.closest(".row-star")) return;
        selectEmail(row.dataset.id, true);
      });
    });

    $("emailList").querySelectorAll(".row-star").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const em = state.emails.find((x) => x.id === btn.dataset.star);
        if (em) {
          em.starred = !em.starred;
          saveState();
          renderAll();
        }
      });
    });
  }

  /* Render Right Reading Pane */
  function renderReadingPane() {
    const email = state.emails.find((e) => e.id === state.selectedId);
    if (!email) {
      $("readingContent").innerHTML = `
        <div class="reading-empty">
          <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#cbd5e1" stroke-width="1.3"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>
          <div class="reading-empty-title">未选择邮件</div>
          <div class="reading-empty-sub">点击左侧邮件查看正文，或等待新邮件抵达</div>
        </div>
      `;
      return;
    }

    const attHtml = email.attachments && email.attachments.length > 0 ? `
      <div class="attachments-section">
        <div class="attachments-heading">${ICONS.paperclip} <span>附件（${email.attachments.length} 个）</span></div>
        <div class="attachments-grid">
          ${email.attachments.map((att, idx) => `
            <div class="att-card" data-att-idx="${idx}">
              <div class="att-pdf-icon ${att.kind === "secondary" ? "secondary" : ""}">PDF</div>
              <div class="att-info">
                <div class="att-name">${escapeHtml(att.name)}</div>
                <div class="att-meta">${att.size} · 点击在线预览</div>
              </div>
              <span class="att-action-hint">预览</span>
            </div>
          `).join("")}
        </div>
      </div>
    ` : "";

    let bannerHtml = "";
    if (email.decisionStatus === "accepted") {
      bannerHtml = `<div class="decision-banner accepted"><span>你已回复确认接受该通知。愿这份喜悦很快照进现实！</span><button class="rt-btn" id="btnBannerShare" style="color:#067647;font-weight:600;">生成纪念卡</button></div>`;
    } else if (email.decisionStatus === "declined") {
      bannerHtml = `<div class="decision-banner declined"><span>你已礼貌回复婉拒，体验了一把“另有选择”的底气。</span></div>`;
    } else if (email.decisionStatus === "negotiating") {
      bannerHtml = `<div class="decision-banner negotiating"><span>已发出沟通 / 延期邮件，请留意对方后续回信…</span></div>`;
    }

    const actionBarHtml = email.isHero ? `
      <div class="offer-action-bar">
        <button class="btn-accept" id="btnActionAccept">${email.track === "offer" ? "回复：接受录用" : email.track === "study" ? "Accept Offer" : "回复：确认接受"}</button>
        <button class="btn-secondary-outline" id="btnActionArgue">${email.track === "offer" ? "沟通薪资 / 申请延期" : "申请顺延确认"}</button>
        <button class="btn-secondary-outline" id="btnActionDecline">礼貌婉拒</button>
        <button class="btn-secondary-outline" id="btnActionShare" style="margin-left:auto;">生成纪念卡</button>
      </div>
    ` : `
      <div class="offer-action-bar">
        <button class="btn-secondary-outline" id="btnSimpleReply">回复</button>
      </div>
    `;

    const threadHtml = email.thread && email.thread.length > 0 ? `
      <div class="thread-history">
        <div class="thread-history-title">
          <span>往来邮件记录（${email.thread.length} 封）</span>
          <span style="font-size:11px;">点击展开查看</span>
        </div>
        ${email.thread.map((item) => {
          const isOpen = !!state.expandedThreads[item.id];
          return `
            <div class="thread-item ${item.isSent ? "sent-item" : ""}">
              <div class="thread-item-head" data-thread-id="${item.id}">
                <div class="thread-item-left">
                  <span class="thread-item-sender">${escapeHtml(item.sender)}</span>
                  <span class="thread-item-preview">${escapeHtml(item.preview)}</span>
                </div>
                <span class="thread-item-time">${escapeHtml(item.time)}</span>
              </div>
              ${isOpen ? `<div class="thread-item-body">${item.body}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    ` : "";

    const detailsPopover = state.showSenderDetails ? `
      <div class="sender-details-popover">
        <div class="sd-label">发件人：</div><div>${escapeHtml(email.sender)} &lt;${escapeHtml(email.email)}&gt;</div>
        <div class="sd-label">收件人：</div><div class="maskable">${escapeHtml(email.to || state.user.email)}</div>
        ${email.cc ? `<div class="sd-label">抄送：</div><div>${escapeHtml(email.cc)}</div>` : ""}
        <div class="sd-label">日期：</div><div>${escapeHtml(email.fullDate)}</div>
        <div class="sd-label">安全性：</div><div>TLS 加密传输 · SPF/DKIM 验证状态（模拟演示）</div>
      </div>
    ` : "";

    $("readingContent").innerHTML = `
      <div class="reading-toolbar">
        <div class="reading-toolbar-left">
          <button class="rt-btn mobile-only" id="btnMobileBack">${ICONS.back} 返回</button>
          <button class="rt-btn" id="btnMarkUnread">标为未读</button>
          <button class="rt-btn" id="btnToggleStar">${email.starred ? "取消星标" : "加星标"}</button>
          <button class="rt-btn" id="btnDeleteMail">删除</button>
        </div>
        <div class="reading-toolbar-right">
          ${email.isHero ? `<button class="rt-btn" id="btnOpenConsoleQuick">定制类似信件</button>` : ""}
        </div>
      </div>
      <div class="reading-inner">
        <div class="reading-subject-line">
          <h1 class="reading-subject">${escapeHtml(email.subject)}</h1>
          <div class="reading-tag-group">
            ${email.isHero ? `<span class="rarity-pill r-${email.companyRarity || "SR"}">机构 ${email.companyRarity || "SR"}</span><span class="rarity-pill r-${email.roleRarity || "SR"}">岗位 ${email.roleRarity || "SR"}</span>` : ""}
            ${email.label ? `<span class="subject-pill" style="color:${email.labelColor};background:${email.labelColor}14;">${email.label}</span>` : ""}
          </div>
        </div>

        <div class="mail-meta-card">
          <div class="sender-avatar" style="background:${email.senderColor || "#1e5ed8"};">${escapeHtml(email.senderShort || "邮")}</div>
          <div class="meta-main">
            <div class="meta-top-row">
              <div>
                <span class="meta-sender-name">${escapeHtml(email.sender)}</span>
                <span class="meta-sender-addr">&lt;${escapeHtml(email.email)}&gt;</span>
                ${email.verified ? `<span class="verified-badge">${ICONS.shield} 官方验证</span>` : ""}
              </div>
              <span class="meta-time">${escapeHtml(email.fullDate)}</span>
            </div>
            <div class="meta-sub-row">
              <span>发送至 <span class="maskable">${escapeHtml(email.to || state.user.email)}</span></span>
              <button class="meta-details-btn" id="btnToggleDetails">${state.showSenderDetails ? "收起详情" : "查看详情"}</button>
            </div>
            ${detailsPopover}
          </div>
        </div>

        ${bannerHtml}
        <div class="email-body-frame">${email.bodyHtml}</div>
        ${attHtml}
        ${actionBarHtml}
        ${threadHtml}
      </div>
    `;

    // Bind reading pane actions
    const backBtn = $("btnMobileBack");
    if (backBtn) backBtn.addEventListener("click", () => $("readingPane").classList.remove("mobile-open"));

    $("btnMarkUnread").addEventListener("click", () => {
      email.unread = true;
      saveState();
      renderAll();
      showToast("已标记为未读");
    });
    $("btnToggleStar").addEventListener("click", () => {
      email.starred = !email.starred;
      saveState();
      renderAll();
    });
    $("btnDeleteMail").addEventListener("click", () => {
      state.emails = state.emails.filter((e) => e.id !== email.id);
      state.selectedId = null;
      $("readingPane").classList.remove("mobile-open");
      saveState();
      renderAll();
      showToast("邮件已移出收件箱");
    });
    $("btnToggleDetails").addEventListener("click", () => {
      state.showSenderDetails = !state.showSenderDetails;
      renderReadingPane();
    });
    const quickConsole = $("btnOpenConsoleQuick");
    if (quickConsole) quickConsole.addEventListener("click", () => openConsole("generate"));

    const bannerShare = $("btnBannerShare");
    if (bannerShare) bannerShare.addEventListener("click", () => openShareModal(email.id));

    // Attachment preview cards
    $("readingContent").querySelectorAll(".att-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (email.isHero) {
          openPdfViewer(email.id);
        } else {
          showToast("这是一封背景日常邮件的示意附件");
        }
      });
    });

    // Offer action buttons (both toolbar & in-card pill buttons for game-intent style)
    if (email.isHero) {
      $("btnActionAccept").addEventListener("click", () => openComposer("accept", email));
      $("btnActionArgue").addEventListener("click", () => openComposer("argue", email));
      $("btnActionDecline").addEventListener("click", () => openComposer("decline", email));
      $("btnActionShare").addEventListener("click", () => openShareModal(email.id));
      $("readingContent").querySelectorAll("[data-card-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openComposer(btn.dataset.cardAction, email);
        });
      });
    } else {
      const sr = $("btnSimpleReply");
      if (sr) sr.addEventListener("click", () => openComposer("compose", email));
    }

    // Thread expanders
    $("readingContent").querySelectorAll(".thread-item-head").forEach((head) => {
      head.addEventListener("click", () => {
        const tid = head.dataset.threadId;
        state.expandedThreads[tid] = !state.expandedThreads[tid];
        renderReadingPane();
      });
    });
  }

  function renderAll() {
    updateDocumentTitle();
    renderSidebar();
    renderEmailList();
    renderReadingPane();
  }

  function selectEmail(id, openMobile) {
    const email = state.emails.find((e) => e.id === id);
    if (!email) return;
    state.selectedId = id;
    state.showSenderDetails = false;
    if (email.unread) {
      email.unread = false;
      saveState();
    }
    renderAll();
    if (openMobile && window.innerWidth <= 768) {
      $("readingPane").classList.add("mobile-open");
    }
  }

  /* Trigger an authentic incoming email arrival */
  function deliverIncomingEmail(email, opts = {}) {
    email._fresh = true;
    state.emails.unshift(email);
    saveState();

    // Update UI cleanly
    if (state.folder === "inbox" && !state.labelFilter) {
      renderAll();
    } else {
      renderSidebar();
      updateDocumentTitle();
    }

    let stampResult = null;
    if (email.isHero) {
      stampResult = recordStamp(email);
    }

    if (!opts.silent) {
      if (state.soundEnabled) A.playArrivalChime();
      if (stampResult && stampResult.isNew && $("lockScreen").classList.contains("hidden")) {
        showToast(`新邮票入册！[${stampResult.companyRarity}] ${email.brandSnapshot.name} × [${stampResult.roleRarity}] 岗位`, 3400);
      }
      if (!$("lockScreen").classList.contains("hidden")) {
        pushLockScreenBanner(email);
      } else {
        showIncomingBanner(email);
      }
    }
  }

  function scheduleIncomingEmail(email, delaySec) {
    if (delaySec === "lock") {
      openLockScreen(email);
      return;
    }
    const sec = Number(delaySec) || 0;
    if (sec <= 0) {
      deliverIncomingEmail(email);
      selectEmail(email.id, false);
      return;
    }
    $("arrivalProgressBar").classList.remove("hidden");
    const t = setTimeout(() => {
      $("arrivalProgressBar").classList.add("hidden");
      deliverIncomingEmail(email);
    }, sec * 1000);
    state.pendingTimers.push(t);
  }

  function showIncomingBanner(email) {
    state.lastNotifEmailId = email.id;
    $("notifIcon").style.background = email.senderColor || "#1e5ed8";
    $("notifIcon").textContent = email.senderShort || "邮";
    $("notifApp").textContent = state.skin === "modern" ? "New Mail" : "新邮件到达";
    $("notifSender").textContent = email.sender;
    $("notifSubject").textContent = email.subject;
    const banner = $("mailNotification");
    banner.classList.remove("hidden");
    clearTimeout(showIncomingBanner._t);
    showIncomingBanner._t = setTimeout(() => banner.classList.add("hidden"), 9000);
  }

  /* PDF Viewer */
  function openPdfViewer(emailId) {
    const email = state.emails.find((e) => e.id === emailId);
    if (!email || !email.isHero) return;
    state.pdfEmailId = emailId;
    state.pdfZoom = window.innerWidth <= 840 ? 1 : 0.92;
    const attName = email.attachments[0] ? email.attachments[0].name : "录用通知书.pdf";
    $("pdfFileName").textContent = attName;
    $("pdfPages").innerHTML = T.buildPdfPagesHtml(email, state.privacyMode);
    applyPdfZoom();
    $("pdfViewport").scrollTop = 0;
    $("pdfPageNum").textContent = "1";
    $("pdfModal").classList.remove("hidden");
  }

  function applyPdfZoom() {
    $("pdfPages").style.transform = `scale(${state.pdfZoom})`;
    $("pdfZoomLabel").textContent = `${Math.round(state.pdfZoom * 100)}%`;
  }

  function closePdfViewer() {
    $("pdfModal").classList.add("hidden");
    state.pdfEmailId = null;
  }

  /* Reply Composer */
  function openComposer(mode, email) {
    state.composerMode = mode;
    state.composerEmailId = email ? email.id : null;
    const pillsEl = $("composerQuickPills");
    $("composerHint").textContent = "";

    if (mode === "accept" && email) {
      $("composerTitle").textContent = email.track === "study" ? "Accept Offer of Admission" : "回复：确认接受";
      $("composerTo").value = email.email;
      $("composerSubject").value = `Re: ${email.subject}`;
      if (email.brandSnapshot.lang === "en") {
        $("composerBody").value = `Dear ${email.sender},\n\nThank you very much for extending this wonderful offer for the ${email.cfgSnapshot.role} position. I am delighted to formally accept the offer and look forward to joining the team on ${email.cfgSnapshot.startDate}.\n\nPlease let me know the next steps for onboarding.\n\nBest regards,\n${email.cfgSnapshot.name}`;
      } else if (email.track === "postgrad" || email.track === "civil") {
        $("composerBody").value = `${email.sender} 您好：\n\n感谢老师与审核专家组的认可！本人确认接受上述${email.track === "postgrad" ? "拟录取" : "拟录用"}资格，并将按要求及时配合完成后续档案及报到流程。\n\n此致\n敬礼！\n${email.cfgSnapshot.name}`;
      } else {
        $("composerBody").value = `${email.sender} 您好：\n\n非常感谢贵司与面试官团队的认可！我确认接受 ${email.cfgSnapshot.role}（${email.cfgSnapshot.city}）的正式录用通知，并期待于 ${email.cfgSnapshot.startDate} 按时报到加入团队。\n\n请随时告知后续背调与入职准备事项，再次感谢！\n\n${email.cfgSnapshot.name}`;
      }
      pillsEl.innerHTML = `<button class="quick-pill" type="button" data-tpl="short">简短版</button><button class="quick-pill" type="button" data-tpl="warm">真诚致谢版</button>`;
      $("composerHint").textContent = "发送后将在第 2 页模拟签字确认";
    } else if (mode === "argue" && email) {
      $("composerTitle").textContent = email.track === "offer" ? "沟通薪酬方案 / 申请延期" : "申请顺延确认时间";
      $("composerTo").value = email.email;
      $("composerSubject").value = `Re: ${email.subject}`;
      $("composerBody").value = email.track === "offer"
        ? `${email.sender} 您好：\n\n非常感谢贵司的认可，我本人对团队与岗位充满期待。结合目前手头的其他机会及个人预期，想请问薪酬方案（Base 或 Sign-on）是否还有一定的微调空间？如需要同步更多细节，我随时配合沟通。\n\n感谢支持！\n${email.cfgSnapshot.name}`
        : `${email.sender} 您好：\n\n非常感谢贵方通知。因近期有既定安排，想申请将确认截止时间适当顺延 3 个工作日，以便我妥善协调后续事宜。\n\n烦请批复，非常感谢！\n${email.cfgSnapshot.name}`;
      pillsEl.innerHTML = "";
      $("composerHint").textContent = "发出约 6 秒后，会收到对方的真实感回信";
    } else if (mode === "decline" && email) {
      $("composerTitle").textContent = "礼貌婉拒";
      $("composerTo").value = email.email;
      $("composerSubject").value = `Re: ${email.subject}`;
      $("composerBody").value = `${email.sender} 您好：\n\n再次感谢贵司在面试流程中的悉心安排与认可。经过慎重考虑与个人规划权衡，本次我非常遗憾地决定暂时放弃这份机会。\n\n衷心祝愿团队业务蒸蒸日上，期待未来仍有合作或交流的缘分！\n\n${email.cfgSnapshot.name}`;
      pillsEl.innerHTML = "";
    } else {
      $("composerTitle").textContent = "写邮件";
      $("composerTo").value = email ? email.email : "";
      $("composerSubject").value = email ? `Re: ${email.subject}` : "";
      $("composerBody").value = "";
      pillsEl.innerHTML = "";
    }

    pillsEl.querySelectorAll(".quick-pill").forEach((p) => {
      p.addEventListener("click", () => {
        if (!email) return;
        if (p.dataset.tpl === "short") {
          $("composerBody").value = `您好，我确认接受本通知，感谢认可！期待后续沟通。\n\n${email.cfgSnapshot.name}`;
        } else {
          $("composerBody").value = `您好！收到这封信的那一刻非常开心与激动，衷心感谢一路以来所有给予我机会和反馈的老师与面试官。我确认接受，必将全力以赴，不负期待！\n\n${email.cfgSnapshot.name}`;
        }
      });
    });

    $("replyModal").classList.remove("hidden");
  }

  function sendComposer() {
    const to = $("composerTo").value.trim() || "recipient@example.com";
    const subject = $("composerSubject").value.trim() || "（无主题）";
    const body = $("composerBody").value.trim();
    if (!body) {
      showToast("请先输入邮件内容");
      return;
    }

    const now = new Date();
    const sentMail = {
      id: "sent-" + Date.now(),
      isHero: false,
      folder: "sent",
      sender: `我（${state.user.name}）`,
      senderShort: state.user.name.slice(0, 1),
      senderColor: "#274c9c",
      email: state.user.email,
      to,
      cc: "",
      subject,
      snippet: body.slice(0, 60).replace(/\n/g, " "),
      timestamp: now.getTime(),
      timeDisplay: T.formatTimeShort(now),
      fullDate: T.formatDateCn(now) + ` ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
      unread: false,
      starred: false,
      verified: false,
      bodyHtml: `<div class="noise-body"><p>${escapeHtml(body).replace(/\n/g, "<br/>")}</p></div>`,
      attachments: [],
      thread: [],
    };
    state.emails.unshift(sentMail);

    const target = state.emails.find((e) => e.id === state.composerEmailId);
    if (target && target.isHero) {
      target.thread = target.thread || [];
      target.thread.push({
        id: "t-sent-" + Date.now(),
        isSent: true,
        sender: `我（${state.user.name}）`,
        email: state.user.email,
        time: sentMail.fullDate,
        preview: body.slice(0, 42).replace(/\n/g, " "),
        body: `<p>${escapeHtml(body).replace(/\n/g, "<br/>")}</p>`,
      });
      state.expandedThreads[target.thread[target.thread.length - 1].id] = true;

      if (state.composerMode === "accept") {
        target.decisionStatus = "accepted";
        fireSubtleConfetti();
        if (!state.fullPoolUnlocked) {
          state.fullPoolUnlocked = true;
          state.autoDropEnabled = true;
          state.autoDropTracks = ["offer", "postgrad", "study", "civil"];
          state.autoDropBrandIds = [];
          state.autoDropOnlyCustom = false;
          state.lastAutoBrandId = target.brandId || null;
          syncAutoDropUI();
          scheduleNextAutoDrop(4000);
          showToast(`已确认接受！已开启全量 Offer 推送模式（全部 ${getAllBrands().length} 套厂牌与名校即将抵达）`, 4200);
        } else {
          showToast("邮件已发送 · 已确认接受！");
        }
      } else if (state.composerMode === "decline") {
        target.decisionStatus = "declined";
        showToast("婉拒邮件已发出");
      } else if (state.composerMode === "argue") {
        target.decisionStatus = "negotiating";
        showToast("沟通邮件已发出，等待对方回信…");
        const t = setTimeout(() => {
          const reply = T.buildArgueReply(target);
          target.thread.push(reply);
          state.expandedThreads[reply.id] = true;
          target.unread = true;
          target.timestamp = Date.now();
          target.timeDisplay = T.formatTimeShort(new Date());
          target.snippet = reply.preview;
          target.decisionStatus = null;
          saveState();
          renderAll();
          if (state.soundEnabled) A.playArrivalChime();
          showIncomingBanner(target);
        }, 6000);
        state.pendingTimers.push(t);
      }
    } else {
      showToast("邮件已发送");
    }

    $("replyModal").classList.add("hidden");
    saveState();
    renderAll();
  }

  /* Restrained tasteful confetti burst (used only on Accept) */
  function fireSubtleConfetti() {
    const canvas = $("fxCanvas");
    canvas.classList.remove("hidden");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");
    const colors = ["#1e5ed8", "#0b875b", "#f59e0b", "#6366f1", "#ec4899"];
    const parts = Array.from({ length: 65 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.3,
      vx: (Math.random() - 0.5) * 9,
      vy: -3 - Math.random() * 6,
      size: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.25,
      life: 1,
    }));
    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vr;
        p.life -= 0.012;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          ctx.restore();
        }
      });
      if (alive && frame < 140) {
        requestAnimationFrame(tick);
      } else {
        canvas.classList.add("hidden");
      }
    }
    requestAnimationFrame(tick);
  }

  /* Parallel Universe Console */
  function openConsole(tab = "generate") {
    $("avatarMenu").classList.add("hidden");
    $("consoleModal").classList.remove("hidden");
    switchConsoleTab(tab);
    syncConsoleForm();
    renderBrandManager();
  }

  function switchConsoleTab(tab) {
    document.querySelectorAll(".console-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    $("tabGenerate").classList.toggle("hidden", tab !== "generate");
    $("tabCollection").classList.toggle("hidden", tab !== "collection");
    $("tabBrands").classList.toggle("hidden", tab !== "brands");
    $("tabExperience").classList.toggle("hidden", tab !== "experience");
    $("tabProfile").classList.toggle("hidden", tab !== "profile");
    if (tab === "profile") syncProfileSettingsTab();
    if (tab === "collection") renderCollectionBook();
  }

  function renderCollectionBook() {
    const all = getAllBrands();
    const totalCompanies = all.length;
    const totalStamps = totalCompanies * 3;
    let ownedCompanies = 0;
    let ownedStamps = 0;
    const tierCounts = { R: 0, SR: 0, SSR: 0 };
    const tierTotals = { R: 0, SR: 0, SSR: 0 };

    all.forEach((b) => {
      const cr = b.rarity || "SR";
      tierTotals[cr] = (tierTotals[cr] || 0) + 1;
      let any = false;
      ["R", "SR", "SSR"].forEach((rk) => {
        if (state.collection.stamps[getStampKey(b.id, rk)]) {
          ownedStamps++;
          any = true;
        }
      });
      if (any) {
        ownedCompanies++;
        tierCounts[cr] = (tierCounts[cr] || 0) + 1;
      }
    });

    const pct = totalStamps ? Math.round((ownedStamps / totalStamps) * 100) : 0;
    const pityLeft = Math.max(0, 8 - state.collection.pityCounter);
    $("collectionStats").innerHTML = `
      <div class="col-stat-top">
        <span class="col-stat-main">已集齐 ${ownedCompanies} / ${totalCompanies} 家机构 · ${ownedStamps} / ${totalStamps} 张岗位邮票（${pct}%）</span>
        <span class="col-stat-sub">累计开信 ${state.collection.totalDraws} 封 · ${pityLeft === 0 ? "下一封必出 SSR 岗位保底！" : `距 SSR 岗位保底 ${pityLeft} 抽`}</span>
      </div>
      <div class="col-progress-track"><div class="col-progress-fill" style="width:${pct}%;"></div></div>
      <div class="col-tier-row">
        <span><strong style="color:#fcd34d;">SSR 传奇机构</strong>：${tierCounts.SSR}/${tierTotals.SSR}</span>
        <span><strong style="color:#a5b4fc;">SR 进阶机构</strong>：${tierCounts.SR}/${tierTotals.SR}</span>
        <span><strong style="color:#cbd5e1;">R 稳健机构</strong>：${tierCounts.R}/${tierTotals.R}</span>
      </div>
    `;

    const f = state.collectionFilter || "all";
    document.querySelectorAll("#collectionFilterBar .delay-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.colFilter === f);
    });

    const filtered = all.filter((b) => {
      const hasAny = ["R", "SR", "SSR"].some((rk) => !!state.collection.stamps[getStampKey(b.id, rk)]);
      const hasAll = ["R", "SR", "SSR"].every((rk) => !!state.collection.stamps[getStampKey(b.id, rk)]);
      if (f === "SSR" || f === "SR" || f === "R") return (b.rarity || "SR") === f;
      if (f === "owned") return hasAny;
      if (f === "missing") return !hasAll;
      return true;
    });

    $("collectionGrid").innerHTML = filtered.map((b) => {
      const cr = b.rarity || "SR";
      const variants = T.getRoleVariants(b);
      const anyGot = ["R", "SR", "SSR"].some((rk) => !!state.collection.stamps[getStampKey(b.id, rk)]);
      const slots = ["R", "SR", "SSR"].map((rk) => {
        const entry = state.collection.stamps[getStampKey(b.id, rk)];
        const v = variants[rk];
        if (entry) {
          return `<div class="stamp-slot got s-${rk}" data-jump-brand="${b.id}" data-jump-role="${rk}" title="${escapeHtml(v.role)}（点击查看或重发）"><div>${rk} ×${entry.count}</div><div class="stamp-slot-sub">${escapeHtml(v.role.slice(0, 8))}</div></div>`;
        }
        return `<div class="stamp-slot" data-summon-brand="${b.id}" data-summon-role="${rk}" title="未收集：点击直接定向试抽"><div>${rk}</div><div class="stamp-slot-sub">未解锁</div></div>`;
      }).join("");

      return `
        <div class="col-card r-${cr} ${anyGot ? "unlocked" : "locked"}">
          <div class="col-card-head">
            <div class="col-logo ${anyGot ? "" : "locked-logo"}" style="background:${b.color};">${anyGot ? escapeHtml(b.short) : "?"}</div>
            <div class="col-info">
              <div class="col-name-line">
                <span class="col-name">${escapeHtml(b.name)}</span>
                <span class="rarity-pill r-${cr}">${cr}</span>
              </div>
              <div class="col-meta">${T.TRACK_META[b.track].label} · ${escapeHtml(b.city)}</div>
            </div>
          </div>
          <div class="col-stamps">${slots}</div>
        </div>
      `;
    }).join("");

    // Click collected slot -> jump to latest matching email; click locked slot -> summon it!
    $("collectionGrid").querySelectorAll("[data-jump-brand]").forEach((el) => {
      el.addEventListener("click", () => {
        const bid = el.dataset.jumpBrand;
        const rr = el.dataset.jumpRole;
        const existing = state.emails.find((e) => e.isHero && e.brandId === bid && (e.roleRarity || "SR") === rr)
          || state.emails.find((e) => e.isHero && e.brandId === bid);
        if (existing) {
          $("consoleModal").classList.add("hidden");
          state.folder = "inbox";
          state.labelFilter = null;
          selectEmail(existing.id, true);
        } else {
          summonSpecificStamp(bid, rr);
        }
      });
    });
    $("collectionGrid").querySelectorAll("[data-summon-brand]").forEach((el) => {
      el.addEventListener("click", () => {
        summonSpecificStamp(el.dataset.summonBrand, el.dataset.summonRole);
      });
    });
  }

  function summonSpecificStamp(brandId, roleRarity) {
    const brand = T.getBrandById(getAllBrands(), brandId);
    if (!brand) return;
    const variant = T.getRoleVariants(brand)[roleRarity] || T.getRoleVariants(brand).SR;
    const tierKey = T.RARITY_META[roleRarity].tierKey;
    const mail = T.createHeroEmail(brand, {
      name: state.user.name,
      email: state.user.email,
      role: variant.role,
      dept: variant.dept || brand.dept,
      city: brand.city,
      rank: variant.rank || brand.rank,
      roleRarity,
      startDate: T.TRACK_META[brand.track].defaultStart,
      comp: brand.tiers[tierKey] || brand.tiers.ideal,
      includeHistory: true,
      hideCompInBody: true,
    });
    $("consoleModal").classList.add("hidden");
    state.folder = "inbox";
    state.labelFilter = null;
    renderAll();
    deliverIncomingEmail(mail);
    selectEmail(mail.id, true);
  }

  function syncProfileSettingsTab() {
    $("profileDefaultName").value = state.user.name;
    $("profileDefaultEmail").value = state.user.email;
    $("profileSoundDefault").checked = state.soundEnabled;
    $("profilePrivacyDefault").checked = state.privacyMode;
  }

  function syncConsoleForm() {
    const meta = T.TRACK_META[state.cfgTrack] || T.TRACK_META.offer;
    document.querySelectorAll(".track-pill").forEach((b) => b.classList.toggle("active", b.dataset.track === state.cfgTrack));
    $("lblRole").textContent = meta.roleLabel;
    $("lblDept").textContent = meta.deptLabel;
    $("lblCity").textContent = meta.cityLabel;
    $("lblRank").textContent = meta.rankLabel;
    $("lblStartDate").textContent = meta.dateLabel;
    $("compHeading").textContent = meta.compHeading;

    const brands = getAllBrands().filter((b) => b.track === state.cfgTrack);
    const sel = $("cfgBrand");
    const prev = sel.value;
    sel.innerHTML = brands.map((b) => `<option value="${b.id}">${b.name}${b.builtin ? "" : "（自定义）"}</option>`).join("");
    if (brands.some((b) => b.id === prev)) sel.value = prev;

    $("cfgName").value = state.user.name;
    $("cfgEmail").value = state.user.email;
    populateBrandDefaults();
  }

  function populateBrandDefaults() {
    const brand = T.getBrandById(getAllBrands(), $("cfgBrand").value);
    if (!brand) return;
    $("cfgRole").value = brand.role || T.TRACK_META[brand.track].defaultRole;
    $("cfgDept").value = brand.dept || "";
    $("cfgCity").value = brand.city || "";
    $("cfgRank").value = brand.rank || "";
    $("cfgStartDate").value = T.TRACK_META[brand.track].defaultStart;
    renderCompFields(brand);
  }

  function renderCompFields(brand) {
    const tier = (brand.tiers && brand.tiers[state.cfgTier]) || (brand.tiers && brand.tiers.ideal) || {};
    document.querySelectorAll(".tier-chip").forEach((c) => c.classList.toggle("active", c.dataset.tier === state.cfgTier));
    if (brand.track === "offer") {
      $("compFields").innerHTML = `
        <label class="form-field"><span>月薪 (元)</span><input id="compMonthly" type="text" value="${tier.monthly || 30000}" /></label>
        <label class="form-field"><span>发薪月数</span><input id="compMonths" type="text" value="${tier.months || 16}" /></label>
        <label class="form-field"><span>绩效/年终</span><input id="compBonus" type="text" value="${tier.bonus || "40,000"}" /></label>
        <label class="form-field"><span>股票/期权</span><input id="compEquity" type="text" value="${tier.equity || "—"}" /></label>
        <label class="form-field form-span-2"><span>签约奖金 (Sign-on)</span><input id="compSignon" type="text" value="${tier.signon || "—"}" /></label>
      `;
    } else {
      $("compFields").innerHTML = `
        <label class="form-field"><span>${brand.track === "study" ? "Academic Ref." : "初试/笔试成绩"}</span><input id="compScore" type="text" value="${tier.score || ""}" /></label>
        <label class="form-field"><span>${brand.track === "study" ? "Language Score" : "复试/面试成绩"}</span><input id="compRetest" type="text" value="${tier.retest || ""}" /></label>
        <label class="form-field"><span>综合排名 / 状态</span><input id="compRank" type="text" value="${tier.rank || ""}" /></label>
        <label class="form-field"><span>奖学金 / 亮点</span><input id="compScholar" type="text" value="${tier.scholarship || ""}" /></label>
      `;
    }
  }

  function readCompFields(track) {
    if (track === "offer") {
      return {
        monthly: $("compMonthly") ? $("compMonthly").value.trim() : "30000",
        months: $("compMonths") ? $("compMonths").value.trim() : "16",
        bonus: $("compBonus") ? $("compBonus").value.trim() : "40,000",
        equity: $("compEquity") ? $("compEquity").value.trim() : "—",
        signon: $("compSignon") ? $("compSignon").value.trim() : "—",
      };
    }
    return {
      score: $("compScore") ? $("compScore").value.trim() : "",
      retest: $("compRetest") ? $("compRetest").value.trim() : "",
      rank: $("compRank") ? $("compRank").value.trim() : "",
      scholarship: $("compScholar") ? $("compScholar").value.trim() : "",
    };
  }

  function renderBrandManager() {
    const all = getAllBrands();
    $("brandManagerList").innerHTML = all.map((b) => {
      const cr = b.rarity || "SR";
      return `
      <div class="bm-item">
        <div class="bm-logo" style="background:${b.color};">${escapeHtml(b.short)}</div>
        <div class="bm-info">
          <div class="bm-name">${escapeHtml(b.name)}<span class="rarity-pill r-${cr}" style="margin-left:5px;">${cr}</span><span class="bm-tag ${b.builtin ? "" : "custom"}">${b.builtin ? "原创内置" : "自定义"}</span></div>
          <div class="bm-meta">${T.TRACK_META[b.track].label} · ${escapeHtml(b.domain)}</div>
        </div>
        ${b.builtin ? "" : `<button class="bm-del" data-del-brand="${b.id}">删除</button>`}
      </div>
    `;
    }).join("");

    $("brandManagerList").querySelectorAll(".bm-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.customBrands = state.customBrands.filter((x) => x.id !== btn.dataset.delBrand);
        saveState();
        renderBrandManager();
        syncConsoleForm();
        showToast("已删除自定义厂牌");
      });
    });
  }

  function addCustomBrand() {
    const name = $("newBrandName").value.trim();
    if (!name) {
      showToast("请输入厂牌 / 院校 / 机构名称");
      return;
    }
    const track = $("newBrandTrack").value;
    const en = $("newBrandEn").value.trim() || name;
    const domain = $("newBrandDomain").value.trim() || "careers.custom.example";
    const color = $("newBrandColor").value || "#1e5ed8";
    const city = $("newBrandCity").value.trim() || "上海";
    const rarity = ($("newBrandRarity") && $("newBrandRarity").value) || "SR";
    const dept = $("newBrandDept").value.trim() || (track === "study" ? "School of Engineering" : track === "postgrad" ? "核心优势学院" : "核心业务中心");
    const defaultTiers = T.BUILTIN_BRANDS.find((b) => b.track === track).tiers;

    const newBrand = {
      id: "custom-" + Date.now(),
      rarity,
      track,
      name,
      en,
      short: name.slice(0, 1),
      color,
      domain,
      senderDisplay: track === "study" ? `${name} Admissions` : `${name}招聘/招生组`,
      senderUser: track === "study" ? "admissions" : "hr",
      ccList: "",
      city,
      dept,
      role: T.TRACK_META[track].defaultRole,
      rank: track === "offer" ? "正式员工" : track === "postgrad" ? "全日制" : track === "study" ? "Full-Time" : "行政编制",
      style: track === "postgrad" || track === "civil" ? "redhead" : track === "study" ? "foreign" : "internet",
      lang: track === "study" ? "en" : "zh",
      address: `${city} · 自定义地址`,
      legal: "本通知为本地自定义模拟体验内容，仅限本人目标激励使用，不代表任何真实机构立场。",
      tiers: JSON.parse(JSON.stringify(defaultTiers)),
      perks: track === "offer" ? "六险二金、餐补/房补、年度体检、弹性工作" : "校园奖助学金与完善成长支持体系",
      builtin: false,
    };

    state.customBrands.unshift(newBrand);
    saveState();
    $("newBrandName").value = "";
    $("newBrandEn").value = "";
    $("newBrandDomain").value = "";
    renderBrandManager();
    syncCollectionBadge(false);
    state.cfgTrack = track;
    syncConsoleForm();
    $("cfgBrand").value = newBrand.id;
    populateBrandDefaults();
    showToast(`已添加「${name}」到厂牌库`);
  }

  function clearAutoDropTimer() {
    if (state.autoDropTimer) {
      clearTimeout(state.autoDropTimer);
      state.autoDropTimer = null;
    }
  }

  function getAutoDropLabel() {
    if (state.autoDropMinSec === state.autoDropMaxSec) return `每 ${state.autoDropMinSec} 秒`;
    return `随机 ${state.autoDropMinSec}~${state.autoDropMaxSec} 秒`;
  }

  function getNextAutoDropMs() {
    const min = Math.max(3, Number(state.autoDropMinSec) || 10);
    const max = Math.max(min, Number(state.autoDropMaxSec) || 60);
    const sec = min + Math.random() * (max - min);
    return Math.round(sec * 1000);
  }

  function getEligiblePoolBrands() {
    let all = getAllBrands();
    if (state.autoDropOnlyCustom && state.customBrands.length > 0) {
      all = state.customBrands.slice();
    }
    if (state.autoDropTracks && state.autoDropTracks.length > 0) {
      all = all.filter((b) => state.autoDropTracks.includes(b.track));
    }
    if (state.autoDropBrandIds && state.autoDropBrandIds.length > 0) {
      const picked = all.filter((b) => state.autoDropBrandIds.includes(b.id));
      if (picked.length > 0) all = picked;
    }
    return all.length > 0 ? all : getAllBrands();
  }

  function renderPoolBrandChips() {
    const wrap = $("poolBrandChips");
    if (!wrap) return;
    const all = getAllBrands().filter((b) => {
      if (state.autoDropOnlyCustom && b.builtin) return false;
      if (state.autoDropTracks.length && !state.autoDropTracks.includes(b.track)) return false;
      return true;
    });
    if (all.length === 0) {
      wrap.innerHTML = `<span style="font-size:11.5px;color:#9ca3af;">当前筛选下暂无厂牌（请先在「我的厂牌库」添加或取消勾选）</span>`;
      return;
    }
    const allActive = state.autoDropBrandIds.length === 0;
    wrap.innerHTML = `<button type="button" class="pool-chip ${allActive ? "active" : ""}" data-pool-brand="__ALL__">全部</button>` +
      all.map((b) => {
        const active = !allActive && state.autoDropBrandIds.includes(b.id);
        return `<button type="button" class="pool-chip ${active ? "active" : ""}" data-pool-brand="${b.id}">${escapeHtml(b.name)}</button>`;
      }).join("");

    wrap.querySelectorAll(".pool-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const id = chip.dataset.poolBrand;
        if (id === "__ALL__") {
          state.autoDropBrandIds = [];
        } else {
          if (state.autoDropBrandIds.includes(id)) {
            state.autoDropBrandIds = state.autoDropBrandIds.filter((x) => x !== id);
          } else {
            state.autoDropBrandIds = [...state.autoDropBrandIds, id];
          }
        }
        saveState();
        syncAutoDropUI();
      });
    });
  }

  function syncAutoDropUI() {
    const on = state.autoDropEnabled;
    $("btnAutoDrop").classList.toggle("active", on);
    $("btnAutoDrop").title = on
      ? `自动连续投递已开启（${getAutoDropLabel()}），点击关闭`
      : `自动连续投递：按 ${getAutoDropLabel()} 随机来新 Offer`;
    $("menuAutoDropLabel").textContent = on ? "关闭自动连续投递" : "开启自动连续投递";
    $("cfgAutoDropToggle").checked = on;
    $("cfgAutoDropStatus").textContent = on ? `运行中（${getAutoDropLabel()}）` : "已关闭";
    $("cfgAutoDropMin").value = state.autoDropMinSec;
    $("cfgAutoDropMax").value = state.autoDropMaxSec;
    document.querySelectorAll("#autoDropIntervalChips .delay-chip").forEach((c) => {
      const match = Number(c.dataset.min) === state.autoDropMinSec && Number(c.dataset.max) === state.autoDropMaxSec;
      c.classList.toggle("active", match);
    });
    document.querySelectorAll("#poolTrackChips .pool-chip").forEach((c) => {
      c.classList.toggle("active", state.autoDropTracks.includes(c.dataset.poolTrack));
    });
    document.querySelectorAll("#poolTierChips .pool-chip").forEach((c) => {
      c.classList.toggle("active", state.autoDropTiers.includes(c.dataset.poolTier));
    });
    $("cfgPoolOnlyCustom").checked = state.autoDropOnlyCustom;
    $("cfgPoolIncludeReject").checked = state.autoDropIncludeReject;
    renderPoolBrandChips();
    const eligible = getEligiblePoolBrands();
    const names = eligible.slice(0, 4).map((b) => b.name).join("、");
    $("poolSummary").textContent = `当前投递池：${eligible.length} 个厂牌（${names}${eligible.length > 4 ? " 等" : ""}）· 档位：${state.autoDropTiers.map((t) => t === "solid" ? "稳健" : t === "ideal" ? "理想" : "SSP").join("/")}${state.autoDropIncludeReject ? " + 偶发感谢信" : ""}`;
  }

  function applyAutoDropRange(minVal, maxVal, notify = true) {
    let min = Math.max(3, Math.min(600, Math.round(Number(minVal) || 10)));
    let max = Math.max(3, Math.min(600, Math.round(Number(maxVal) || 60)));
    if (max < min) max = min;
    state.autoDropMinSec = min;
    state.autoDropMaxSec = max;
    syncAutoDropUI();
    saveState();
    if (state.autoDropEnabled) {
      scheduleNextAutoDrop();
    }
    if (notify) {
      showToast(`已设为 ${getAutoDropLabel()}`);
    }
  }

  function pickWeightedItem(items, weightFn) {
    const weights = items.map((x) => Math.max(1, weightFn(x)));
    const sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  function buildRandomBlindMail(respectPool = false) {
    if (respectPool && state.autoDropIncludeReject && Math.random() < 0.15) {
      const now = new Date();
      const rejectNames = ["辰光网络", "青藤科技", "蓝鲸互娱", "微光数据", "极客云创"];
      const org = rejectNames[Math.floor(Math.random() * rejectNames.length)];
      return {
        id: "rej-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        isHero: false,
        folder: "inbox",
        sender: `${org}招聘组`,
        senderShort: org.slice(0, 1),
        senderColor: "#64748b",
        email: `hr@mail-${Math.floor(Math.random() * 999)}.example`,
        to: state.user.email,
        cc: "",
        subject: `关于您应聘${org}的流程反馈`,
        snippet: `很遗憾通知您，本次岗位暂未能与您继续推进，简历已保留至人才库。`,
        timestamp: now.getTime(),
        timeDisplay: T.formatTimeShort(now),
        fullDate: T.formatDateCn(now) + ` ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
        unread: true,
        starred: false,
        verified: true,
        label: "已结束",
        labelColor: "#64748b",
        bodyHtml: `<div class="noise-body"><p>${escapeHtml(state.user.name)} 您好：</p><p>感谢您抽出时间参与${org}的沟通与评估。经过综合考量，本次岗位暂未能继续推进。您的简历已放入人才库，后续有更匹配的机会我们会优先联系您！</p><div class="noise-footer">${org}人才招聘组（模拟反差邮件）</div></div>`,
        attachments: [],
        thread: [],
      };
    }

    const all = respectPool ? getEligiblePoolBrands() : getAllBrands();
    const candidates = all.length > 1 ? all.filter((b) => b.id !== state.lastAutoBrandId) : all;
    // Weighted company rarity (R 44 / SR 38 / SSR 18), slightly nudged if uncollected!
    const brand = pickWeightedItem(candidates, (b) => {
      const cr = b.rarity || "SR";
      const base = (T.RARITY_META[cr] && T.RARITY_META[cr].companyWeight) || 30;
      const missingCount = ["R", "SR", "SSR"].filter((rk) => !state.collection.stamps[getStampKey(b.id, rk)]).length;
      return base * (missingCount > 0 ? 1.35 : 0.7);
    });
    state.lastAutoBrandId = brand.id;

    // Map allowed tier selection to role rarities (with soft pity after 8 non-SSR pulls!)
    const tierToRarity = { solid: "R", ideal: "SR", ssp: "SSR" };
    const allowedRoleRarities = (respectPool && state.autoDropTiers.length > 0)
      ? state.autoDropTiers.map((tk) => tierToRarity[tk] || "SR")
      : ["R", "SR", "SSR"];

    let roleRarity;
    if (state.collection.pityCounter >= 8 && allowedRoleRarities.includes("SSR")) {
      roleRarity = "SSR";
    } else {
      roleRarity = pickWeightedItem(allowedRoleRarities, (rk) => {
        const base = (T.RARITY_META[rk] && T.RARITY_META[rk].roleWeight) || 30;
        const missing = !state.collection.stamps[getStampKey(brand.id, rk)];
        return base * (missing ? 1.35 : 0.8);
      });
    }

    const variant = T.getRoleVariants(brand)[roleRarity] || T.getRoleVariants(brand).SR;
    const tierKey = T.RARITY_META[roleRarity].tierKey;

    return T.createHeroEmail(brand, {
      name: state.user.name,
      email: state.user.email,
      role: variant.role,
      dept: variant.dept || brand.dept,
      city: brand.city,
      rank: variant.rank || brand.rank,
      roleRarity,
      startDate: T.TRACK_META[brand.track].defaultStart,
      comp: brand.tiers[tierKey] || brand.tiers.ideal,
      includeHistory: true,
      hideCompInBody: true,
    });
  }

  function scheduleNextAutoDrop(initialDelayMs) {
    clearAutoDropTimer();
    if (!state.autoDropEnabled) return;
    const waitMs = typeof initialDelayMs === "number" ? initialDelayMs : getNextAutoDropMs();
    state.autoDropTimer = setTimeout(() => {
      if (!state.autoDropEnabled) return;
      const mail = buildRandomBlindMail(true);
      deliverIncomingEmail(mail);
      scheduleNextAutoDrop();
    }, waitMs);
  }

  function setAutoDrop(enabled, toastMsg) {
    state.autoDropEnabled = !!enabled;
    syncAutoDropUI();
    saveState();
    if (state.autoDropEnabled) {
      scheduleNextAutoDrop(3000);
      showToast(toastMsg || `已开启自动发信（${getAutoDropLabel()}），3 秒后送达下一封…`);
    } else {
      clearAutoDropTimer();
      showToast(toastMsg || "已关闭自动连续投递");
    }
  }

  function triggerBlindBox(delaySec = 4) {
    const mail = buildRandomBlindMail();
    $("consoleModal").classList.add("hidden");
    state.folder = "inbox";
    state.labelFilter = null;
    renderAll();
    scheduleIncomingEmail(mail, delaySec);
    if (delaySec > 0) showToast(`已寄出一封随机盲盒，约 ${delaySec} 秒后抵达…`);
  }

  function triggerMultiBundle() {
    $("consoleModal").classList.add("hidden");
    state.folder = "inbox";
    state.labelFilter = null;
    const picks = [
      T.getBrandById(getAllBrands(), "polaris"),
      T.getBrandById(getAllBrands(), "deepark"),
      T.getBrandById(getAllBrands(), "nbit"),
    ];
    picks.forEach((b, i) => {
      const cfg = {
        name: state.user.name,
        email: state.user.email,
        role: b.role,
        dept: b.dept,
        city: b.city,
        rank: b.rank,
        startDate: T.TRACK_META[b.track].defaultStart,
        comp: b.tiers.ssp,
        includeHistory: true,
        hideCompInBody: true,
      };
      const mail = T.createHeroEmail(b, cfg);
      const t = setTimeout(() => deliverIncomingEmail(mail), (i + 1) * 1800);
      state.pendingTimers.push(t);
    });
    showToast("三封重磅通知正在陆续送达…");
  }

  /* Lock Screen Mode */
  function updateLockClock() {
    const d = new Date();
    const days = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    $("lockDate").textContent = `${d.getMonth() + 1}月${d.getDate()}日 ${days[d.getDay()]}`;
    $("lockTime").textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function openLockScreen(pendingEmail) {
    $("avatarMenu").classList.add("hidden");
    $("consoleModal").classList.add("hidden");
    $("lockNotifStack").innerHTML = "";
    $("lockHint").textContent = "保持专注，正在等待新邮件送达…";
    updateLockClock();
    clearInterval(state.lockClockTimer);
    state.lockClockTimer = setInterval(updateLockClock, 1000);
    $("lockScreen").classList.remove("hidden");

    const fallbackBrand = T.getBrandById(getAllBrands(), state.emails.find((e) => e.isHero)?.brandId || "mahafish");
    const emailToDrop = pendingEmail || T.createHeroEmail(
      fallbackBrand,
      {
        name: state.user.name,
        email: state.user.email,
        role: fallbackBrand.role,
        dept: fallbackBrand.dept,
        city: fallbackBrand.city,
        rank: fallbackBrand.rank,
        startDate: T.TRACK_META[fallbackBrand.track].defaultStart,
        comp: fallbackBrand.tiers.ssp,
        includeHistory: true,
        hideCompInBody: true,
      }
    );

    const t = setTimeout(() => {
      deliverIncomingEmail(emailToDrop);
      $("lockHint").textContent = "点击通知横幅，解锁打开邮件";
    }, 3000);
    state.pendingTimers.push(t);
  }

  function pushLockScreenBanner(email) {
    const stack = $("lockNotifStack");
    const banner = document.createElement("div");
    banner.className = "lock-banner";
    banner.innerHTML = `
      <div class="lock-banner-icon" style="background:${email.senderColor};">${escapeHtml(email.senderShort)}</div>
      <div class="lock-banner-content">
        <div class="lock-banner-head"><span>邮件</span><span>现在</span></div>
        <div class="lock-banner-sender">${escapeHtml(email.sender)}</div>
        <div class="lock-banner-text">${escapeHtml(email.subject)}</div>
      </div>
    `;
    banner.addEventListener("click", () => {
      closeLockScreen();
      selectEmail(email.id, true);
    });
    stack.prepend(banner);
  }

  function closeLockScreen() {
    $("lockScreen").classList.add("hidden");
    clearInterval(state.lockClockTimer);
  }

  /* Share Card Modal */
  function openShareModal(emailId) {
    const target = emailId
      ? state.emails.find((e) => e.id === emailId)
      : state.emails.find((e) => e.id === state.selectedId && e.isHero) || state.emails.find((e) => e.isHero);
    if (!target) {
      showToast("请先收到或选择一封 Offer / 上岸通知邮件");
      return;
    }
    state._shareEmail = target;
    $("shareMaskToggle").checked = state.privacyMode;
    E.drawShareCard($("shareCanvas"), target, $("shareMaskToggle").checked);
    $("shareModal").classList.remove("hidden");
  }

  /* Mobile Sidebar helpers */
  function closeMobileSidebar() {
    $("sidebar").classList.remove("open");
    $("sidebarBackdrop").classList.add("hidden");
  }

  /* Reset default realistic inbox + 3s delayed hero drop */
  function resetDemoInbox(restoreDefaultUser = false) {
    clearPendingTimers();
    clearAutoDropTimer();
    state.autoDropEnabled = true;
    state.autoDropMinSec = 3;
    state.autoDropMaxSec = 20;
    state.autoDropTracks = ["offer"];
    state.autoDropBrandIds = ["mahafish"];
    state.autoDropOnlyCustom = false;
    state.fullPoolUnlocked = false;
    syncAutoDropUI();
    if (restoreDefaultUser) {
      state.user = { name: "猫猫", email: "maomao@foxmail.com" };
      saveProfileOnly();
    }
    state.folder = "inbox";
    state.labelFilter = null;
    state.selectedId = null;
    state.unreadOnly = false;
    state.searchQuery = "";
    state.emails = N.buildInboxNoise(state.user.email, true);
    saveState();
    syncUserProfileUI();
    renderAll();

    // Auto-select a mundane email first so the inbox feels alive & lived-in
    const firstNoise = state.emails.find((e) => e.folder === "inbox");
    if (firstNoise) {
      state.selectedId = firstNoise.id;
      renderAll();
    }

    // 3 seconds later, the magic happens! (Default: 马哈鱼游戏 / MahaFish Interactive)
    const defaultBrand = T.getBrandById(getAllBrands(), "mahafish");
    const hero = T.createHeroEmail(defaultBrand, {
      name: state.user.name,
      email: state.user.email,
      role: defaultBrand.role,
      dept: defaultBrand.dept,
      city: defaultBrand.city,
      rank: defaultBrand.rank,
      roleRarity: "SR",
      startDate: T.TRACK_META.offer.defaultStart,
      comp: defaultBrand.tiers.ideal,
      includeHistory: true,
      hideCompInBody: true,
    });
    scheduleIncomingEmail(hero, 3);
    // Keep auto-drop running continuously (random 10~60s interval, initial pool: 马哈鱼游戏)
    scheduleNextAutoDrop(3000 + getNextAutoDropMs());
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Wire Up Events */
  function bindEvents() {
    // Unlock audio on first pointer interaction anywhere
    document.addEventListener("pointerdown", () => A.unlockAudio(), { once: true });

    // Search
    $("searchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      $("btnClearSearch").classList.toggle("hidden", !state.searchQuery);
      renderEmailList();
    });
    $("btnClearSearch").addEventListener("click", () => {
      $("searchInput").value = "";
      state.searchQuery = "";
      $("btnClearSearch").classList.add("hidden");
      renderEmailList();
    });

    // Header buttons
    $("btnCollection").addEventListener("click", () => openConsole("collection"));
    document.querySelectorAll("#collectionFilterBar .delay-chip").forEach((c) => {
      c.addEventListener("click", () => {
        state.collectionFilter = c.dataset.colFilter;
        renderCollectionBook();
      });
    });

    $("btnAutoDrop").addEventListener("click", () => {
      setAutoDrop(!state.autoDropEnabled);
    });

    $("btnPrivacy").addEventListener("click", () => {
      state.privacyMode = !state.privacyMode;
      document.body.classList.toggle("privacy-mode", state.privacyMode);
      $("btnPrivacy").classList.toggle("active", state.privacyMode);
      if (state.pdfEmailId) {
        const em = state.emails.find((x) => x.id === state.pdfEmailId);
        if (em) $("pdfPages").innerHTML = T.buildPdfPagesHtml(em, state.privacyMode);
      }
      showToast(state.privacyMode ? "已开启隐私打码（悬停可临时查看）" : "已关闭隐私打码");
    });

    $("btnLockScreen").addEventListener("click", () => openLockScreen());

    $("btnSound").addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      $("btnSound").classList.toggle("active", state.soundEnabled);
      saveState();
      if (state.soundEnabled) {
        A.playArrivalChime();
        showToast("新邮件提示音已开启");
      } else {
        showToast("新邮件提示音已静音");
      }
    });

    $("btnAvatar").addEventListener("click", (e) => {
      e.stopPropagation();
      $("avatarMenu").classList.toggle("hidden");
    });
    $("btnEditProfile").addEventListener("click", (e) => {
      e.stopPropagation();
      $("quickEditName").value = state.user.name;
      $("quickEditEmail").value = state.user.email;
      $("inlineProfileEditor").classList.toggle("hidden");
      if (!$("inlineProfileEditor").classList.contains("hidden")) {
        $("quickEditName").focus();
        $("quickEditName").select();
      }
    });
    $("btnCancelQuickProfile").addEventListener("click", (e) => {
      e.stopPropagation();
      $("inlineProfileEditor").classList.add("hidden");
    });
    const saveQuickProfile = () => {
      const n = $("quickEditName").value.trim();
      if (!n) {
        showToast("请输入你的姓名或昵称");
        return;
      }
      applyUserProfileUpdate(n, $("quickEditEmail").value.trim(), true);
      $("inlineProfileEditor").classList.add("hidden");
      showToast(`已改名为「${n}」，新旧 Offer 信件已同步更新`);
    };
    $("btnSaveQuickProfile").addEventListener("click", (e) => {
      e.stopPropagation();
      saveQuickProfile();
    });
    $("quickEditName").addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveQuickProfile();
    });
    $("quickEditEmail").addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveQuickProfile();
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".avatar-wrap")) {
        $("avatarMenu").classList.add("hidden");
        $("inlineProfileEditor").classList.add("hidden");
      }
    });

    $("brandLogo").addEventListener("click", () => {
      state.folder = "inbox";
      state.labelFilter = null;
      renderAll();
    });

    // Avatar menu actions
    $("menuOpenConsole").addEventListener("click", () => openConsole("generate"));
    $("menuBlindBox").addEventListener("click", () => {
      $("avatarMenu").classList.add("hidden");
      triggerBlindBox(3);
    });
    $("menuAutoDrop").addEventListener("click", () => {
      $("avatarMenu").classList.add("hidden");
      setAutoDrop(!state.autoDropEnabled);
    });
    $("menuToggleSkin").addEventListener("click", () => {
      state.skin = state.skin === "domestic" ? "modern" : "domestic";
      saveState();
      applySkin();
      $("avatarMenu").classList.add("hidden");
      showToast(state.skin === "modern" ? "已切换为现代国际邮箱风" : "已切换为经典国内邮箱风");
    });
    $("menuOpenShare").addEventListener("click", () => {
      $("avatarMenu").classList.add("hidden");
      openShareModal();
    });
    $("menuResetDemo").addEventListener("click", () => {
      $("avatarMenu").classList.add("hidden");
      localStorage.removeItem(STORAGE_KEY);
      resetDemoInbox();
      showToast("已重置，3 秒后将收到新邮件");
    });

    // Sidebar actions
    $("btnCompose").addEventListener("click", () => openComposer("compose", null));
    $("btnReceive").addEventListener("click", () => {
      const btn = $("btnReceive");
      btn.classList.add("spinning");
      setTimeout(() => {
        btn.classList.remove("spinning");
        const unread = state.emails.filter((e) => e.folder === "inbox" && e.unread).length;
        showToast(unread ? `检查完成，有 ${unread} 封未读邮件` : "当前已是最新邮件");
      }, 650);
    });
    $("btnFooterConsole").addEventListener("click", () => openConsole("generate"));

    // Mobile drawer
    $("btnMobileMenu").addEventListener("click", () => {
      $("sidebar").classList.add("open");
      $("sidebarBackdrop").classList.remove("hidden");
    });
    $("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    // List toolbar
    $("selectAllCheckbox").addEventListener("change", (ev) => {
      const checked = ev.target.checked;
      $("emailList").querySelectorAll(".mail-checkbox").forEach((cb) => { cb.checked = checked; });
    });
    $("btnFilterUnread").addEventListener("click", () => {
      state.unreadOnly = !state.unreadOnly;
      $("btnFilterUnread").classList.toggle("active", state.unreadOnly);
      renderEmailList();
    });
    $("btnRefreshList").addEventListener("click", () => {
      renderAll();
      showToast("已刷新");
    });

    // Incoming notification click
    $("mailNotification").addEventListener("click", (e) => {
      if (e.target.closest("#btnNotifClose")) return;
      $("mailNotification").classList.add("hidden");
      if (state.lastNotifEmailId) {
        state.folder = "inbox";
        state.labelFilter = null;
        selectEmail(state.lastNotifEmailId, true);
      }
    });
    $("btnNotifClose").addEventListener("click", (e) => {
      e.stopPropagation();
      $("mailNotification").classList.add("hidden");
    });

    // PDF Viewer events
    $("btnPdfClose").addEventListener("click", closePdfViewer);
    $("btnPdfZoomIn").addEventListener("click", () => {
      state.pdfZoom = Math.min(1.5, Number((state.pdfZoom + 0.12).toFixed(2)));
      applyPdfZoom();
    });
    $("btnPdfZoomOut").addEventListener("click", () => {
      state.pdfZoom = Math.max(0.55, Number((state.pdfZoom - 0.12).toFixed(2)));
      applyPdfZoom();
    });
    $("btnPdfPrev").addEventListener("click", () => {
      $("pdfViewport").scrollTo({ top: 0, behavior: "smooth" });
      $("pdfPageNum").textContent = "1";
    });
    $("btnPdfNext").addEventListener("click", () => {
      $("pdfViewport").scrollTo({ top: $("pdfViewport").scrollHeight / 2, behavior: "smooth" });
      $("pdfPageNum").textContent = "2";
    });
    $("pdfViewport").addEventListener("scroll", () => {
      const vp = $("pdfViewport");
      const ratio = vp.scrollTop / Math.max(1, vp.scrollHeight - vp.clientHeight);
      $("pdfPageNum").textContent = ratio > 0.45 ? "2" : "1";
    });
    $("btnPdfShare").addEventListener("click", () => {
      if (state.pdfEmailId) openShareModal(state.pdfEmailId);
    });

    // Reply Composer events
    $("btnComposerClose").addEventListener("click", () => $("replyModal").classList.add("hidden"));
    $("btnComposerCancel").addEventListener("click", () => $("replyModal").classList.add("hidden"));
    $("btnComposerSend").addEventListener("click", sendComposer);

    // Console events
    $("btnConsoleClose").addEventListener("click", () => $("consoleModal").classList.add("hidden"));
    document.querySelectorAll(".console-tab").forEach((b) => {
      b.addEventListener("click", () => switchConsoleTab(b.dataset.tab));
    });
    document.querySelectorAll(".track-pill").forEach((b) => {
      b.addEventListener("click", () => {
        state.cfgTrack = b.dataset.track;
        syncConsoleForm();
      });
    });
    $("cfgBrand").addEventListener("change", populateBrandDefaults);
    $("cfgName").addEventListener("change", () => {
      const val = $("cfgName").value.trim();
      if (val) applyUserProfileUpdate(val, $("cfgEmail").value.trim(), true);
    });
    $("cfgEmail").addEventListener("change", () => {
      const val = $("cfgEmail").value.trim();
      if (val) applyUserProfileUpdate($("cfgName").value.trim(), val, true);
    });
    document.querySelectorAll(".tier-chip").forEach((c) => {
      c.addEventListener("click", () => {
        state.cfgTier = c.dataset.tier;
        const brand = T.getBrandById(getAllBrands(), $("cfgBrand").value);
        renderCompFields(brand);
      });
    });
    document.querySelectorAll(".delay-chip").forEach((c) => {
      c.addEventListener("click", () => {
        state.cfgDelay = c.dataset.delay;
        document.querySelectorAll(".delay-chip").forEach((x) => x.classList.toggle("active", x === c));
      });
    });
    $("btnGenerateSend").addEventListener("click", () => {
      const brand = T.getBrandById(getAllBrands(), $("cfgBrand").value);
      const name = $("cfgName").value.trim() || "猫猫";
      const email = $("cfgEmail").value.trim() || "maomao@foxmail.com";
      state.user = { name, email };
      syncUserProfileUI();

      const includeRejection = $("cfgIncludeRejection").checked;
      if (!includeRejection) {
        state.emails = state.emails.filter((e) => e.id !== "n-reject");
      }

      const cfg = {
        name,
        email,
        role: $("cfgRole").value.trim() || brand.role,
        dept: $("cfgDept").value.trim() || brand.dept,
        city: $("cfgCity").value.trim() || brand.city,
        rank: $("cfgRank").value.trim() || brand.rank,
        roleRarity: state.cfgTier === "ssp" ? "SSR" : state.cfgTier === "solid" ? "R" : "SR",
        startDate: $("cfgStartDate").value.trim() || T.TRACK_META[brand.track].defaultStart,
        comp: readCompFields(brand.track),
        includeHistory: $("cfgIncludeHistory").checked,
        hideCompInBody: $("cfgHideCompInBody").checked,
      };
      const hero = T.createHeroEmail(brand, cfg);
      $("consoleModal").classList.add("hidden");
      state.folder = "inbox";
      state.labelFilter = null;
      renderAll();
      scheduleIncomingEmail(hero, state.cfgDelay);
      if (state.cfgDelay !== "0" && state.cfgDelay !== "lock") {
        showToast(`信件已发出，将在 ${state.cfgDelay} 秒后叮咚抵达…`);
      }
    });
    $("btnTriggerRandom").addEventListener("click", () => triggerBlindBox(3));
    $("btnAddBrand").addEventListener("click", addCustomBrand);

    // Experience tab
    document.querySelectorAll(".skin-card").forEach((c) => {
      c.addEventListener("click", () => {
        state.skin = c.dataset.skin;
        saveState();
        applySkin();
        showToast(state.skin === "modern" ? "已切换为现代国际邮箱风" : "已切换为经典国内邮箱风");
      });
    });
    $("btnModeLockWait").addEventListener("click", () => openLockScreen());
    $("btnModeMultiBundle").addEventListener("click", triggerMultiBundle);
    $("btnModeBlindBox").addEventListener("click", () => triggerBlindBox(4));
    $("cfgAutoDropToggle").addEventListener("change", (ev) => {
      setAutoDrop(ev.target.checked);
    });
    $("cfgAutoDropMin").addEventListener("change", () => {
      applyAutoDropRange($("cfgAutoDropMin").value, $("cfgAutoDropMax").value);
    });
    $("cfgAutoDropMax").addEventListener("change", () => {
      applyAutoDropRange($("cfgAutoDropMin").value, $("cfgAutoDropMax").value);
    });
    document.querySelectorAll("#autoDropIntervalChips .delay-chip").forEach((c) => {
      c.addEventListener("click", () => {
        applyAutoDropRange(c.dataset.min, c.dataset.max);
      });
    });
    document.querySelectorAll("#poolTrackChips .pool-chip").forEach((c) => {
      c.addEventListener("click", () => {
        const t = c.dataset.poolTrack;
        if (state.autoDropTracks.includes(t)) {
          if (state.autoDropTracks.length === 1) {
            showToast("至少保留一个赛道");
            return;
          }
          state.autoDropTracks = state.autoDropTracks.filter((x) => x !== t);
        } else {
          state.autoDropTracks = [...state.autoDropTracks, t];
        }
        state.autoDropBrandIds = [];
        saveState();
        syncAutoDropUI();
      });
    });
    document.querySelectorAll("#poolTierChips .pool-chip").forEach((c) => {
      c.addEventListener("click", () => {
        const tier = c.dataset.poolTier;
        if (state.autoDropTiers.includes(tier)) {
          if (state.autoDropTiers.length === 1) {
            showToast("至少保留一个档位");
            return;
          }
          state.autoDropTiers = state.autoDropTiers.filter((x) => x !== tier);
        } else {
          state.autoDropTiers = [...state.autoDropTiers, tier];
        }
        saveState();
        syncAutoDropUI();
      });
    });
    $("cfgPoolOnlyCustom").addEventListener("change", (ev) => {
      if (ev.target.checked && state.customBrands.length === 0) {
        ev.target.checked = false;
        showToast("请先在「我的厂牌库」添加一个自定义厂牌");
        return;
      }
      state.autoDropOnlyCustom = ev.target.checked;
      state.autoDropBrandIds = [];
      saveState();
      syncAutoDropUI();
    });
    $("cfgPoolIncludeReject").addEventListener("change", (ev) => {
      state.autoDropIncludeReject = ev.target.checked;
      saveState();
      syncAutoDropUI();
    });
    $("btnModeResetAll").addEventListener("click", () => {
      $("consoleModal").classList.add("hidden");
      localStorage.removeItem(STORAGE_KEY);
      resetDemoInbox(false);
    });
    $("btnSaveProfileSettings").addEventListener("click", () => {
      const name = $("profileDefaultName").value.trim();
      const email = $("profileDefaultEmail").value.trim() || state.user.email;
      if (!name) {
        showToast("请输入默认姓名或昵称");
        return;
      }
      state.soundEnabled = $("profileSoundDefault").checked;
      state.privacyMode = $("profilePrivacyDefault").checked;
      document.body.classList.toggle("privacy-mode", state.privacyMode);
      $("btnPrivacy").classList.toggle("active", state.privacyMode);
      $("btnSound").classList.toggle("active", state.soundEnabled);
      applyUserProfileUpdate(name, email, $("profileSyncExisting").checked);
      $("cfgName").value = state.user.name;
      $("cfgEmail").value = state.user.email;
      showToast(`默认设置已保存：${name}`);
    });
    $("btnRestoreDemoUser").addEventListener("click", () => {
      applyUserProfileUpdate("猫猫", "maomao@foxmail.com", true);
      syncProfileSettingsTab();
      showToast("已恢复默认演示名：猫猫");
    });

    // Share Card Modal
    $("btnShareClose").addEventListener("click", () => $("shareModal").classList.add("hidden"));
    $("shareMaskToggle").addEventListener("change", () => {
      if (state._shareEmail) {
        E.drawShareCard($("shareCanvas"), state._shareEmail, $("shareMaskToggle").checked);
      }
    });
    $("btnDownloadShare").addEventListener("click", () => {
      const canvas = $("shareCanvas");
      const link = document.createElement("a");
      link.download = `offer-moment-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("纪念卡已保存");
    });

    // Lock screen exit
    $("btnExitLock").addEventListener("click", closeLockScreen);

    // Keyboard shortcuts: Ctrl+K / Cmd+K opens Parallel Universe Console; Esc closes modals
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openConsole("generate");
      } else if (e.key === "Escape") {
        if (!$("pdfModal").classList.contains("hidden")) closePdfViewer();
        else if (!$("shareModal").classList.contains("hidden")) $("shareModal").classList.add("hidden");
        else if (!$("replyModal").classList.contains("hidden")) $("replyModal").classList.add("hidden");
        else if (!$("consoleModal").classList.contains("hidden")) $("consoleModal").classList.add("hidden");
        else if (!$("lockScreen").classList.contains("hidden")) closeLockScreen();
      }
    });
  }

  /* Init */
  function init() {
    bindEvents();
    loadProfileOnly();
    loadCollection();
    const loaded = loadState();
    document.body.classList.toggle("privacy-mode", state.privacyMode);
    $("btnPrivacy").classList.toggle("active", state.privacyMode);
    applySkin();
    syncUserProfileUI();
    syncAutoDropUI();
    syncCollectionBadge(false);
    $("btnSound").classList.toggle("active", state.soundEnabled);

    if (loaded) {
      const first = state.emails.find((e) => e.folder === "inbox");
      if (first) state.selectedId = first.id;
      renderAll();
      if (state.autoDropEnabled) {
        scheduleNextAutoDrop(5000);
      }
    } else {
      resetDemoInbox();
    }
  }

  init();
})();
