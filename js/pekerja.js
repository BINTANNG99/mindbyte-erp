/* MINDBYTE Order System: pilih pekerja di order baru, manual atau otomatis.
   Pekerja punya code (HQ-01 / PRX-01 / TCH-01) dan division (HQ / Praxis / Techno).
   Otomatis = pekerja aktif di divisi yang sama dengan brand order, beban order aktif paling sedikit,
   dan belum mencapai batas order aktif (Pengaturan > Pekerja, default 3). Seri: yang paling lama tidak dapat order.
   Nama pekerja di dokumen klien diatur di Pengaturan (default: tidak ditampilkan). Teks di file ini langsung Bahasa Indonesia. */
"use strict";
const WK_DIV = { hq: "HQ", praxis: "Praxis", techno: "Techno" };
function workerDiv(w) {
  const d = String(w.division || "").toLowerCase();
  if (WK_DIV[d]) return d;
  const c = String(w.code || "").toUpperCase();
  return c.startsWith("HQ") ? "hq" : c.startsWith("PRX") || c.startsWith("PX") ? "praxis" : c.startsWith("TCH") || c.startsWith("TC") ? "techno" : "";
}
const workerLabel = w => w ? `${w.code ? w.code + " · " : ""}${w.name}` : "-";
const workerMax = () => Math.max(1, toNum(S.settings.workerMax) || 3);
const workerLoad = w => S.orders.filter(o => o.assign?.workerId === w.id && isActive(o)).length;
const workerLast = w => Math.max(0, ...S.orders.filter(o => o.assign?.workerId === w.id).map(o => o.createdAt || 0));
const workerSort = (a, b) => String(a.code || a.name).localeCompare(String(b.code || b.name), "id", { numeric: true });
/* pekerja yang masih ready untuk brand ini; kosong jika semua penuh */
function readyWorkers(brand) {
  const div = WK_DIV[brand] ? brand : "";
  return S.workers.filter(w => w.active !== false && (!div || workerDiv(w) === div))
    .map(w => ({ w, load: workerLoad(w), last: workerLast(w) })).filter(x => x.load < workerMax())
    .sort((a, b) => a.load - b.load || a.last - b.last || workerSort(a.w, b.w));
}
const autoWorker = brand => (readyWorkers(brand)[0] || {}).w || null;

/* panel di form order baru */
function workerFormPanel() {
  if (!S.workers.length) return "";
  const groups = ["hq", "praxis", "techno", ""].map(d => [d, S.workers.filter(w => w.active !== false && workerDiv(w) === d).sort(workerSort)]).filter(([, L]) => L.length);
  const opts = groups.map(([d, L]) => `<optgroup label="${esc(WK_DIV[d] || "Lainnya")}">${L.map(w => { const n = workerLoad(w); return `<option value="${esc(w.id)}">${esc(workerLabel(w))} · ${n ? n + " aktif" : "kosong"}${n >= workerMax() ? " (penuh)" : ""}</option>`; }).join("")}</optgroup>`).join("");
  return panel("Pekerja", `<div class="fg">
    ${field("Pekerja", `<select id="f-worker"><option value="auto">Otomatis (pilih yang ready)</option><option value="">Belum ditentukan</option>${opts}</select>`, "full")}
    ${field("Fee Pekerja (Rp)", `<input id="f-wfee" class="money" inputmode="numeric" maxlength="13" placeholder="0">`)}
  </div><p class="hint" id="wkHint"></p>`);
}
function formBrand() { const b = $("#f-brand")?.value; if (b) return b; const o = readForm(); return brandOf(o); }
function workerHint() {
  const h = $("#wkHint"), s = $("#f-worker"); if (!h || !s) return;
  if (s.value === "auto") { const b = formBrand(), w = autoWorker(b);
    h.innerHTML = w ? `Otomatis akan memilih <b>${esc(workerLabel(w))}</b> (${workerLoad(w)} order aktif, divisi ${esc(WK_DIV[workerDiv(w)] || "-")}).` : `Tidak ada pekerja ${esc(WK_DIV[b] || "")} yang ready (semua sudah ${workerMax()} order aktif). Order disimpan tanpa pekerja.`; }
  else if (s.value) { const w = workerById(s.value), n = workerLoad(w); h.textContent = n >= workerMax() ? `${workerLabel(w)} sudah ${n} order aktif (batas ${workerMax()}).` : ""; }
  else h.textContent = "";
}
/* dipanggil saat order baru disimpan */
function workerForNew(rec) {
  const s = $("#f-worker"); if (!s || !s.value) return null;
  const w = s.value === "auto" ? autoWorker(rec.brand || brandOf(rec)) : workerById(s.value);
  return w ? { workerId: w.id, fee: toNum($("#f-wfee").value) } : null;
}
/* baris pekerja di dokumen klien, sesuai Pengaturan */
function docWorkerText(o) {
  const mode = S.settings.workerOnDoc || "none", w = workerById(o.assign?.workerId);
  if (!w || mode === "none") return "";
  return mode === "code" ? (w.code || "") : workerLabel(w);
}
