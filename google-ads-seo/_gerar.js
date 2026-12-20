const fs=require('fs');
// Campanhas de pesquisa: [nome, página, palavras (frase/exata), títulos (<=30), descrições (<=90)]
const C=[
['ERP para Varejo','https://www.actionboxsistemas.com.br/',
 ['erp para varejo','sistema de gestão para varejo','sistema para loja de roupas','sistema para rede de lojas','sistema para franquias varejo','sistema de gestão para lojas','erp para redes de varejo'],
 ['ERP para Varejo','Franquia Linx/TOTVS','Implantação e Suporte','Sistema para Lojas e Redes','Treinamento da Equipe','Fale com um Consultor','ERP Omnichannel Linx','PDV, Estoque e Fiscal'],
 ['Franquia autorizada Linx/TOTVS: implantação, treinamento e suporte do seu ERP.','Sistema de gestão para lojas, redes e franquias. Peça uma demonstração.','ERP, PDV, estoque, fiscal e financeiro integrados. Fale com a Actionbox.']],
['Linx Microvix','https://www.actionboxsistemas.com.br/microvix.html',
 ['linx microvix','microvix erp','sistema microvix','microvix preço','implantação microvix','microvix pdv','microvix sistema para loja'],
 ['Linx Microvix','Microvix em Nuvem','Implantação do Microvix','ERP para Lojas e Franquias','Franquia Linx/TOTVS','Peça uma Demonstração','Estoque por Grade','Conta Digital Integrada'],
 ['ERP Linx Microvix em nuvem: PDV, estoque, fiscal e financeiro. Implantação Actionbox.','Implantamos o Microvix, treinamos a equipe e acompanhamos a operação.','Franquia autorizada Linx/TOTVS. Solicite uma demonstração do Microvix.']],
['Linx e-millennium','https://www.actionboxsistemas.com.br/erp-e-millennium.html',
 ['linx e-millennium','e-millennium erp','erp millennium','erp omnichannel','erp para grandes varejistas','erp com wms e tms','erp para fullcommerce'],
 ['Linx e-millennium','ERP Omnichannel','ERP para Grandes Redes','Implantação e-millennium','WMS e TMS Integrados','Franquia Linx/TOTVS','+84 Marketplaces','Nota Fiscal em Segundos'],
 ['ERP omnichannel para operações complexas, com WMS e TMS próprios. Implantação Actionbox.','Estoque e pedidos unificados entre lojas, e-commerce e marketplaces.','Franquia autorizada Linx/TOTVS. Fale com um consultor e peça uma demonstração.']],
['ERP para Calçados','https://www.actionboxsistemas.com.br/erp-seta-digital.html',
 ['erp para calçados','sistema para loja de calçados','sistema de calçados com grade','sistema pdv calçados','seta digital linx','sistema para sapataria','erp calçados crediário'],
 ['ERP para Lojas de Calçados','Linx SetaDigital','Grade de Tamanhos e Cores','PDV e Retaguarda Integrados','Controle de Crediário','Franquia Linx/TOTVS','Implantação e Suporte','Cresça de 1 a 100 Lojas'],
 ['ERP especialista em calçados: grade nativa, PDV integrado e crediário sob controle.','Linx SetaDigital com implantação e suporte Actionbox. Peça uma demonstração.','Controle tamanhos e cores sem ruptura. Franquia autorizada Linx/TOTVS.']],
['Sistema para Óticas','https://www.actionboxsistemas.com.br/microvix-vision.html',
 ['sistema para ótica','sistema de gestão para ótica','erp para ótica','software para ótica','sistema ótica receituário','sistema ótica ordem de serviço','microvix vision'],
 ['Sistema para Óticas','Microvix Vision','Receituário e OS Integrados','Gestão de Ótica em Nuvem','App VisioLens para Lentes','Franquia Linx/TOTVS','Antecipação Financeira','Peça uma Demonstração'],
 ['ERP e PDV para óticas: receituário, ordem de serviço ao laboratório e antecipação.','Microvix Vision com VisioLens para demonstrar lentes. Implantação Actionbox.','Do balcão ao laboratório em um só sistema. Peça uma demonstração.']],
['E-commerce e Marketplaces','https://www.actionboxsistemas.com.br/linx-commerce.html',
 ['plataforma de e-commerce','linx commerce','criar loja virtual','e-commerce b2b','plataforma e-commerce omnichannel','integração com marketplaces','hub de marketplaces','plugg.to'],
 ['Plataforma de E-commerce','Linx Commerce','Loja Online em 30 Dias','E-commerce B2B e B2C','Integração com Marketplaces','+70 Marketplaces','Franquia Linx/TOTVS','Integrado ao seu ERP'],
 ['Loja virtual completa com Linx Commerce: B2C, B2B e omnichannel. Implantação Actionbox.','Venda em mais de 70 marketplaces com estoque e pedidos sincronizados (Plugg.To).','Sua loja online em até 30 dias, integrada ao ERP. Peça uma demonstração.']],
['Financeiro: Cartões e Boletos','https://www.actionboxsistemas.com.br/equals.html',
 ['conciliação de cartões','conciliação de cartão de crédito','software de conciliação','conciliação bancária automática','auditoria de taxas de cartão','emissão de boletos api','api de boletos'],
 ['Conciliação de Cartões','Equals Conciliação','Auditoria de Taxas','Baixa Automática no ERP','Controle de Chargebacks','Boletos por API','Franquia Linx/TOTVS','Menos Planilha, Mais Controle'],
 ['Concilie vendas e cartões, audite taxas e dê baixa automática no ERP com o Equals.','Emita e registre boletos em tempo real por API (PlugBoleto). Integração Actionbox.','Franquia autorizada Linx/TOTVS. Fale com um consultor.']],
['Consultoria e Gestão','https://www.actionboxsistemas.com.br/consultoria.html',
 ['consultoria empresarial varejo','diagnóstico empresarial','consultoria de processos','consultoria de gestão para lojas','consultoria financeira para empresas','organizar estoque loja','mapeamento de processos'],
 ['Consultoria para o Varejo','Diagnóstico Empresarial','Organize seus Processos','Plano de Ação Prático','Gestão de Estoque e Compras','Organização Financeira','Treinamento de Equipes','Solicite um Diagnóstico'],
 ['Diagnóstico da operação, plano de ação e acompanhamento. Consultoria Actionbox.','Organize financeiro, estoque, compras e processos com apoio de especialistas.','Avalie a maturidade de cada área da sua empresa. Solicite um diagnóstico.']],
['Dashboards e BI','https://www.actionboxsistemas.com.br/actionbox-intelligence.html',
 ['dashboard para varejo','bi para varejo','indicadores de loja','painel de metas vendas','dre automática','sistema de indicadores kpi varejo','dashboard erp microvix'],
 ['Dashboards para o Varejo','Actionbox Intelligence','Metas, KPIs e Alertas','DRE e Simulador de Vendas','Funciona com seu ERP','Consultor Virtual de IA','Modo Monitor TV','Peça uma Demonstração'],
 ['Transforme os dados do seu ERP em decisão: dashboards, metas, DRE e IA.','Funciona com qualquer ERP com API, como Microvix e e-millennium.','Indicadores confiáveis com apoio da consultoria Actionbox. Peça uma demonstração.']]];
const NEG=['grátis','gratuito','download','crack','torrent','curso','apostila','pdf','emprego','vaga','estágio','login','suporte telefone','reclame aqui','0800','pirata','free','tutorial','como fazer','faculdade','definição','o que é','wikipedia','sistema escolar','sistema hospitalar','sistema de igreja','sistema de condomínio','sistema para restaurante','sistema de academia'];
let bad=0;const chk=(a,n,l)=>a.forEach(t=>{if(t.length>l){bad++;console.log('EXCEDE',l,t.length,t)}});
let md=`# Plano de Google Ads · Actionbox (campanhas de Pesquisa)\n\n> Documento de planejamento. **Nada foi criado no Google Ads.** Volumes de busca e custos por clique precisam ser conferidos no Planejador de Palavras-chave (gratuito dentro do Google Ads) antes de definir o orçamento.\n\n## Estrutura recomendada\n- Uma campanha de **Rede de Pesquisa** por tema (abaixo). Rede de Display e "Pesquisa + Display" desligadas.\n- **Segmentação:** Brasil (ou as regiões que vocês atendem), idioma português. Segmente por horário comercial se o atendimento for só nesse período.\n- **Lances:** comece em **Maximizar cliques** com limite de CPC por 2 a 4 semanas; quando houver 15 a 30 conversões, mude para **Maximizar conversões** ou CPA desejado.\n- **Tipos de correspondência:** frase e exata. Evite a ampla no começo.\n- **Orçamento:** defina um teto diário que você aceite perder em testes; distribua mais para as campanhas com melhor taxa de conversão depois de 30 dias.\n- **Conversões a medir (GA4 → Google Ads):** envio do formulário, clique no WhatsApp, clique em telefone, clique em e-mail.\n- **Extensões:** sitelinks (Microvix, e-millennium, Linx Commerce, Consultoria, Suporte), frases de destaque ("Franquia autorizada Linx/TOTVS", "Implantação e treinamento", "Suporte contínuo"), chamada (38) 2100-0740 e extensão de WhatsApp.\n- **Página de destino:** use a página do produto de cada campanha (já com SEO, FAQ e botão de contato).\n\n`;
C.forEach(([n,u,kw,h,d],i)=>{chk(h,'título',30);chk(d,'desc',90);
 md+=`## Campanha ${i+1} · ${n}\n**Destino:** ${u}\n\n**Palavras-chave (frase e exata):**\n${kw.map(k=>`- "${k}" e [${k}]`).join('\n')}\n\n**Títulos (até 30 caracteres):**\n${h.map(t=>`- ${t} (${t.length})`).join('\n')}\n\n**Descrições (até 90 caracteres):**\n${d.map(t=>`- ${t} (${t.length})`).join('\n')}\n\n`});
md+=`## Palavras-chave negativas (aplique em TODAS as campanhas)\n${NEG.map(n=>`- ${n}`).join('\n')}\n\n> Adicione também o nome de concorrentes que você NÃO quer atrair e termos de segmentos que a Actionbox não atende.\n\n## Medição e rotina\n1. Vincule o Google Ads ao GA4 e ao Search Console.\n2. Importe as conversões do GA4 como metas do Google Ads.\n3. Toda semana: relatório de termos de pesquisa; adicione negativas.\n4. A cada 2 semanas: troque os textos com pior CTR (teste A/B de títulos).\n5. A cada 30 dias: realoque o orçamento para as campanhas com menor custo por contato.\n`;
fs.writeFileSync('google-ads-seo/plano-google-ads.md',md);
// CSV de palavras-chave (importável no Google Ads Editor)
let csv='Campaign,Ad Group,Keyword,Criterion Type,Final URL\n';
C.forEach(([n,u,kw])=>kw.forEach(k=>{csv+=`${n},${n},${k},Phrase,${u}\n${n},${n},${k},Exact,${u}\n`}));
C.forEach(([n])=>NEG.forEach(k=>{csv+=`${n},,${k},Negative Phrase,\n`}));
fs.writeFileSync('google-ads-seo/palavras-chave.csv','\ufeff'+csv);
console.log(bad?'AJUSTAR':'todos os textos dentro do limite',C.length,'campanhas');
