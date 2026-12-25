const REPO="harvey-moeid/animation-render-studio";
async function main(){
  const cfg=await (await fetch("configs/compositions.json")).json();
  const comp=document.getElementById("composition"),q=document.getElementById("quality"),
        fps=document.getElementById("fps"),desc=document.getElementById("desc");
  for(const c of cfg.compositions){const o=document.createElement("option");o.value=c.id;o.textContent=c.label;comp.append(o);}
  for(const v of cfg.qualities){const o=document.createElement("option");o.value=v;o.textContent=v;q.append(o);}
  for(const v of cfg.fps){const o=document.createElement("option");o.value=v;o.textContent=v+" fps";fps.append(o);}
  q.value=cfg.defaults.quality;fps.value=String(cfg.defaults.fps);
  const sync=()=>{desc.textContent=(cfg.compositions.find(c=>c.id===comp.value)||{}).description||"";};
  comp.onchange=sync;sync();
  document.getElementById("go").onclick=()=>{
    const note=document.getElementById("note").value.trim();
    const p=new URLSearchParams({template:"render.yml",
      title:"Render "+comp.value+(note?" — "+note:""),
      composition:comp.value,quality:q.value,fps:fps.value,note});
    location.href="https://github.com/"+REPO+"/issues/new?"+p;
  };
}
main();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
