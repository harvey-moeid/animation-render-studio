import {validateJob,parseIssueForm,jobIdFor} from "./job-validate.mjs";
const cases=[
 ["valid",validateJob({composition:"Phase1",quality:"standard",fps:30,note:"episode 1"}).ok,true],
 ["komposisi injeksi ditolak",validateJob({composition:"Phase1; rm -rf",quality:"standard",fps:30}).ok,false],
 ["field bebas ditolak",validateJob({composition:"Phase1",quality:"standard",fps:30,script:"x"}).ok,false],
 ["note shell ditolak",validateJob({composition:"Phase1",quality:"standard",fps:30,note:"$(curl x)"}).ok,false],
 ["fps liar ditolak",validateJob({composition:"Phase1",quality:"standard",fps:60}).ok,false],
 ["parse form",parseIssueForm("### Komposisi\n\nPhase1\n\n### Kualitas\n\nstandard\n\n### FPS\n\n30\n\n### Catatan (opsional)\n\nepisode 1").composition,"Phase1"],
 ["parse catatan",parseIssueForm("### Catatan (opsional)\n\nepisode 1").note,"episode 1"],
 ["idempotency stabil",jobIdFor(7)===jobIdFor(7)&&jobIdFor(7)!=="job-8",true],
];
let fail=0; for(const [n,got,want] of cases){const ok=got===want; if(!ok)fail++; console.log((ok?"PASS":"FAIL")+" "+n);}
process.exit(fail?1:0);
