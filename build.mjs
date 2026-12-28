import { mkdirSync, writeFileSync, cpSync, rmSync, readdirSync, readFileSync } from 'node:fs';
const KIT = 'https://use.typekit.net/wlj7qhm.css', S = 'https://studi-oh.co/';
const logo = readFileSync('src/logo.svg', 'utf8').replace('<svg ', '<svg aria-hidden="true" ');
const nav = `<nav aria-label="Main"><a class="logo" href="/" aria-label="studioh! home">${logo}</a><div><a href="/">Work</a><a href="${S}about">About</a><a href="mailto:hello@studi-oh.co">Contact</a><a href="https://www.instagram.com/_studi.oh/">Follow</a></div></nav>`;
const head = (title, desc) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="preload" href="/fonts/optician-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${KIT}"><link rel="stylesheet" href="/style.css"><script>document.documentElement.classList.add('js')</script></head>`;
// Homepage names, in order. No url yet = shown as plain text. img appears while hovering.
const brands = [
  { name: 'Taberna Meia Porta', url: S + 'work', img: S + 'images/mp-july-26.webp' },
  { name: 'Wild Tables', url: S + 'work', img: S + 'images/DSCF9339-1.jpg', p: '50% 62%' },
  { name: 'Copo de Mar' },
  { name: 'Mellow' },
  { name: 'Almadrava', url: S + 'work', img: S + 'images/almadrava-62.jpg' },
  { name: 'A Tavola', url: '/work/a-tavola/', img: 'https://cdn.prod.website-files.com/697a3f6070575691fa3f4bad/697ba038307ab54faa7cc096_atavola-003.jpg' },
  { name: 'Upapi', url: S + 'work', img: S + 'images/DSCF3428.webp' },
];
const home = () => `${head('studioh! | Identities for food and wine brands', 'studioh! creates magnetic identities for food and wine brands.')}<body class="home">
<img class="bg" src="/images/home.webp" alt="Two people sharing ramen, pork belly and small dishes at a marble table" fetchpriority="high">
<div id="swap" aria-hidden="true"></div>
${nav}<main><h1 class="sr">studioh! Identities for food and wine brands</h1>
<ul class="names">${brands.map((b, i) => `<li>${b.url ? `<a href="${b.url}"${b.img ? ` data-img="${b.img}"` : ''}${b.p ? ` data-p="${b.p}"` : ''}>${b.name}</a>` : `<span>${b.name}</span>`}${i < brands.length - 1 ? '<i aria-hidden="true"> /</i>' : ''}</li>`).join(' ')}</ul></main>
<script>
if(matchMedia('(hover:hover)').matches)addEventListener('load',()=>{const s=document.getElementById('swap');document.querySelectorAll('[data-img]').forEach(a=>{const i=new Image;i.src=a.dataset.img;i.alt='';if(a.dataset.p)i.style.objectPosition=a.dataset.p;s.append(i);const on=()=>i.classList.add('on'),off=()=>i.classList.remove('on');a.onmouseenter=a.onfocus=on;a.onmouseleave=a.onblur=off})});
</script></body></html>`;
const media = x => `<div class="m" style="--r:${x.r}${x.p ? `;--p:${x.p}` : ''}">` + (x.video
  ? `<video src="${x.video}" aria-label="${x.alt}" muted loop playsinline preload="metadata"></video>`
  : `<img src="${x.img}" alt="${x.alt}" ${x.first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`) + '</div>';
const cell = (x, small) => x.img || x.video
  ? `<figure${small ? ' class="s"' : ''} style="--c:${x.c}">${media(x)}${x.text ? `<p>${x.text}</p>` : ''}</figure>`
  : `<p class="t" style="--c:${x.c}">${x.text}</p>`;
const info = p => `<div class="row info"><h1 style="--c:1/5">${p.title}</h1>
<ul class="l soft" style="--c:5/7">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
<div style="--c:7/11">${p.intro.map(t => `<p>${t}</p>`).join('')}</div>
<ul class="l" style="--c:11/13">${p.credits.map(([a, b]) => `<li><span class="soft">${a}</span><br>${b}</li>`).join('')}</ul></div>`;
const row = p => r => r === 'info' ? info(p) : `<div class="row">${r.map(x => cell(x, r.filter(y => y.img && !y.text).length > 1)).join('')}</div>`;
const more = [['Almadrava', 'almadrava-62.jpg'], ['Upapi', 'DSCF3428.webp']];
const page = p => `${head(p.title + ' | studioh!', p.intro[0])}<body>
${nav}
<main>${p.rows.map(row(p)).join('\n')}</main>
<section class="more" id="more"><h2 class="l soft">More projects</h2><div class="row">${more.map(([t, i], n) => `<a href="${S}work" style="--c:${n ? '7/13' : '1/7'}"><h3>${t}</h3>${media({ img: S + 'images/' + i, alt: '', r: '3/2' })}</a>`).join('')}</div></section>
<footer id="contact"><h2>Magnetic identities for food and wine brands</h2><div class="row"><p style="--c:1/7">Built to stop people on the street and on the scroll.</p><p style="--c:7/10"><a href="mailto:hello@studi-oh.co">hello@studi-oh.co</a></p><p style="--c:10/13"><a href="https://www.instagram.com/_studi.oh/">Instagram</a><br><a href="#">Back to top</a></p></div></footer>
<script>
document.querySelectorAll('.m img').forEach(i=>{const f=()=>i.classList.add('ok');i.complete?f():(i.onload=i.onerror=f)});
const n=document.querySelector('nav');let y=0;addEventListener('scroll',()=>{n.classList.toggle('up',scrollY>y&&scrollY>120);y=scrollY},{passive:true});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('video').forEach(v=>{if(calm){v.controls=true;return}new IntersectionObserver(e=>e.at(-1).isIntersecting?v.play().catch(()=>v.controls=true):v.pause()).observe(v)});
</script></body></html>`;
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist'); cpSync('src', 'dist', { recursive: true });
for (const f of readdirSync('projects')) { const p = (await import('./projects/' + f)).default; mkdirSync(`dist/work/${p.slug}`, { recursive: true }); writeFileSync(`dist/work/${p.slug}/index.html`, page(p)); }
writeFileSync('dist/index.html', home());
writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex\n');
