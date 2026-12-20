// Liga as landing pages nos submenus (cabeçalho e rodapé). Idempotente. node menu4.js arq...
const fs = require('fs');
const U = { calcados: 'https://xn--calados-wxa.actionboxsistemas.com.br/', confeccoes: 'https://confeccoes.actionboxsistemas.com.br/', moda: 'https://moda.actionboxsistemas.com.br/', oticas: 'https://oticas.actionboxsistemas.com.br/', intelligence: 'https://intelligence.actionboxsistemas.com.br/', sites: 'https://sitescorporativos.actionboxsistemas.com.br/', mkt: 'https://mkt.actionboxsistemas.com.br/' };
let ok = 0; const warn = [];
for (const f of process.argv.slice(2)) {
  let h = fs.readFileSync(f, 'utf8'); const o = h;
  if (h.includes('<span class="dg">Por segmento</span>')) continue;
  const sm = (t) => /<small>/.test(h.match(/<a href="(?:\.\.\/)?plugboleto\.html">PlugBoleto[^<]*(?:<small>[^<]*<\/small>)?<\/a>/)?.[0] || '') ? `<small>${t}</small>` : '';
  // 1) coluna "Por segmento" no menu Soluções
  h = h.replace(/(<a href="(?:\.\.\/)?plugboleto\.html">PlugBoleto(?:<small>[^<]*<\/small>)?<\/a>)<\/div><\/div><\/li>/, (m, a) =>
    a + `</div><div class="mc"><span class="dg">Por segmento</span><a href="${U.calcados}">Calçados${sm('Seta Digital para lojas de calçados')}</a><a href="${U.confeccoes}">Confecções${sm('ERP para produção e atacado')}</a><a href="${U.moda}">Moda${sm('Microvix para lojas e redes')}</a><a href="${U.oticas}">Óticas${sm('Microvix Vision e VisioLens')}</a></div></div></li>`);
  // 2) CSS do mega: 4 colunas
  h = h.split('grid-template-columns:1.1fr 1fr 1fr;gap:0 10px').join('grid-template-columns:1.1fr 1fr 1fr 1fr;gap:0 10px');
  // 3) Serviços: Intelligence e Sites levam às landing pages; novo item Marketing
  h = h.replace(/<a href="(?:\.\.\/)?actionbox-intelligence\.html">(Actionbox Intelligence <span class="newb">)/, `<a href="${U.intelligence}">$1`);
  h = h.replace(/<a href="(?:\.\.\/)?desenvolvimento-de-sites-e-aplicativos\.html">(Sites e aplicativos(?:<small>[^<]*<\/small>)?)<\/a><\/div><\/li>/, (m, t) => {
    const small = t.includes('<small>');
    return `<a href="${U.sites}">${t}</a><a href="${U.mkt}">Marketing e fidelização${small ? '<small>Fidelidade, cashback e campanhas</small>' : ''}</a></div></li>`;
  });
  // 4) Rodapé
  h = h.replace(/(<li><a href="(?:\.\.\/)?plugboleto\.html">PlugBoleto<\/a><\/li>)<\/ul><\/div>/, (m, a) =>
    a + `<li style="color:#fff;font-weight:600;font-size:.78rem;text-transform:uppercase;letter-spacing:.08em;margin:16px 0 8px">Por segmento</li><li><a href="${U.calcados}">Calçados</a></li><li><a href="${U.confeccoes}">Confecções</a></li><li><a href="${U.moda}">Moda</a></li><li><a href="${U.oticas}">Óticas</a></li></ul></div>`);
  h = h.replace(/(<li><a href="(?:\.\.\/)?desenvolvimento-de-sites-e-aplicativos\.html">Sites e aplicativos<\/a><\/li>)<\/ul><\/div>/, (m, a) => a + `<li><a href="${U.mkt}">Marketing e fidelização</a></li></ul></div>`);
  const n = (h.match(/xn--calados-wxa/g) || []).length, c = (h.match(/mkt\.actionboxsistemas/g) || []).length;
  if (n !== 2 || c !== 2 || !h.includes('intelligence.actionboxsistemas') || !h.includes('sitescorporativos.actionboxsistemas')) warn.push(f + ` (calc=${n} mkt=${c})`);
  if (h !== o) { fs.writeFileSync(f, h); ok++; }
}
console.log('alterados', ok, 'avisos', warn.join('; ') || 'nenhum');
