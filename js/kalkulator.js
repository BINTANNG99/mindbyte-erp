/* MINDBYTE Order System: Kalkulator Harga di form order.
   Rumus sesuai price list HQ/PRAXIS/TECHNO (bagian "Cara menghitung harga"):
   Harga akhir = (Harga mulai x Jumlah) x (1 + Tambahan kesulitan, maks. 100%) x (1 + Tambahan kilat) + Biaya langsung
   Tambahan kilat = (1 - Sisa waktu / Waktu normal) x 100%, maks. 100%; realtime = 100%.
   Jasa dibulatkan ke Rp1.000 (di bawah Rp10.000) atau Rp5.000. Biaya langsung (akun Turnitin 35rb/hari, APC, dll.) ditambahkan apa adanya.
   Semua angka dibaca dari daftar harga (S.prices), jadi kalkulator ikut berubah saat price list diubah. Teks di file ini langsung Bahasa Indonesia. */
"use strict";
const TURNITIN_HARIAN = 35000;
const KAL = { pid: "", tier: 0, qty: 1, diffs: [], counts: {}, start: "", due: "", normal: "", realtime: false, turnitin: 0, direct: 0, directNote: "" };

/* "Harga = Skripsi/ TA. Tugas Rp25.000 | Tesis Rp75.000 | Disertasi Rp100.000. Termasuk: ..." */
function kalTiers(p) {
  const note = String(p.note || ""), m = note.match(/^Harga = ([^.]+?)\.\s*(.*?)(?:\.\s*(?:Termasuk|Waktu normal|Harga)|$)/);
  const out = [{ label: m ? m[1].trim() : "Harga mulai", price: toNum(p.price) }];
  if (m) m[2].split("|").forEach(s => { const x = s.trim().match(/^(.+?)\s*Rp\s?([\d.]+)/); if (x) out.push({ label: x[1].trim(), price: toNum(x[2].replace(/\./g, "")) }); });
  return out;
}
/* "Waktu normal: 1 hari" / "2-3 hari" / "6 jam" / "1 minggu" -> jam (batas bawah). Kapasitas per hari atau "berlaku" -> kosong */
function kalNormalJam(p) {
  const m = String(p.note || "").match(/Waktu normal:\s*([^.|]+)/); if (!m) return null;
  const t = m[1].toLowerCase(); if (/berlaku|\/|per /.test(t)) return null;
  if (/realtime/.test(t)) return 0;
  if (/hari yang sama/.test(t)) return 12;
  const x = t.match(/(\d+)(?:\s*[-–]\s*\d+)?\s*(jam|hari|minggu|bulan)/); if (!x) return null;
  return toNum(x[1]) * { jam: 1, hari: 24, minggu: 168, bulan: 720 }[x[2]];
}
const kalBrandCat = p => String(p.cat || "").split(" ")[0];
function kalDiffRules(p) {
  const c = kalBrandCat(p);
  return S.prices.filter(x => x.group === "Tambahan kesulitan" && kalBrandCat(x) === c)
    .map(x => { const n = String(x.note || ""); return { id: x.id, name: x.name, pct: toNum((n.match(/\+(\d+)%/) || [])[1]), per: /\bper\b/.test(n), max: toNum((n.match(/\(maks\. \+(\d+)%\)/) || [])[1]) || 100 }; }).filter(x => x.pct);
}
const kalRound = n => n <= 0 ? 0 : n < 10000 ? Math.round(n / 1000) * 1000 : Math.round(n / 5000) * 5000;

function kalHitung() {
  const p = S.prices.find(x => x.id === KAL.pid); if (!p) return null;
  const tiers = kalTiers(p), tier = tiers[KAL.tier] || tiers[0], qty = Math.max(1, toNum(KAL.qty) || 1);
  const rules = kalDiffRules(p), dPct = Math.min(100, rules.reduce((a, r) => a + (r.per ? Math.min(r.max, r.pct * Math.max(0, toNum(KAL.counts[r.id]))) : KAL.diffs.includes(r.id) ? r.pct : 0), 0));
  const normal = KAL.normal === "" ? null : toNum(KAL.normal);
  const t0 = KAL.start ? fromLocal(KAL.start) : Date.now(), t1 = KAL.due ? fromLocal(KAL.due) : 0, sisa = t1 ? (t1 - t0) / 3600e3 : null;
  let rPct = 0, rWhy = "Tanpa deadline: tidak ada tambahan kilat";
  if (KAL.realtime) { rPct = 100; rWhy = "Realtime: +100%"; }
  else if (sisa !== null && sisa <= 0) { rPct = 100; rWhy = "Deadline sudah lewat / sama dengan waktu mulai: +100%"; }
  else if (sisa !== null && normal) { rPct = Math.max(0, Math.min(100, Math.round((1 - sisa / normal) * 100))); rWhy = rPct ? `Sisa ${num(sisa, 1)} jam dari waktu normal ${num(normal)} jam: +${rPct}%` : `Sisa ${num(sisa, 1)} jam, waktu normal ${num(normal)} jam: tidak kilat`; }
  else if (sisa !== null && !normal) { rPct = sisa < 24 ? Math.round((24 - sisa) / 24 * 100) : 0; rWhy = `Waktu normal tidak tercantum, pakai aturan di bawah 24 jam: sisa ${num(sisa, 1)} jam = +${rPct}%`; }
  const dasar = tier.price * qty, kes = dasar * (1 + dPct / 100), kil = kes * (1 + rPct / 100), jasa = kalRound(kil);
  const turn = Math.max(0, toNum(KAL.turnitin)) * TURNITIN_HARIAN, direct = Math.max(0, toNum(KAL.direct));
  return { p, tier, tiers, qty, rules, dPct, rPct, rWhy, normal, sisa, dasar, kes, kil, jasa, turn, direct, total: jasa + turn + direct };
}

function kalBody() {
  const r = kalHitung(), p = r && r.p;
  const svc = p ? `<b>${esc(p.code ? p.code + " · " : "")}${esc(p.name)}</b><span class="sub">${esc(p.cat)}${p.unit ? " · per " + esc(p.unit) : ""}</span>` : `<span class="sub">Belum memilih layanan</span>`;
  return `<div class="kal">
    <div class="kal-svc">${svc}<button class="btn" data-k="pick" type="button">${ic("tag")}${p ? "Ganti Layanan" : "Pilih Layanan"}</button></div>
    ${p ? `<div class="fg" id="kalForm">
      ${r.tiers.length > 1 ? field("Jenjang / Jenis Klien", `<select id="k-tier">${sel(r.tiers.map((t, i) => [String(i), `${t.label} · ${rp(t.price)}`]), String(KAL.tier))}</select>`, "full") : ""}
      ${field(`Jumlah${p.unit ? " (" + esc(p.unit) + ")" : ""}`, `<input id="k-qty" inputmode="numeric" maxlength="4" value="${esc(KAL.qty)}">`)}
      ${field("Waktu Normal (jam)", `<input id="k-normal" inputmode="numeric" maxlength="5" value="${esc(KAL.normal)}" placeholder="dari price list">`)}
      ${field("Mulai Dihitung (DP + bahan lengkap)", `<input id="k-start" type="datetime-local" value="${esc(KAL.start)}">`)}
      ${field("Deadline", `<input id="k-due" type="datetime-local" value="${esc(KAL.due)}">`)}
      <label class="chk full"><input type="checkbox" id="k-rt"${KAL.realtime ? " checked" : ""}> Realtime (dikerjakan saat ujian/acara berlangsung, +100%)</label>
      ${r.rules.length ? `<div class="full"><span class="lbl">Tambahan Kesulitan (total maks. +100%)</span>${r.rules.map(x => x.per ? `<label class="chk"><input data-cnt="${esc(x.id)}" inputmode="numeric" maxlength="2" style="width:3.2em" value="${esc(KAL.counts[x.id] || "")}" placeholder="0"> +${x.pct}% per tambahan (maks. +${x.max}%): ${esc(x.name)}</label>` : `<label class="chk"><input type="checkbox" data-diff="${esc(x.id)}"${KAL.diffs.includes(x.id) ? " checked" : ""}> +${x.pct}% ${esc(x.name)}</label>`).join("")}</div>` : ""}
      ${field("Akun Turnitin (hari, 35rb/hari)", `<input id="k-turn" inputmode="numeric" maxlength="3" value="${esc(KAL.turnitin || "")}" placeholder="0">`)}
      ${field("Biaya Langsung Lain (Rp)", `<input id="k-direct" class="money" inputmode="numeric" maxlength="13" value="${KAL.direct ? money(KAL.direct) : ""}" placeholder="APC, hosting, dll.">`)}
    </div>
    <div id="kalRes">${kalResult(r)}</div>` : `<p class="hint">Pilih layanan dari price list. Harga jenjang, tambahan kesulitan, waktu normal, dan biaya kilat diambil otomatis dari price list.</p>`}
  </div>`;
}
function kalResult(r) {
  if (!r) return "";
  const dp = Math.round(r.total * (S.settings.dpPct || 50) / 100);
  return `<h3 class="sec-h">Versi Internal (rincian)</h3>
    <div class="totals full">
      <div><span>${esc(r.tier.label)} ${rp(r.tier.price)} × ${r.qty}</span><span>${rp(r.dasar)}</span></div>
      <div><span>Tambahan kesulitan +${r.dPct}%${r.dPct >= 100 ? " (maks.)" : ""}</span><span>${rp(r.kes)}</span></div>
      <div><span>${esc(r.rWhy)}</span><span>${rp(r.kil)}</span></div>
      <div><span>Jasa dibulatkan</span><span>${rp(r.jasa)}</span></div>
      ${r.turn ? `<div><span>Akun Turnitin ${toNum(KAL.turnitin)} hari × ${rp(TURNITIN_HARIAN)}</span><span>${rp(r.turn)}</span></div>` : ""}
      ${r.direct ? `<div><span>Biaya langsung lain</span><span>${rp(r.direct)}</span></div>` : ""}
    </div>
    <h3 class="sec-h">Versi Klien</h3>
    <div class="hero">${rp(r.total)}<small>DP ${S.settings.dpPct || 50}%: ${rp(dp)}${r.rPct ? ` · sudah termasuk biaya kilat` : ""}</small></div>
    <div class="row btns"><button class="btn primary" data-k="use" type="button">Pakai di Order</button><button class="btn" data-k="copy" type="button">${ic("copy")}Salin Teks Klien</button></div>`;
}
function kalTeksKlien(r) {
  const dp = Math.round(r.total * (S.settings.dpPct || 50) / 100);
  return [`${r.p.name.toLowerCase()}${r.tiers.length > 1 ? ` (${r.tier.label.toLowerCase()})` : ""}${r.qty > 1 ? ` ${r.qty} ${r.p.unit || "x"}` : ""}`,
    `totalnya ${rp(r.total)} ya kak${r.rPct ? ", udh termasuk biaya kilat krn deadlinenya cepet" : ""}${r.turn ? `, udh termasuk akun turnitin ${toNum(KAL.turnitin)} hari` : ""}`,
    `klo setuju bisa dp dulu ${rp(dp)} (${S.settings.dpPct || 50}%), sisanya pas hasil udh jadi`].join("\n\n");
}
function kalRead() {
  if (!$("#kalForm")) return;
  KAL.tier = $("#k-tier") ? toNum($("#k-tier").value) : 0; KAL.qty = $("#k-qty").value; KAL.normal = $("#k-normal").value.trim();
  KAL.start = $("#k-start").value; KAL.due = $("#k-due").value; KAL.realtime = $("#k-rt").checked;
  KAL.diffs = $$("[data-diff]").filter(x => x.checked).map(x => x.dataset.diff);
  KAL.counts = Object.fromEntries($$("[data-cnt]").map(x => [x.dataset.cnt, toNum(x.value)]));
  KAL.turnitin = toNum($("#k-turn").value); KAL.direct = toNum($("#k-direct").value);
}
function kalSetService(p) {
  KAL.pid = p.id; KAL.tier = 0; KAL.qty = 1; KAL.diffs = []; KAL.counts = {}; KAL.realtime = false;
  const n = kalNormalJam(p); KAL.normal = n === null ? "" : String(n); if (n === 0) KAL.realtime = true;
}
/* dibuka dari form order: deadline form dipakai sebagai deadline kalkulator */
function openKalkulator() {
  const dl = $("#f-dtype") && $("#f-dtype").value === "exact" ? $("#f-deadline").value : $("#f-dto") && $("#f-dto").value ? $("#f-dto").value + "T23:59" : "";
  if (dl) KAL.due = dl; if (!KAL.start) KAL.start = toLocal(Date.now());
  openSheet("Kalkulator Harga", kalBody(), e => {
    const k = e.target.closest("[data-k]")?.dataset.k; if (!k) return;
    if (k === "pick") return pickPrice(p => { if (!p.price) { toast("Pilih layanan yang punya harga, bukan ketentuan"); return setTimeout(openKalkulator, 50); } kalSetService(p); setTimeout(openKalkulator, 50); }, "Layanan dipilih");
    const r = kalHitung(); if (!r) return;
    if (k === "copy") return copyText(kalTeksKlien(r), "Teks untuk klien disalin");
    if (k === "use") {
      const nm = `${r.p.code ? r.p.code + " " : ""}${r.p.name}${r.tiers.length > 1 ? ` (${r.tier.label})` : ""}${r.qty > 1 ? `, ${r.qty} ${r.p.unit || "x"}` : ""}${r.rPct ? ", kilat" : ""}`;
      addLine({ name: nm, qty: 1, price: r.jasa, priceId: r.p.id });
      if (r.turn) addLine({ name: `Akun Turnitin ${toNum(KAL.turnitin)} hari (12x cek/hari)`, qty: 1, price: r.turn });
      if (r.direct) addLine({ name: "Biaya langsung (APC/hosting/lainnya)", qty: 1, price: r.direct });
      fillBrand(r.p);
      if (KAL.due && $("#f-dtype")) { $("#f-dtype").value = "exact"; $("#f-deadline").value = KAL.due; syncDue(); }
      const memo = $("#f-memo"), rinci = `[Kalkulator ${fmtShort(Date.now())}] ${r.tier.label} ${rp(r.tier.price)} x ${r.qty} = ${rp(r.dasar)}; kesulitan +${r.dPct}%; kilat +${r.rPct}%; jasa ${rp(r.jasa)}${r.turn ? `; Turnitin ${rp(r.turn)}` : ""}${r.direct ? `; biaya langsung ${rp(r.direct)}` : ""}; total ${rp(r.total)}`;
      if (memo) memo.value = (memo.value.trim() ? memo.value.trim() + "\n" : "") + rinci;
      $("#formCol")?.dispatchEvent(new Event("input"));
      closeSheet(); toast("Harga dari kalkulator dimasukkan ke order"); return;
    }
  }, { wide: true });
  const sb = $("#sheet .sb");
  sb.addEventListener("input", e => { if (e.target.closest("#kalForm")) { kalRead(); $("#kalRes").innerHTML = kalResult(kalHitung()); } });
  sb.addEventListener("change", e => { if (e.target.id === "k-tier" || e.target.dataset.diff || e.target.id === "k-rt") { kalRead(); $("#kalRes").innerHTML = kalResult(kalHitung()); } });
}
/* petunjuk biaya kilat di form order: deadline < 24 jam dari sekarang */
function rushHint() {
  const h = $("#rushHint"); if (!h) return;
  const t = $("#f-dtype").value, v = t === "exact" ? $("#f-deadline").value : ($("#f-dto").value ? $("#f-dto").value + "T23:59" : "");
  const jam = v ? (fromLocal(v) - Date.now()) / 3600e3 : null;
  if (jam === null || jam >= 24 || FORM?.mode !== "new") { h.hidden = true; return; }
  const pct = jam <= 0 ? 100 : Math.round((24 - jam) / 24 * 100);
  h.hidden = false; h.innerHTML = `<b>Deadline ${jam <= 0 ? "sudah lewat" : num(jam, 1) + " jam lagi"}.</b> Kena biaya kilat sekitar +${pct}% (12 jam = +50%). Hitung pastinya di <button class="linkbtn" type="button" data-kal>Kalkulator Harga</button>.`;
}
