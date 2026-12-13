// Static, dependency-free pages: no analytics, cookies or runtime JavaScript.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const copy=JSON.parse(await readFile(new URL('./copy.json',import.meta.url),'utf8'));
const root=fileURLToPath(new URL('../public/',import.meta.url));
const email='ali.ozkul@icloud.com';
const origin='https://aozkul.github.io/UFFF/';
const appStoreURL='https://apps.apple.com/app/id6810970852';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const folder=(l,k='home')=>`${l==='tr'?'':l+'/'}${k==='home'?'':k+'/'}`;
const relative=(from,to)=>(path.posix.relative(from||'.',to||'.')||'.')+'/';
function render(lang,kind){
 const t=copy[lang],dir=folder(lang,kind),to=(l,k)=>relative(dir,folder(l,k)),assets=path.posix.relative(dir||'.','assets')+'/';
 const title=kind==='home'?t.title:`${kind==='support'?t.supportLink:t.privacyLink} — UFFF`;
 const description=kind==='home'?t.description:kind==='support'?t.supportDescription:t.privacyDescription;
 const languages=Object.entries(copy).map(([l,x])=>`<a href="${to(l,kind)}" lang="${l}" hreflang="${l}" aria-label="${x.name}"${l===lang?' aria-current="true"':''}>${l.toUpperCase()}</a>`).join('');
 const nav=['home','support','privacy'].map((k,i)=>`<a href="${to(lang,k)}"${k===kind?' aria-current="page"':''}>${t.nav[i]}</a>`).join('');
 const shot=(name,alt,eager=false)=>`<img src="${assets}1-2-1/${name}-${lang}.webp" width="770" height="1673" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
 const jump=['avatar','formats','wardrobe','together','forever'].map((id,i)=>`<a href="#${id}">${t.sections[i]}</a>`).join('');
 let content;
 if(kind==='home'){
 content=`<section class="hero wrap" aria-labelledby="hero-title">
  <div class="hero-copy"><p class="eyebrow">${t.eyebrow}</p><h1 id="hero-title">${t.heading}</h1><p class="lead">${t.lead}</p><div class="hero-actions"><a class="button" href="${appStoreURL}">${t.download} <span aria-hidden="true">↗</span></a><a class="text-link" href="#formats">${t.cta} ↓</a></div><p class="meta">${t.meta}<br>${t.free}</p></div>
  <div class="hero-art"><span class="star star-one" aria-hidden="true">✦</span><span class="star star-two" aria-hidden="true">✳</span><div class="hero-orbit" aria-hidden="true"></div><figure class="phone hero-phone">${shot('01-gifs',t.heroAlt,true)}</figure></div>
 </section><div class="trust wrap">${t.chips.map(x=>`<span><b aria-hidden="true">✦</b>${x}</span>`).join('')}</div>
 <nav class="section-nav" aria-label="${t.nav[0]}"><div class="wrap">${jump}</div></nav>
 <section class="section" id="avatar"><div class="wrap split"><div class="feature-copy"><p class="eyebrow">${t.avatar[0]}</p><h2>${t.avatar[1]}</h2><p class="lead">${t.avatar[2]}</p><ul class="feature-list">${t.avatar[3].map(x=>`<li><span aria-hidden="true">↗</span>${x}</li>`).join('')}</ul><p class="caption">${t.avatarNote}</p></div><figure class="feature-art body-art"><div class="phone">${shot('02-standard',t.bodyAlt)}</div></figure></div></section>
 <section class="section formats-section" id="formats"><div class="wrap"><div class="intro-row"><div><p class="eyebrow">${t.sections[1]}</p><h2>${t.formatsTitle}</h2></div><p>${t.formatsLead}</p></div><div class="formats">${t.formats.map(([h,p,flow,file,alt],i)=>`<article class="format-card"><div class="format-copy"><span class="step-number">0${i+1}</span><h3>${h}</h3><p>${p}</p><p class="flow">${flow}</p></div><div class="phone">${shot(file,alt)}</div></article>`).join('')}</div></div></section>
 <section class="section wrap" id="wardrobe">
  <div class="intro-row"><div><p class="eyebrow">UFFF Forever</p><h2>${t.wardrobe[0]}</h2></div><p>${t.wardrobe[1]}</p></div>
  <div class="costume-gallery">${['05-comedy','06-fantasy','07-spooky'].map((file,i)=>`<a href="${assets}1-2-1/${file}-${lang}.webp">${shot(file,t.wardrobe[i+2])}</a>`).join('')}</div>
 </section>
 <section class="section sharing-section" id="together"><div class="wrap split"><div class="feature-copy"><p class="eyebrow">${t.sections[3]}</p><h2>${t.duo[0]}</h2><p class="lead">${t.duo[1]}</p><p class="occasion-label">${t.occasions[0]}</p><ul class="occasion-tags">${t.occasions.slice(1).map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="feature-copy" id="share"><p class="eyebrow">MP4 / GIF / PNG</p><h2>${t.share[0]}</h2><p class="lead">${t.share[1]}</p><p class="caption">${t.share[2]}</p><a class="text-link" href="${to(lang,'support')}#faq-4">${t.supportLink} ↗</a></div></div></section>
 <section class="section pricing" id="forever"><div class="wrap pricing-grid"><div><p class="eyebrow">${t.price[0]}</p><h2>${t.price[1]}</h2><p class="lead">${t.price[2]}</p></div><div class="price-detail"><span class="forever-word" aria-hidden="true">∞</span><h3>${t.price[3]}</h3><p>${t.price[4]}</p><a class="text-link" href="${to(lang,'support')}#purchases">${t.price[5]} ↗</a></div></div></section>
 <section class="privacy-note wrap"><span class="privacy-mark" aria-hidden="true">✳</span><div><h2>${t.private[0]}</h2><p>${t.private[1]}</p><a class="text-link" href="${to(lang,'privacy')}">${t.private[2]} ↗</a></div></section>`;
 }else if(kind==='support'){
 content=`<div class="wrap"><section class="page-hero"><p class="eyebrow">${t.supportEyebrow}</p><h1>${t.supportTitle}</h1><p class="lead">${t.supportLead}</p></section><div class="support-layout"><aside class="contact-card"><img src="${assets}1-2-1/icon.png" width="256" height="256" alt="" loading="lazy"><h2>${t.contact[0]}</h2><p>${t.contact[1]}</p><a class="button" href="mailto:${email}?subject=UFFF%20Support">${t.contact[2]} ↗</a><p class="email-address"><a href="mailto:${email}">${email}</a></p><p class="contact-note">${t.contact[3]}</p></aside><section class="faq" aria-label="${t.faqLabel}"><h2>${t.faqTitle}</h2>${t.faqs.map(([q,a],i)=>`${i===t.purchaseFAQIndex?'<span id="purchases"></span>':''}<details id="faq-${i+1}"${i===0?' open':''}><summary>${q}<span aria-hidden="true">+</span></summary><div class="answer"><p>${a}</p></div></details>`).join('')}</section></div></div>`;
 }else{
 content=`<div class="wrap"><section class="page-hero privacy-hero"><p class="eyebrow">${t.privacyEyebrow}</p><h1>${t.privacyTitle}</h1><p class="lead">${t.privacyLead}</p><p class="meta updated">${t.updated}</p><ul class="privacy-summary">${t.summary.map(x=>`<li><span aria-hidden="true">↳</span>${x}</li>`).join('')}</ul></section><div class="policy-layout"><nav class="toc" aria-label="${t.toc}"><p>${t.toc}</p><ol>${t.policy.map(([id,h])=>`<li><a href="#${id}">${h}</a></li>`).join('')}</ol></nav><article class="policy">${t.policy.map(([id,h,p],i)=>`<section id="${id}"><span class="policy-number">${String(i+1).padStart(2,'0')}</span><h2>${h}</h2>${p}</section>`).join('')}<a class="text-link" href="#top">${t.back} ↑</a></article></div></div>`;
 }
 const canonical=origin+dir;
 return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#100f19"><meta name="color-scheme" content="dark"><link rel="canonical" href="${canonical}">${Object.keys(copy).map(l=>`<link rel="alternate" hreflang="${l}" href="${origin+folder(l,kind)}">`).join('')}<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin}assets/1-2-1/roles.webp"><link rel="icon" type="image/png" href="${assets}1-2-1/icon.png"><link rel="apple-touch-icon" href="${assets}1-2-1/icon.png"><link rel="stylesheet" href="${assets}style.css"></head>
<body class="page-${kind}" id="top"><a class="skip" href="#main">${t.skip}</a><header class="header"><div class="wrap nav"><a class="brand" href="${to(lang,'home')}" aria-label="UFFF"><img src="${assets}1-2-1/icon.png" width="44" height="44" alt=""><span class="wordmark" aria-hidden="true">UFFF</span></a><div class="nav-right"><nav class="nav-links" aria-label="${t.nav[0]}">${nav}</nav><nav class="languages" aria-label="${t.language}">${languages}</nav></div></div></header><main id="main">${content}</main><footer class="footer"><div class="wrap"><div class="footer-row"><a class="brand" href="${to(lang,'home')}" aria-label="UFFF"><span class="wordmark" aria-hidden="true">UFFF</span></a><p class="footer-tagline">${t.footer}</p><nav aria-label="UFFF"><a href="${to(lang,'support')}">${t.supportLink}</a><a href="${to(lang,'privacy')}">${t.privacyLink}</a><a href="mailto:${email}">E-mail ↗</a></nav></div><div class="footer-bottom"><small>© 2026 Ali Orkun Ozkul. ${t.rights}</small><a href="https://aozkul.github.io/#projects">${lang==='tr'?'Tüm projeler':lang==='de'?'Alle Projekte':'All projects'} ↗</a><a href="#top">${t.back} ↑</a></div></div></footer></body></html>\n`;
}
for(const lang of Object.keys(copy))for(const kind of ['home','support','privacy']){const dir=path.join(root,folder(lang,kind));await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),render(lang,kind));}
console.log('Rendered 9 static pages (TR / EN / DE), 8 localized screens per language.');
