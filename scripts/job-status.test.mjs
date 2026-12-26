import {labelPlan, ghCommands} from "./job-status.mjs";
const cases=[
 ["COMPLETED hapus queued+rendering, tutup",labelPlan("COMPLETED").remove.includes("queued")&&labelPlan("COMPLETED").close],
 ["FAILED pasang failed, tutup",labelPlan("FAILED").add[0]==="failed"&&labelPlan("FAILED").close],
 ["QUEUED tidak menutup",!labelPlan("QUEUED").close],
 ["perintah bersih-bersih issue 11",ghCommands({issue:11,state:"COMPLETED",jobId:"job-11"}).some(c=>c.includes("gh issue close 11"))],
];
let fail=0; for(const [n,ok] of cases){if(!ok)fail++;console.log((ok?"PASS ":"FAIL ")+n);}
process.exit(fail?1:0);
