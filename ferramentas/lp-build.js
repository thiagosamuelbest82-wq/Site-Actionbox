// Gera as landing pages em lp/out/<pasta>/ (index.html, contato.php, robots.txt, sitemap.xml, .htaccess, assets/)
const fs = require('fs'), path = require('path');
const { LPS, SITE } = require('./lp-data.js');
const S = __dirname, OUT = path.join(S, 'lp', 'out');
const ROOT = 'C:/Users/Admin/Desktop/DESENVOLVIMENTO/Site Actionbox Sistemas/publicar';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const WA = '553821000740';

const CSS = `
:root{--ink:#0d0e12;--red:#e4161e;--red2:#ff3b43;--bg:#f5f6f8;--line:#e3e5ea;--mute:#6b7080;--slate:#3a3d47}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{font-family:Inter,system-ui,sans-serif;color:var(--ink);line-height:1.6;background:#fff;-webkit-font-smoothing:antialiased}
h1,h2,h3,.sora{font-family:Sora,Inter,sans-serif;letter-spacing:-.02em;line-height:1.12}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:14px;padding:15px 26px;font-weight:700;font-size:1rem;cursor:pointer;border:0;transition:.2s;font-family:inherit}
.btn.primary{background:linear-gradient(135deg,var(--red2),var(--red));color:#fff;box-shadow:0 12px 30px rgba(228,22,30,.35)}.btn.primary:hover{transform:translateY(-2px);box-shadow:0 16px 36px rgba(228,22,30,.45)}
.btn.wa{background:#25d366;color:#052e16}.btn.wa:hover{transform:translateY(-2px)}
.btn.ghost{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.25)}.btn.ghost:hover{background:rgba(255,255,255,.16)}
.btn.block{width:100%}
.top{position:absolute;top:0;left:0;right:0;z-index:5;padding:18px 0}.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px}
.top img{height:38px;width:auto}.top nav{display:flex;align-items:center;gap:22px;font-weight:600;font-size:.92rem;color:#dfe2ea}.top nav a:hover{color:#fff}
.top .btn{padding:10px 18px;font-size:.9rem}
.hero{position:relative;color:#fff;padding:130px 0 80px;background:#0b0c10;overflow:hidden}
.hero::before{content:"";position:absolute;inset:0;background:var(--hero,none) center/cover no-repeat;opacity:.55}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,#0b0c10 8%,rgba(11,12,16,.82) 45%,rgba(11,12,16,.45)),radial-gradient(60% 70% at 85% 10%,rgba(228,22,30,.38),transparent 70%)}
.hero .wrap{position:relative;z-index:2;display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.badge{display:inline-flex;align-items:center;gap:9px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);padding:8px 16px;border-radius:99px;font-size:.85rem;font-weight:600;margin-bottom:22px}
.badge i{width:8px;height:8px;border-radius:50%;background:var(--red2);box-shadow:0 0 0 4px rgba(255,59,67,.25)}
.hero h1{font-size:clamp(2.1rem,4.4vw,3.5rem);font-weight:800;margin-bottom:20px}.hero h1 em{font-style:normal;color:var(--red2)}
.hero .lead{font-size:1.15rem;color:#c3c7d3;max-width:620px;margin-bottom:24px}
.checks{list-style:none;display:grid;gap:11px;margin-bottom:30px}.checks li{position:relative;padding-left:34px;font-weight:600;color:#eef0f5}
.checks li::before{content:"✓";position:absolute;left:0;top:1px;width:24px;height:24px;border-radius:50%;background:var(--red);color:#fff;font-size:.8rem;display:grid;place-items:center}
.hero .ctas{display:flex;gap:12px;flex-wrap:wrap}
.card{background:#fff;color:var(--ink);border-radius:24px;padding:30px;box-shadow:0 30px 70px rgba(0,0,0,.45)}
.card h2{font-size:1.4rem;margin-bottom:6px}.card .sub{color:var(--mute);font-size:.92rem;margin-bottom:18px}
.lf label{display:block;font-size:.8rem;font-weight:700;color:var(--slate);margin:0 0 5px}
.lf .fld{margin-bottom:13px}.lf input,.lf select{width:100%;padding:13px 14px;border:1.5px solid var(--line);border-radius:12px;font:inherit;font-size:.98rem;background:#fff;color:var(--ink);transition:.15s}
.lf input:focus,.lf select:focus{outline:0;border-color:var(--red);box-shadow:0 0 0 4px rgba(228,22,30,.12)}
.lf .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.lf .micro{font-size:.78rem;color:var(--mute);margin-top:12px;text-align:center}
.lf .err{display:none;background:#fdecec;color:#9b1118;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}
.thanks{display:none;text-align:center;padding:10px 0}.thanks .ok{width:62px;height:62px;border-radius:50%;background:#e7f8ee;color:#16a34a;display:grid;place-items:center;font-size:1.9rem;margin:0 auto 14px}
.thanks h3{font-size:1.3rem;margin-bottom:8px}.thanks p{color:var(--mute);margin-bottom:16px}
.stats{background:var(--ink);color:#fff;padding:34px 0}.stats .g{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.stats b{display:block;font-family:Sora,sans-serif;font-size:1.7rem;color:var(--red2);line-height:1.1;margin-bottom:6px}.stats span{font-size:.88rem;color:#b9bdc8;display:block}
.logos{padding:34px 0;border-bottom:1px solid var(--line);text-align:center}.logos p{font-size:.85rem;color:var(--mute);font-weight:600;margin-bottom:16px;text-transform:uppercase;letter-spacing:.08em}
.logos .row{display:flex;flex-wrap:wrap;gap:14px 38px;justify-content:center;align-items:center}.logos img{height:40px;width:auto;filter:grayscale(1);opacity:.7}@media(max-width:640px){.logos .row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 14px;justify-items:center}.logos img{height:auto;max-height:26px;width:100%;max-width:92px;object-fit:contain}}
.sec{padding:88px 0}.sec.gray{background:var(--bg)}.sec.dark{background:var(--ink);color:#fff}
.tag{display:inline-block;color:var(--red);font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px}
.sec h2.t{font-size:clamp(1.7rem,3.2vw,2.6rem);font-weight:800;margin-bottom:14px;max-width:820px}.sec .ls{font-size:1.1rem;color:var(--mute);max-width:720px;margin-bottom:38px}
.dark .ls{color:#b9bdc8}.center{text-align:center}.center .t,.center .ls{margin-left:auto;margin-right:auto}
.pains{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.pain{background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px}.pain .x{width:34px;height:34px;border-radius:10px;background:#fdecec;color:var(--red);display:grid;place-items:center;font-weight:800;margin-bottom:14px}
.pain h3{font-size:1.05rem;margin-bottom:8px;font-family:Inter,sans-serif;letter-spacing:0}.pain p{color:var(--mute);font-size:.95rem}
.bridge{margin:40px auto 0;text-align:center;font-family:Sora,sans-serif;font-weight:700;font-size:1.25rem}.bridge span{color:var(--red)}
.feats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.feat{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px;transition:.2s}.feat:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(13,14,18,.1);border-color:#f2b9bc}
.feat .ic{font-size:1.7rem;width:54px;height:54px;border-radius:16px;background:#fdecec;display:grid;place-items:center;margin-bottom:16px}.feat h3{font-size:1.1rem;margin-bottom:8px;font-family:Inter,sans-serif;letter-spacing:0}.feat p{color:var(--mute);font-size:.95rem}
.show{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.show img,.mock{border-radius:20px;box-shadow:0 24px 60px rgba(13,14,18,.2);border:1px solid var(--line);width:100%;height:auto}
.mock{background:#fff;overflow:hidden}.mock .bar{display:flex;gap:6px;padding:12px 14px;background:#eceef2}.mock .bar i{width:11px;height:11px;border-radius:50%;background:#c9ccd4}
.mock .bd{padding:26px;display:grid;gap:12px}.mock .bd b{display:block;height:14px;border-radius:6px;background:#e3e5ea}.mock .bd .h{height:90px;background:linear-gradient(135deg,var(--red2),var(--red));border-radius:12px}.mock .bd .r{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.mock .bd .r u{height:70px;border-radius:10px;background:#f0f1f4;display:block}
.show ul{list-style:none;margin:22px 0 28px;display:grid;gap:12px}.show li{position:relative;padding-left:30px;font-weight:500}.show li::before{content:"✓";position:absolute;left:0;color:var(--red);font-weight:800}
.show p{color:var(--slate);font-size:1.05rem}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;counter-reset:s}
.step{position:relative;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:26px}.step::before{counter-increment:s;content:"0" counter(s);font-family:Sora,sans-serif;font-size:2rem;font-weight:800;color:var(--red2);display:block;margin-bottom:10px}
.step h3{font-size:1.1rem;margin-bottom:8px;font-family:Inter,sans-serif;letter-spacing:0}.step p{color:#b9bdc8;font-size:.94rem}
.fin{margin-top:34px;display:flex;align-items:center;justify-content:center;gap:26px;flex-wrap:wrap;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:20px 26px}
.fin p{font-weight:600}.fin img{height:44px;width:auto;background:#fff;border-radius:10px;padding:6px 10px}
.faq{max-width:860px;margin:0 auto}.faq details{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 22px}
.faq summary{cursor:pointer;list-style:none;font-weight:700;padding:20px 0;display:flex;justify-content:space-between;gap:16px;align-items:center}.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:1.5rem;color:var(--red);font-weight:700}.faq details[open] summary::after{content:"–"}.faq details p{padding:0 0 20px;color:var(--mute)}
.final{position:relative;color:#fff;background:#0b0c10;padding:90px 0;overflow:hidden}.final::before{content:"";position:absolute;inset:0;background:radial-gradient(50% 80% at 10% 0,rgba(228,22,30,.4),transparent 70%)}
.final .wrap{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.final h2{font-size:clamp(1.8rem,3.4vw,2.7rem);font-weight:800;margin-bottom:16px}.final p.l{color:#c3c7d3;font-size:1.1rem;margin-bottom:22px}
.final .contacts{margin-top:26px;display:grid;gap:8px;color:#c3c7d3}.final .contacts a{color:#fff;font-weight:600}
footer{background:#06070a;color:#8b909c;padding:34px 0 90px;font-size:.88rem}footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:center}
footer img{height:30px;width:auto}footer a{color:#c3c7d3}footer a:hover{color:#fff}
.sticky{display:none}.wrap>*{min-width:0}html,body{overflow-x:hidden}
.wafab{position:fixed;right:20px;bottom:20px;z-index:20;width:58px;height:58px;border-radius:50%;background:#25d366;display:grid;place-items:center;box-shadow:0 10px 30px rgba(37,211,102,.5)}.wafab svg{width:30px;height:30px;fill:#fff}
@media(max-width:980px){.hero .wrap,.final .wrap,.show{grid-template-columns:minmax(0,1fr);gap:36px}.pains,.feats{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr}.stats .g{grid-template-columns:1fr 1fr}.top nav a.h{display:none}}
@media(max-width:640px){.hero{padding:104px 0 56px}.pains,.feats,.steps{grid-template-columns:1fr}.sec{padding:60px 0}.top .btn{display:none}.card{padding:22px}
 .sticky{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:30;padding:10px 12px;background:rgba(6,7,10,.96);border-top:1px solid rgba(255,255,255,.12)}.sticky .btn{padding:13px 10px;font-size:.92rem}.wafab{display:none}}
`;

const waSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

function form(lp, id, btnText) {
  const opts = lp.portes.map(p => `<option>${esc(p)}</option>`).join('');
  return `<form class="lf" novalidate data-lp="${esc(lp.nome)}" id="${id}">
<div class="err" role="alert"></div>
<div class="fld"><label for="${id}-n">Seu nome</label><input id="${id}-n" name="nome" autocomplete="name" required placeholder="Como podemos te chamar?"></div>
<div class="fld"><label for="${id}-t">WhatsApp</label><input id="${id}-t" name="telefone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(00) 00000-0000"></div>
<div class="fld"><label for="${id}-e">E-mail</label><input id="${id}-e" name="email" type="email" autocomplete="email" required placeholder="voce@empresa.com.br"></div>
<div class="fld"><label for="${id}-p">${esc(lp.porteLabel)}</label><select id="${id}-p" name="porte"><option value="">Selecione</option>${opts}</select></div>
<input class="hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
<input type="hidden" name="interesse" value="${esc(lp.interesse)}"><input type="hidden" name="lp" value="${esc(lp.nome)}"><input type="hidden" name="utm" value="">
<button class="btn primary block" type="submit">${esc(btnText)} →</button>
<p class="micro">🔒 Usamos seus dados só para falar sobre este pedido. Sem compromisso.</p>
</form>
<div class="thanks" id="${id}-ok"><div class="ok">✓</div><h3>Recebemos o seu pedido!</h3><p>Um consultor da Actionbox vai falar com você em horário comercial. Quer adiantar?</p><a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent(lp.wa)}" target="_blank" rel="noopener">Chamar no WhatsApp agora</a></div>`;
}

function page(lp) {
  const url = `https://${lp.host}/`;
  const hero = lp.heroSrc ? `style="--hero:url(assets/hero.jpg)"` : '';
  const stats = lp.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('');
  const logos = lp.logos.length ? `<section class="logos"><div class="wrap"><p>${esc(lp.logosTitle)}</p><div class="row">${lp.logos.map(l => `<img src="${SITE}/assets/clientes/${l}.webp" alt="Logo ${esc(l)}" height="40" loading="lazy">`).join('')}</div></div></section>` : '';
  const pains = lp.pains.map(p => `<div class="pain"><div class="x">✕</div><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join('');
  const feats = lp.feats.map(f => `<div class="feat"><div class="ic">${f[0]}</div><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></div>`).join('');
  const faq = lp.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('');
  const showMedia = lp.showFile ? `<img src="assets/${lp.slugShow}" alt="${esc(lp.showAlt)}" width="1200" height="800" loading="lazy">` : `<div class="mock" aria-hidden="true"><div class="bar"><i></i><i></i><i></i></div><div class="bd"><b style="width:40%"></b><div class="h"></div><div class="r"><u></u><u></u><u></u></div><b style="width:85%"></b><b style="width:65%"></b></div></div>`;
  const steps = [['Conversa e diagnóstico','Entendemos a sua operação, as suas dores e o que precisa mudar primeiro.'],['Proposta sob medida','Você recebe o escopo, o cronograma e o investimento, sem compromisso.'],['Implantação e treinamento','Configuramos, migramos os dados e treinamos a sua equipe na prática.'],['Suporte e evolução','Acompanhamos depois da entrada em produção, com suporte próximo e local.']].map(s => `<div class="step"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
  const ld = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: lp.faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) },
    { '@context': 'https://schema.org', '@type': 'Service', name: lp.title.split('|')[0].trim(), description: lp.desc, areaServed: 'BR', provider: { '@type': 'Organization', name: 'Actionbox Sistemas e Consultoria', url: SITE + '/', telephone: '+55-38-2100-0740' } }];
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(lp.title)}</title><meta name="description" content="${esc(lp.desc)}"><link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#0d0e12">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Actionbox Sistemas e Consultoria"><meta property="og:title" content="${esc(lp.title)}"><meta property="og:description" content="${esc(lp.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/og-actionbox.png">
<link rel="icon" href="${SITE}/assets/actionbox-favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}</style></head><body>
<header class="top"><div class="wrap"><a href="${SITE}/" aria-label="Actionbox Sistemas e Consultoria"><img src="${SITE}/assets/actionbox-header-negativo.svg" alt="Actionbox Sistemas e Consultoria" width="170" height="38"></a>
<nav><a class="h" href="#como">Como funciona</a><a class="h" href="#faq">Dúvidas</a><a class="h" href="tel:+553821000740">(38) 2100-0740</a><a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent(lp.wa)}" target="_blank" rel="noopener">WhatsApp</a></nav></div></header>

<section class="hero" ${hero}><div class="wrap"><div>
<span class="badge"><i></i>${esc(lp.badge)}</span>
<h1>${lp.h1}</h1><p class="lead">${esc(lp.lead)}</p>
<ul class="checks">${lp.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
<div class="ctas"><a class="btn primary" href="#form">${esc(lp.cta)} →</a><a class="btn ghost" href="https://wa.me/${WA}?text=${encodeURIComponent(lp.wa)}" target="_blank" rel="noopener">Falar no WhatsApp</a></div>
</div>
<div class="card" id="form-box"><h2>${esc(lp.cta)}</h2><p class="sub">Preencha e um consultor da Actionbox entra em contato. Franquia autorizada Linx/TOTVS.</p>${form(lp, 'f1', lp.cta)}</div></div></section>

<section class="stats"><div class="wrap g">${stats}</div></section>
${logos}

<section class="sec gray"><div class="wrap"><div class="center"><span class="tag">O problema</span><h2 class="t">${esc(lp.painsTitle)}</h2></div><div class="pains">${pains}</div>
<p class="bridge">Se você marcou ao menos uma, <span>existe um caminho mais simples</span> ↓</p></div></section>

<section class="sec"><div class="wrap"><div class="center"><span class="tag">A solução</span><h2 class="t">${esc(lp.solTitle)}</h2><p class="ls">${esc(lp.solLead)}</p></div><div class="feats">${feats}</div>
<div class="center" style="margin-top:38px"><a class="btn primary" href="#form">${esc(lp.cta)} →</a></div></div></section>

<section class="sec gray"><div class="wrap show"><div><span class="tag">Na prática</span><h2 class="t" style="font-size:clamp(1.6rem,2.8vw,2.2rem)">${esc(lp.showTitle)}</h2><p>${esc(lp.showText)}</p><ul>${lp.showList.map(i => `<li>${esc(i)}</li>`).join('')}</ul><a class="btn primary" href="#form">${esc(lp.cta)} →</a></div><div>${showMedia}</div></div></section>

<section class="sec dark" id="como"><div class="wrap"><div class="center"><span class="tag" style="color:var(--red2)">Como funciona</span><h2 class="t">Do primeiro contato ao sistema funcionando, com a Actionbox ao seu lado</h2><p class="ls">Somos franquia autorizada Linx/TOTVS: cuidamos do diagnóstico, da implantação, do treinamento e do suporte.</p></div><div class="steps">${steps}</div>
<div class="fin"><p>Aceitamos financiamento: consulte as condições</p><img src="${SITE}/assets/bndes.webp" alt="BNDES" height="44" loading="lazy"><img src="${SITE}/assets/sebrae.webp" alt="Sebrae" height="44" loading="lazy"></div></div></section>

<section class="sec gray" id="faq"><div class="wrap"><div class="center"><span class="tag">Dúvidas frequentes</span><h2 class="t">Antes de falar com a gente</h2></div><div class="faq">${faq}</div></div></section>

<section class="final" id="contato"><div class="wrap"><div><span class="tag" style="color:var(--red2)">Próximo passo</span><h2>Vamos conversar sobre a sua operação?</h2><p class="l">Deixe seu contato e receba uma demonstração e uma proposta sem compromisso, com atendimento próximo e especializado.</p>
<a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent(lp.wa)}" target="_blank" rel="noopener">Prefiro falar no WhatsApp</a>
<div class="contacts"><span>📞 <a href="tel:+553821000740">(38) 2100-0740</a> · <a href="tel:+553821000740">(38) 2100-0740</a></span><span>✉️ <a href="mailto:comercial@actionboxsistemas.com.br">comercial@actionboxsistemas.com.br</a></span></div></div>
<div class="card"><h2>${esc(lp.cta)}</h2><p class="sub">Resposta em horário comercial.</p>${form(lp, 'f2', lp.cta)}</div></div></section>

<footer><div class="wrap"><div><img src="${SITE}/assets/actionbox-header-negativo.svg" alt="Actionbox" width="150" height="30"><p style="margin-top:8px">© 2026 Actionbox Sistemas e Consultoria. Franquia autorizada Linx/TOTVS.</p></div><div><a href="${lp.more[1]}">${esc(lp.more[0])}</a> · <a href="${SITE}/">Site da Actionbox</a></div></div></footer>
<div class="sticky"><a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent(lp.wa)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn primary" href="#form">${esc(lp.cta.length > 22 ? 'Quero uma proposta' : lp.cta)}</a></div>
<a class="wafab" href="https://wa.me/${WA}?text=${encodeURIComponent(lp.wa)}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${waSvg}</a>
<script>
(function(){
var q=new URLSearchParams(location.search),u=[];['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'].forEach(function(k){if(q.get(k))u.push(k+'='+q.get(k))});if(document.referrer)u.push('ref='+document.referrer);var utm=u.join('&').slice(0,300);
document.querySelectorAll('form.lf').forEach(function(f){
 f.querySelector('[name=utm]').value=utm;
 var t=f.querySelector('[name=telefone]');t.addEventListener('input',function(){var d=t.value.replace(/\\D/g,'').slice(0,11),r=d;if(d.length>2)r='('+d.slice(0,2)+') '+d.slice(2);if(d.length>7)r='('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7);t.value=r});
 f.addEventListener('submit',function(e){e.preventDefault();var er=f.querySelector('.err'),b=f.querySelector('button');er.style.display='none';
  var n=f.nome.value.trim(),em=f.email.value.trim(),tel=f.telefone.value.replace(/\\D/g,'');
  if(n.length<2||tel.length<10||!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(em)){er.textContent='Confira nome, WhatsApp com DDD e e-mail.';er.style.display='block';return}
  var fd=new FormData(f);fd.append('mensagem','Porte: '+(f.porte.value||'não informado')+'\\nOrigem: página '+f.dataset.lp+(utm?'\\nCampanha: '+utm:''));
  b.disabled=true;b.textContent='Enviando…';
  fetch('contato.php',{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(d){
   if(d.ok){f.style.display='none';document.getElementById(f.id+'-ok').style.display='block';if(window.gtag)gtag('event','generate_lead',{lp:f.dataset.lp});if(window.fbq)fbq('track','Lead');if(window.dataLayer)dataLayer.push({event:'lead',lp:f.dataset.lp})}
   else{er.textContent=d.erro||'Não foi possível enviar. Chame no WhatsApp.';er.style.display='block';b.disabled=false;b.textContent='Tentar de novo →'}
  }).catch(function(){er.textContent='Não foi possível enviar agora. Fale conosco pelo WhatsApp (38) 2100-0740.';er.style.display='block';b.disabled=false;b.textContent='Tentar de novo →'});
 });
});
})();
</script></body></html>`;
}

const HTACCESS = (host) => `# ${host} - segurança e proteção contra cópia por IA
Options -Indexes
ServerSignature Off
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{THE_REQUEST} \\s/index\\.html[\\s?#]
RewriteRule ^index\\.html$ / [R=301,L]
RewriteCond %{REQUEST_URI} !^/robots\\.txt$
RewriteCond %{HTTP_USER_AGENT} "(GPTBot|ChatGPT-User|ClaudeBot|Claude-Web|anthropic-ai|CCBot|Bytespider|Amazonbot|cohere-ai|Diffbot|FacebookBot|meta-externalagent|ImagesiftBot|Omgilibot|Timpibot|YouBot|PetalBot|Perplexity-User|Applebot-Extended|Google-Extended|GoogleOther|Scrapy|HTTrack|WebCopier|WebZIP|SiteSucker|Teleport|OfflineExplorer|MJ12bot|DataForSeoBot|img2dataset|Webzio|Kangaroo)" [NC]
RewriteRule ^ - [F,L]
</IfModule>
<FilesMatch "^\\.(?!well-known)">
  Require all denied
</FilesMatch>
<FilesMatch "\\.(bak|old|orig|sql|log|tgz|tar|gz|md|ini|sh|env|yml|yaml)$">
  Require all denied
</FilesMatch>
<Files "default.php">
  Require all denied
</Files>
<IfModule mod_headers.c>
Header always set Strict-Transport-Security "max-age=31536000"
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"
Header always set X-Robots-Tag "noai, noimageai"
Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests"
</IfModule>
`;

// contato.php: aceita subdomínios e grava a origem (landing page) e o porte
let php = fs.readFileSync(ROOT + '/contato.php', 'utf8');
php = php.replace('"/^(www\\.)?actionboxsistemas\\.com\\.br$/i"', '"/^([a-z0-9-]+\\.)?actionboxsistemas\\.com\\.br$/i"');
if (!php.includes('[a-z0-9-]+')) throw new Error('regex do contato.php não encontrada');
php = php.replace("$interesse = limpa($_POST['interesse'] ?? '', 80);", "$interesse = limpa($_POST['interesse'] ?? '', 80);\n$lp = limpa($_POST['lp'] ?? '', 60);\n$porte = limpa($_POST['porte'] ?? '', 60);\n$utm = limpa($_POST['utm'] ?? '', 300);");
php = php.replace('"Novo contato pelo site Actionbox Sistemas\\n\\n"', '"Novo contato pelo site Actionbox Sistemas" . ($lp !== "" ? " (landing page: $lp)" : "") . "\\n\\n"');
php = php.replace("$assunto = '=?UTF-8?B?' . base64_encode(\"Contato do site: $nome\") . '?=';", "$assunto = '=?UTF-8?B?' . base64_encode(($lp !== '' ? \"[LP $lp] \" : '') . \"Contato do site: $nome\") . '?=';");
php = php.replace('"Página: $pagina\\nData: "', '"Página: $pagina\\n" . ($porte !== "" ? "Porte: $porte\\n" : "") . ($utm !== "" ? "Campanha: $utm\\n" : "") . "Data: "');
// o CRM também recebe o porte e a campanha
php = php.replace("limpa($_SERVER['HTTP_REFERER'] ?? '', 200)]);", () => "limpa($_SERVER['HTTP_REFERER'] ?? '', 200), 'porte' => $porte, 'utm' => $utm]);");
if (!php.includes("'utm' => $utm]")) throw new Error('patch do CRM no contato.php falhou');
if (!php.includes('landing page') || !php.includes('[LP ') || !php.includes('Porte:')) throw new Error('patch contato.php falhou');

fs.rmSync(OUT, { recursive: true, force: true });
for (const lp of LPS) {
  const dir = path.join(OUT, lp.folder), as = path.join(dir, 'assets');
  fs.mkdirSync(as, { recursive: true });
  if (lp.heroSrc) fs.copyFileSync(path.join(S, 'lp', 'heroes', lp.slug + '.jpg'), path.join(as, 'hero.jpg'));
  if (lp.showFile) { const ext = path.extname(lp.showFile); lp.slugShow = 'show' + ext; fs.copyFileSync(path.join(ROOT, 'assets', lp.showSrc), path.join(as, lp.slugShow)); }
  fs.writeFileSync(path.join(dir, 'index.html'), page(lp));
  fs.writeFileSync(path.join(dir, 'contato.php'), php);
  fs.writeFileSync(path.join(dir, 'robots.txt'), fs.readFileSync(ROOT + '/robots.txt', 'utf8').replace('Disallow: /contato.php\n', 'Disallow: /contato.php\n').replace(/Sitemap:.*/, `Sitemap: https://${lp.host}/sitemap.xml`));
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://${lp.host}/</loc><lastmod>2026-12-20</lastmod><priority>1.0</priority></url></urlset>\n`);
  fs.writeFileSync(path.join(dir, '.htaccess'), HTACCESS(lp.host));
  console.log(lp.folder, fs.statSync(path.join(dir, 'index.html')).size, 'bytes');
}
