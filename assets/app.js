const REPO="harvey-moeid/animation-render-studio";
const NOTE_TERLARANG=/[`$;|&<>\\\n\r]/;
async function main(){
  const go=document.getElementById("go"),desc=document.getElementById("desc");
  let cfg;
  try{ cfg=await (await fetch("configs/compositions.json")).json(); }
  catch{ desc.textContent="Konfigurasi studio gagal dimuat. Periksa koneksi lalu muat ulang."; go.disabled=true; return; }
  if(!Array.isArray(cfg.compositions)||!cfg.compositions.length){ desc.textContent="Daftar komposisi kosong."; go.disabled=true; return; }
  const comp=document.getElementById("composition"),q=document.getElementById("quality"),
        fps=document.getElementById("fps"),noteEl=document.getElementById("note");
  for(const c of cfg.compositions){const o=document.createElement("option");o.value=c.id;o.textContent=c.label;comp.append(o);}
  for(const v of cfg.qualities){const o=document.createElement("option");o.value=v;o.textContent=v;q.append(o);}
  for(const v of cfg.fps){const o=document.createElement("option");o.value=v;o.textContent=v+" fps";fps.append(o);}
  q.value=cfg.defaults.quality;fps.value=String(cfg.defaults.fps);
  const sync=()=>{desc.textContent=(cfg.compositions.find(c=>c.id===comp.value)||{}).description||"";};
  comp.onchange=sync;sync();
  go.onclick=()=>{
    const note=noteEl.value.trim().slice(0,120);
    if(NOTE_TERLARANG.test(note)){desc.textContent="Catatan mengandung karakter tidak diizinkan (` $ ; | & < > \\). Hapus lalu coba lagi.";return;}
    go.disabled=true;
    const p=new URLSearchParams({template:"render.yml",
      title:"Render "+comp.value+(note?" — "+note:""),
      composition:comp.value,quality:q.value,fps:fps.value,note});
    location.href="https://github.com/"+REPO+"/issues/new?"+p;
  };
}
main();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
