// Rencana label/status issue render Phase 2 — murni, tanpa eksekusi.
// Dipakai untuk membersihkan issue lama yang labelnya tertinggal (mis. masih
// `queued` padahal COMPLETED/FAILED) dan sebagai acuan workflow final:
// workflow menjalankan perintah yang sama persis lewat gh di runner.
export const JOB_STATES = ["QUEUED", "RENDERING", "COMPLETED", "FAILED", "REJECTED"];
const LABEL = {QUEUED: "queued", RENDERING: "rendering", COMPLETED: "completed", FAILED: "failed", REJECTED: "rejected"};
const REMOVE = {
  QUEUED: ["rejected", "completed", "failed"],
  RENDERING: ["queued"],
  COMPLETED: ["queued", "rendering", "failed", "rejected"],
  FAILED: ["queued", "rendering", "completed"],
  REJECTED: ["queued", "rendering", "completed", "failed"],
};
const CLOSE = {QUEUED: false, RENDERING: false, COMPLETED: true, FAILED: true, REJECTED: true};
export function labelPlan(state) {
  if (!JOB_STATES.includes(state)) throw new Error("state tidak dikenal: " + state);
  return {add: [LABEL[state]], remove: [...REMOVE[state]], close: CLOSE[state]};
}
export function statusComment(state, {jobId = "", composition = ""} = {}) {
  if (!/^(job|manual)-\d+$/.test(jobId)) throw new Error("jobId tidak valid: " + jobId);
  if (state === "COMPLETED")
    return `COMPLETED: MP4 https://github.com/harvey-moeid/animation-render/releases/tag/${jobId}`;
  if (state === "FAILED")
    return `FAILED: render gagal, cek log Actions repo universe (job ${jobId}). Tidak ada MP4 diterbitkan.`;
  if (state === "QUEUED") return `QUEUED: job ${jobId} (${composition}) masuk antrean render.`;
  if (state === "RENDERING") return `RENDERING: job ${jobId} (${composition}) sedang dirender.`;
  if (state === "REJECTED") return `REJECTED: job ${jobId} tidak valid / di luar allowlist.`;
  throw new Error("state tidak dikenal: " + state);
}
// Perintah gh siap jalankan manual (oleh pemilik repo) untuk menyelaraskan
// label + penutupan issue dengan state akhir. Semua nilai tervalidasi pola.
export function ghCommands({issue, state, jobId, composition = "", repo = "harvey-moeid/animation-render-studio"}) {
  if (!Number.isInteger(issue) || issue < 1) throw new Error("issue harus bilangan bulat > 0");
  if (!/^[A-Za-z0-9-]+\/[A-Za-z0-9-]+$/.test(repo)) throw new Error("repo tidak valid");
  const plan = labelPlan(state);
  const cmds = [];
  for (const l of [...plan.add, ...plan.remove])
    cmds.push(`gh label create ${l} --repo ${repo} --force`);
  cmds.push(`gh issue comment ${issue} --repo ${repo} --body "${statusComment(state, {jobId, composition})}"`);
  cmds.push(`gh issue edit ${issue} --repo ${repo} --add-label ${plan.add.join(",")} --remove-label ${plan.remove.join(",")}`);
  if (plan.close) cmds.push(`gh issue close ${issue} --repo ${repo}`);
  return cmds;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const a = {};
  for (let i = 2; i < process.argv.length; i += 2) a[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
  try {
    console.log(ghCommands({issue: Number(a.issue), state: a.state, jobId: a.job, composition: a.composition || ""}).join("\n"));
  } catch (e) {
    console.error("FAIL " + e.message + "\nPakai: node scripts/job-status.mjs --issue 9 --state COMPLETED --job job-9");
    process.exit(1);
  }
}
