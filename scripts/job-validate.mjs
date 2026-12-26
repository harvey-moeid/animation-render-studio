// Validasi job render Phase 2 — tanpa eksekusi kode dari input.
export const COMPOSITIONS=["Phase0","Phase1","Phase1Wow","DesaPreview","EpisodeRumahWow","EpisodeDesaWow","EpisodeKamarAnakWow","EpisodeDapurWow","EpisodeTerasWow","EpisodeKamarOrtuWow","EpisodeSekolahWow","EpisodeHalamanSekolahWow","EpisodeRumahNenekWow","EpisodeMobilPantaiWow","EpisodePantaiWow","EpisodeBalkonWow"];
export const QUALITIES=["draft","standard","high"];
export const FPS=[30]; // komposisi terdaftar 30fps; fps lain ditolak, bukan diam-diam diabaikan
export const STATES=["SUBMITTED","VALIDATING","REJECTED","QUEUED","RENDERING","COMPLETED","FAILED","CANCEL_REQUESTED","CANCELLED"];
export function validateJob(j){
 const e=[];
 if(!j||typeof j!=="object"||Array.isArray(j)) return {ok:false,errors:["job bukan objek"]};
 for(const k of Object.keys(j)) if(!["composition","quality","fps","note","jobId","issueNumber","author"].includes(k)) e.push("field tidak diizinkan: "+k);
 if(!COMPOSITIONS.includes(j.composition)) e.push("composition tidak di allowlist");
 if(!QUALITIES.includes(j.quality)) e.push("quality tidak valid");
 if(!FPS.includes(Number(j.fps))) e.push("fps tidak valid");
 if(j.note!==undefined && (typeof j.note!=="string"||j.note.length>120||/[`$;|&<>\\\n\r]/.test(j.note))) e.push("note tidak aman/terlalu panjang");
 if(j.jobId!==undefined && !/^(job|manual)-\d+$/.test(j.jobId)) e.push("jobId tidak valid");
 if(j.issueNumber!==undefined && (!Number.isInteger(j.issueNumber)||j.issueNumber<1)) e.push("issueNumber tidak valid");
 if(j.author!==undefined && !/^[A-Za-z0-9-]{1,39}$/.test(j.author)) e.push("author tidak valid");
 return {ok:e.length===0,errors:e};
}
export function jobIdFor(issueNumber){ return "job-"+issueNumber; } // idempotency: 1 issue = 1 job, edit issue tidak render ulang
export function parseIssueForm(body){
 const get=(label)=>{const m=String(body||"").match(new RegExp("### "+label+"\\s*\\n+([^\\n#]+)"));return m?m[1].trim():"";};
 return {composition:get("Komposisi"),quality:get("Kualitas"),fps:Number(get("FPS")),note:get("Catatan \(opsional\)")==="_No response_"?"":get("Catatan \(opsional\)")};
}
