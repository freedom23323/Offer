/* Pure HTML5 Canvas Share Card Generator (with compliant anti-fraud footer) */
(function () {
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawShareCard(canvas, email, masked) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const b = email.brandSnapshot;
    const c = email.cfgSnapshot;
    const name = masked ? `${c.name.slice(0, 1)}**` : c.name;

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#0f172a");
    bgGrad.addColorStop(1, "#1e293b");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative glow
    const rad = ctx.createRadialGradient(W * 0.8, H * 0.14, 10, W * 0.8, H * 0.14, 280);
    rad.addColorStop(0, "rgba(59,130,246,0.28)");
    rad.addColorStop(1, "rgba(59,130,246,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);

    // Card top eyebrow
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.font = "500 20px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText("INBOX MOMENT · 平行宇宙纪念卡", 56, 74);

    // White paper card
    roundRect(ctx, 50, 108, W - 100, H - 224, 18);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    // Accent strip
    ctx.save();
    roundRect(ctx, 50, 108, W - 100, H - 224, 18);
    ctx.clip();
    ctx.fillStyle = b.color || "#1e5ed8";
    ctx.fillRect(50, 108, W - 100, 12);
    ctx.restore();

    // Diagonal faint watermark on card
    ctx.save();
    ctx.translate(W / 2, H / 2 - 10);
    ctx.rotate(-0.42);
    ctx.fillStyle = "rgba(15,23,42,0.045)";
    ctx.font = "600 28px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("模拟体验 · 非真实录用凭证", 0, -120);
    ctx.fillText("模拟体验 · 非真实录用凭证", 0, 140);
    ctx.restore();

    // Logo square
    roundRect(ctx, 92, 160, 62, 62, 12);
    ctx.fillStyle = b.color || "#1e5ed8";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 28px -apple-system, 'PingFang SC', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(b.short.slice(0, 2), 123, 201);

    // Optional Rarity Badge (Company x Role R/SR/SSR)
    if (email.companyRarity || email.roleRarity) {
      const cR = email.companyRarity || "SR";
      const rR = email.roleRarity || "SR";
      const badgeTxt = `机构 ${cR} · 岗位 ${rR}`;
      ctx.font = "700 16px ui-monospace, Menlo, sans-serif";
      const bw = 186;
      roundRect(ctx, W - 92 - bw, 164, bw, 36, 18);
      ctx.fillStyle = (cR === "SSR" || rR === "SSR") ? "#fef3c7" : "#eef2ff";
      ctx.fill();
      ctx.strokeStyle = (cR === "SSR" || rR === "SSR") ? "#f59e0b" : "#818cf8";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = (cR === "SSR" || rR === "SSR") ? "#b45309" : "#4338ca";
      ctx.textAlign = "center";
      ctx.fillText(badgeTxt, W - 92 - bw / 2, 188);
    }

    // Brand name
    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 28px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText(b.name, 174, 186);
    ctx.fillStyle = "#64748b";
    ctx.font = "400 17px -apple-system, sans-serif";
    ctx.fillText(b.en || b.domain, 174, 214);

    // Divider
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(92, 250);
    ctx.lineTo(W - 92, 250);
    ctx.stroke();

    // Main title
    const titleMap = {
      offer: "录用通知纪念",
      postgrad: "拟录取通知纪念",
      study: "ADMISSION LETTER",
      civil: "拟录用通知纪念",
    };
    ctx.fillStyle = b.color || "#1e5ed8";
    ctx.font = "700 18px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(titleMap[b.track] || "录用通知纪念", 92, 298);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 38px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText(name, 92, 356);

    ctx.fillStyle = "#334155";
    ctx.font = "500 24px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText(c.role.slice(0, 22), 92, 404);

    // Key info box
    roundRect(ctx, 92, 444, W - 184, 240, 12);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    const rows = [
      ["部门 / 学院", c.dept],
      ["地点 / 校区", c.city],
      ["类别 / 职级", c.rank],
      ["预计时间", c.startDate],
    ];
    if (b.track === "offer") {
      rows.push(["参考包裹", masked ? "已脱敏隐藏" : (email.annualEst || `¥ ${window.OfferTemplates.formatMoney(c.comp.monthly)} × ${c.comp.months} 薪`)]);
    } else {
      rows.push(["亮点记录", masked ? "已脱敏隐藏" : (c.comp.scholarship || c.comp.rank)]);
    }

    rows.forEach((r, idx) => {
      const y = 486 + idx * 42;
      ctx.fillStyle = "#64748b";
      ctx.font = "500 18px -apple-system, 'PingFang SC', sans-serif";
      ctx.fillText(r[0], 122, y);
      ctx.fillStyle = "#0f172a";
      ctx.font = "600 19px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      ctx.fillText(String(r[1]).slice(0, 22), 252, y);
    });

    // Stamp emblem (explicitly labeled demo)
    ctx.save();
    ctx.translate(W - 180, 770);
    ctx.rotate(-0.22);
    ctx.strokeStyle = "rgba(200,38,38,0.72)";
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(200,38,38,0.8)";
    ctx.textAlign = "center";
    ctx.font = "700 15px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText("接好运", 0, -4);
    ctx.font = "600 12px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText("模拟示例章", 0, 18);
    ctx.restore();

    // Closing motto
    ctx.textAlign = "left";
    ctx.fillStyle = "#475569";
    ctx.font = "500 20px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText("“愿这一封信，早日真实落在你的收件箱里。”", 92, 772);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "400 15px ui-monospace, monospace";
    ctx.fillText(`REF: ${email.docRef}`, 92, 810);

    // Explicit compliant disclaimer footer on dark background
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = "500 17px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText("Offer 模拟器 · 仅供目标激励与创意娱乐 · 非真实录用凭证", W / 2, H - 62);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = "400 14px -apple-system, sans-serif";
    ctx.fillText("本卡片不含真实企业/院校公章与法律效力，严禁用于欺诈", W / 2, H - 34);
  }

  window.OfferExport = { drawShareCard };
})();
