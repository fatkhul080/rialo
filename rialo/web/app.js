const bannerEl = document.getElementById("banner");
const colorEl  = document.getElementById("color");
const copyBtn  = document.getElementById("copy");
const dlBtn    = document.getElementById("download");

// load default
loadBanner(1);

document.querySelectorAll(".menu button").forEach(btn=>{
  btn.addEventListener("click", ()=> loadBanner(btn.dataset.id));
});

colorEl.addEventListener("input", (e)=>{
  const c = e.target.value || "#00ff55";
  document.documentElement.style.setProperty("--accent", c);
});

copyBtn.addEventListener("click", async ()=>{
  try{
    await navigator.clipboard.writeText(bannerEl.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(()=> copyBtn.textContent="Copy", 1200);
  }catch{
    alert("Copy gagal. Select manual lalu Ctrl/Cmd+C.");
  }
});

dlBtn.addEventListener("click", ()=>{
  const blob = new Blob([bannerEl.textContent], {type:"text/plain;charset=utf-8"});
  const url  = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "rialo-ascii.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

async function loadBanner(id){
  const path = `./ascii/rialo${id}.txt`;
  try{
    const res = await fetch(path, {cache:"no-store"});
    if(!res.ok) throw new Error(res.statusText);
    const txt = await res.text();
    bannerEl.textContent = txt.replace(/\r\n/g, "\n").trimEnd();
    bannerEl.focus();
  }catch(e){
    bannerEl.textContent = `Gagal memuat ${path}\n${e.message}`;
  }
}
