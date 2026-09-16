#!/usr/bin/env node
import {writeFile} from "node:fs/promises";

const routes = [
  ["home", "Home"], ["services", "Services"], ["work", "Work"],
  ["work--future-transportation", "Future Transportation case study"],
  ["capabilities", "Capabilities"], ["about", "About"], ["contact", "Contact"],
  ["privacy", "Privacy"], ["accessibility", "Accessibility"],
];
const sizes = ["1440x900", "1280x800", "1024x768", "768x1024", "430x932", "390x844", "360x800"];
const html = `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Future Software — refinement review</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:24px;background:#f5f2eb;color:#21201c;font:15px/1.5 system-ui,sans-serif}h1{font-size:24px;margin:0 0 6px}p{margin:0 0 20px;color:#5e594f}label{display:inline-flex;align-items:center;gap:8px;margin:0 20px 20px 0}select{font:inherit;padding:8px;border:1px solid #827b6e;background:#fff}main{display:grid;grid-template-columns:1fr 1fr;gap:24px}figure{margin:0;min-width:0}figcaption{font-weight:600;margin-bottom:10px}img{width:100%;height:auto;display:block;border:1px solid #c8c1b5}a{color:inherit}:focus-visible{outline:2px solid #3852b7;outline-offset:3px}@media(max-width:700px){main{grid-template-columns:1fr}}
</style>
<h1>Future Software refinement review</h1>
<p>Local production builds before and after refinement. Choose a route and viewport; select an image to inspect its original size.</p>
<label>Route <select id="route">${routes.map(([value, title]) => `<option value="${value}">${title}</option>`).join("")}</select></label>
<label>Viewport <select id="size">${sizes.map(value => `<option>${value}</option>`).join("")}</select></label>
<label><input id="full" type="checkbox"> Full page (1440px and 390px)</label>
<main><figure><figcaption>Before</figcaption><a id="before-link" target="_blank" rel="noopener"><img id="before" alt="Baseline page screenshot"></a></figure><figure><figcaption>After</figcaption><a id="after-link" target="_blank" rel="noopener"><img id="after" alt="Refined page screenshot"></a></figure></main>
<script>
const route=document.getElementById('route'),size=document.getElementById('size'),full=document.getElementById('full');
function render(){const allowed=size.value.startsWith('1440')||size.value.startsWith('390');full.disabled=!allowed;const name=size.value+(allowed&&full.checked?'-full':'')+'.png';for(const [id,folder]of[['before','baseline-local'],['after','final-local']]){const src=folder+'/'+route.value+'/'+name;document.getElementById(id).src=src;document.getElementById(id+'-link').href=src;}}
for(const control of[route,size,full])control.addEventListener('change',render);render();
</script></html>`;
await writeFile(".audit/refine/index.html", html);
console.log("Saved .audit/refine/index.html");
