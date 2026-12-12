const $ = (s) => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Projects: [name, link, type, screenshot in img/thumbs]
const sites = [
  ["RG Hospitals","https://www.rghospitals.com/","crm","rghospitals"],
  ["Protense","https://protense.in/","shop","protense"],
  ["Badami Sweets","https://badamisweets.in/","shop","badami"],
  ["Decade of Design","https://www.decadeofdesign.in/","shop","dod"],
  ["Birbal","http://139.59.91.109/projects/birbal/public/","shop","birbal"],
  ["Motherland Hospital","https://motherlandhospital.com/","info","motherland"],
  ["Ayka Medical","https://aykamedical.com/","info","ayka"],
  ["Arora Neuro","https://aroraneuro.com/","info","anc"],
  ["Kuka Diagnostics","https://kukadiagnostics.com/","info","kuka"],
  ["Tollanis","https://tollanis.com/","info","tollanis"],
  ["IRHPL","https://irhpl.com/","info","irhpl"],
  ["Toalt","https://toalt.in/","info","toalt"],
  ["Polo Elevators","https://www.poloelevators.com/","info","polo"],
  ["Resotica Heights","https://resoticaheights.com/","info","resotica"],
  ["Almorix","https://almorix.com/","info","almorix"],
  ["OneCX","https://onecx.in/","info","onecx"],
  ["Blingbirds","http://139.59.91.109/projects/blingbird/public/","info","blingbirds"],
  ["Synnect Global","http://24.199.113.101/projects/synnectglobal/","info","snyect"],
  ["Scottish High School","https://scottishhighdxp.com/","",""],
  ["Give Me Trees","https://givemetrees.org/","",""],
  ["Karyaaa","https://karyaaa.com/","",""],
];
const labels = { crm: "Website and admin CRM", shop: "E-commerce", info: "Informative website", "": "Client website" };
function renderSites(filter) {
  $("#sites").innerHTML = sites
    .filter(([, , t]) => filter === "all" || t === filter)
    .map(([n, url, t, img], i) => `<li style="animation-delay:${i * 30}ms">
      <a href="${url}" target="_blank" rel="noopener">
        <div class="shot">${img ? `<img src="img/thumbs/${img}.webp" alt="${n} website" loading="lazy">` : `<span>${n}</span>`}</div>
        <b>${n}</b><small>${labels[t]}</small>
      </a>
      <div class="share">
        <button data-copy="${url}">Copy link</button>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook</a>
        <a href="https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">X</a>
      </div></li>`)
    .join("");
}
renderSites("all");
$("#sites").addEventListener("click", async (e) => {
  const url = e.target.dataset.copy;
  if (!url) return;
  try { await navigator.clipboard.writeText(url); e.target.textContent = "Copied"; }
  catch { prompt("Copy this link", url); }
});
document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  renderSites(b.dataset.f);
}));

// Skill marquee (list repeated twice for a seamless loop)
const tech = ["PHP 8","Laravel","CodeIgniter","MySQL","React.js","Next.js","Node.js","REST API","Google Cloud","Linux"];
$(".marquee div").innerHTML = [...tech, ...tech].map((t) => `<span>${t}</span>`).join("");

// Scroll progress and timeline fill
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  const r = $(".timeline").getBoundingClientRect();
  $(".timeline").style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height)));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Pergola drawing and number counters start when visible
function count(el) {
  const end = +el.dataset.count, start = performance.now();
  (function tick(now) {
    const p = Math.min(1, Math.max(0, (now - start) / 1400));
    el.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  if (e.target.dataset.count && !calm) count(e.target);
  seen.unobserve(e.target);
}), { threshold: 0.4 });
document.querySelectorAll(".feature, [data-count]").forEach((el) => seen.observe(el));

// Pause motion
$(".pause").addEventListener("click", (e) => {
  const paused = document.body.classList.toggle("paused");
  const svg = $(".machine svg");
  paused ? svg.pauseAnimations() : svg.unpauseAnimations();
  e.target.textContent = paused ? "Play motion" : "Pause motion";
  e.target.setAttribute("aria-pressed", paused);
});
if (calm) $(".machine svg").pauseAnimations();

// Mobile menu
const menu = $(".menu"), links = $("#links");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", links.classList.toggle("open")));
links.addEventListener("click", () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); });

$("#copy").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText("akshay.tamrakar.se@gmail.com");
    e.target.textContent = "Email address copied";
  } catch {
    e.target.textContent = "akshay.tamrakar.se@gmail.com";
  }
});
$("#year").textContent = new Date().getFullYear();

// Skills as chips
document.querySelectorAll(".skills dd").forEach((dd) => {
  dd.innerHTML = dd.textContent.split(/,\s*(?![^(]*\))/).map((t) => `<span>${t}</span>`).join("");
});
