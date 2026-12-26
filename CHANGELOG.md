# Changelog – Site Actionbox Sistemas

Site estático em HTML (sem WordPress). Domínio: actionboxsistemas.com.br (Hostinger).
Pastas `app/` e `mkt/` no servidor pertencem a subdomínios: nunca apagar ao publicar.

## 2026-12-26 – Porte e campanha no CRM
- O `contato.php` das 7 landing pages passou a enviar `porte` e `utm` ao CRM. Publicado no ar (edição arquivo a arquivo). Envio real não testado.
- `ferramentas/lp-build.js` gera o `contato.php` já com essa alteração.

## 2026-12-20 – Conversões, WhatsApp Business e Search Console
- Search Console verificado por TXT no DNS; sitemap processado (56 páginas); GTM-NJMN4D9Z ativo; GA4 G-YFX7K208HB publicado no GTM.
- Evento generate_lead (dataLayer) no envio dos 18 formulários; conversões click_whatsapp/telefone/email criadas no GTM.
- WhatsApp do site e das 7 landing pages: (38) 2100-0740 (WhatsApp Business). contato.php atualizado. lp-build.js atualizado.
- Botão flutuante e card da home com ícone oficial do WhatsApp (SVG).

## 2026-12-20 – Google: acompanhamento, IndexNow e plano de anúncios
- Novo `assets/tags-config.js` (IDs do GTM/GA4, vazios) e `assets/consent.js` (Consent Mode v2 + aviso de cookies; só aparece com ID). Incluídos em todas as páginas.
- CSP liberada para googletagmanager.com e google-analytics.com.
- IndexNow: arquivo de chave na raiz; 56 URLs enviadas a Bing e Yandex.
- `google-ads-seo/`: plano de Google Ads (9 campanhas), CSV de palavras-chave e guia de ativação do Tag Manager/GA4.
- aria-label no campo de interesse do formulário (acessibilidade).

## 2026-12-20 – Menu: Intelligence e Sites e aplicativos voltam às páginas originais
- O commit 90148c7 tinha trocado, no menu Serviços de todas as páginas, o link de Actionbox Intelligence (→ intelligence.actionboxsistemas.com.br) e de Sites e aplicativos (→ sitescorporativos...) pelas landing pages. Voltaram para `actionbox-intelligence.html` e `desenvolvimento-de-sites-e-aplicativos.html`. Publicado.
- As landing pages (pasta `landing-pages/`) não foram alteradas; ficam para avaliação uma a uma. Itens novos de menu que levam a landings (Calçados, Confecções, Moda, Óticas, Marketing e fidelização) continuam como estavam. Decisão do responsável: manter as landing pages no menu de segmentos.

## 2026-12-20 – Vídeos maiores e Seja Finder no rodapé
- `cases.html`: vídeos maiores no desktop (área de 1360 px; destaque 1,5fr/0,7fr). Mobile inalterado.
- Rodapé (coluna Institucional, 56 páginas): novo link "Seja Finder" → `programa-finder.html`.

## 2026-12-20 – Correção dos vídeos em cases
- Causa: a CSP do `.htaccess` tinha `frame-src 'none'`, que bloqueava os iframes do YouTube ("Este conteúdo está bloqueado"). Agora `frame-src` libera `youtube-nocookie.com` e `youtube.com`. Publicado.

## 2026-12-20 – Linx Commerce: marcas e segmentos
- `linx-commerce.html`: nova seção "Marcas que vendem com o Linx Commerce" (11 logos em `assets/clientes/linx-commerce/`, fonte: linxcommerce.com.br) e cards de Farmacêutico, Automotivo e Supermercados detalhados. Publicado no ar.

## 2026-12-20 – Meta descriptions e pausa do site
- 16 meta descriptions reescritas (125 a 155 caracteres) em description, og:description e twitter:description; texto visível intocado. Publicado no ar.
- Site pausado. Configuração do Google será feita internamente: ver `TAREFAS-GOOGLE.md` (inclui pendência: liberar GA/GTM na CSP do `.htaccess`).
- Próximo projeto: Actionbox Services.

## 2026-12-20 – SEO técnico (todas as 56 páginas, raiz e publicar/)
- Social: og:image:width/height/alt e twitter:title/description/image/card em todas as páginas (suporte.html ganhou og:image).
- Home: JSON-LD unificado (@graph) com Organization/ProfessionalService (telefone, e-mail, sameAs, contactPoint) + WebSite.
- Desempenho: Google Fonts sem bloquear renderização; loading="lazy" nas imagens abaixo da dobra.
- Novo 404.html (noindex) + ErrorDocument; .htaccess com compressão e cache de assets.

## 2026-12-20
### Rodapé (todas as 18 páginas, raiz e `publicar/`)
- Coluna **Soluções** agora agrupada por categoria:
  - ERPs: E-millennium, Linx ERP, Seta Digital, Microvix
  - Programa de fidelidade: Reshop
  - Conciliador de cartão: Equals
  - Emissor de boletos via API: PlugBoleto
  - Ecommerce e marketplace: Linx Commerce, Plugg.To
- Coluna **Mais**: Actionbox Intelligence, Consultoria, Diagnóstico empresarial, Sites e aplicativos, Cases, Suporte, Sobre nós, Contato.

### Formulário de contato
- `index.html`: formulário enviava para lugar nenhum; agora faz POST (fetch) em `contato.php`.
- `contato.php` (novo): valida os campos, usa campo oculto anti-spam e limite de 1 envio/30 s, e envia e-mail para comercial@actionboxsistemas.com.br via `mail()`. O remetente é site@actionboxsistemas.com.br (o endereço deve existir no domínio).
- Próximo passo planejado: enviar o lead também para a API do CRM.

### Rodapé – nova ordem de Soluções (2026-12-20)
- ERPs: E-millennium, Linx ERP, Seta Digital, Microvix
- Ecommerce e Marketplace: Linx Commerce, Plugg.To
- Outras soluções: Reshop, Equals, PlugBoleto

### Seção "Por que a Actionbox" (index) – 2026-12-20
- Título: "Ajudamos a sua empresa a organizar os processos".
- Os 5 itens agora ficam em 2 colunas (o 5º ocupa a linha inteira); em celular voltam para 1 coluna.

### Painel "Resultados que buscamos com você" (index) – 2026-12-20
- Redução de retrabalho 98%, Integração entre canais 100%, Satisfação do suporte 92% (Visibilidade do estoque segue 90%).
- Removida a frase "Valores ilustrativos".

### Menu Soluções (cabeçalho) – 2026-12-20
- Agora igual ao rodapé: ERPs, Ecommerce e Marketplace e Outras soluções (Reshop, Equals, PlugBoleto), nas 18 páginas.

### microvix.html – 2026-12-20
- "Soluções que funcionam junto com o Microvix": incluído o card do Equals (4 cards em linha no desktop).

### Menu Soluções (index) – descrições curtas – 2026-12-20
- E-millennium: ERP omnichannel; Microvix: ERP em nuvem para lojas e redes; Seta Digital: ERP especialista para lojas de calçados; Linx ERP: Gestão empresarial completa; Linx Commerce: E-commerce completo para varejo; Plugg.To: Hub de integração com marketplaces; Reshop: Fidelidade, cashback e promoções; Equals: Conciliação de cartões e financeiro; PlugBoleto: API para emissão de boletos.

### Backup e documentação – 2026-12-20
- Criado backup/site-no-ar-2026-12-20/ (site público como estava no ar) e README.md com estrutura, forma de publicar, formulário e pendências.

### Imagens de produto – 2026-12-20
- microvix.html: tela do painel de faturamento dentro da seção "O que é o Linx Microvix" (sem seção nova). Arquivo em assets/produtos/. Fotos de produto das demais soluções entram do mesmo jeito.

### sobre-nos.html – Ecossistema Linx/TOTVS e Napse – 2026-12-20
- Nova faixa escura "Faça parte de um ecossistema de sucesso" (credibilidade Linx/TOTVS) com o card "Tecnologia Napse" e o botão "Explore a atuação da Napse" (https://napse.global/, abre em nova aba). Textos adaptados para a voz da Actionbox.

### Blog – 2026-12-20
- Novo blog (blog.html + blog/*.html, 12 artigos originais) sobre varejo, ERP, PDV, promoções, OMS e omnichannel. Temas inspirados nas categorias do mercado; textos próprios, escritos para SEO e ligados às soluções da Actionbox (não é cópia de nenhum site). Capas em SVG originais (assets/blog/). CSS compartilhado em assets/blog/blog.css.
- SEO por artigo: title, description, canonical, Open Graph/Twitter, JSON-LD (BlogPosting + BreadcrumbList), H1 único, links internos para as soluções. URLs adicionadas ao sitemap.xml.
- Link "Blog" no menu das 18 páginas.

### Blog, lote 2 – 2026-12-20
- +24 artigos originais (total 36), incluindo as categorias Ship from store e Prateleira Infinita. Sitemap com 55 URLs.
- Pacote de publicação pronto (blog-publish2.tgz, fora do repositório); publicação na Hostinger pendente de novo login do conector.

### Microvix – banner principal – 2026-12-20
- Imagem 01 (notebook + celular com painel de faturamento) no banner da página microvix.html (assets/produtos/microvix-hero.png). Desktop: ao lado do texto; celular: abaixo dos botões.

### Microvix Vision e VisioLens – 2026-12-20
- Nova página microvix-vision.html (ERP/PDV para óticas + aplicativo VisioLens), com conteúdo do material oficial da Linx, imagens, FAQ e dados estruturados. Adicionada ao menu Soluções (ERPs) e ao rodapé de todas as páginas, e ao sitemap.

### Menu – 2026-12-20
- Ordem do menu: Sobre nós, Soluções, Serviços, Cases, Blog, Suporte (todas as páginas e o blog).
- Menu Soluções abre na horizontal, em 3 colunas (ERPs, Ecommerce e Marketplace, Outras soluções). No celular continua em lista.

- Banner do Microvix Vision: logo da Linx removida da imagem.

- Microvix: em "O que é o Linx Microvix", imagem ao lado do texto e o bloco "Implantação com a Actionbox" abaixo (largura total).

- Microvix: título do banner em 2 linhas; imagem do banner reposicionada (canto inferior direito, 36% da largura) para não sobrepor o texto.

### Fotos nas soluções – 2026-12-20
- Fotos (banco de imagens): ótica no Microvix Vision, loja de calçados no Seta Digital, loja de moda no E-millennium e clientes em loja de moda no Microvix. Nas três primeiras, "Visão geral" ficou com a foto ao lado do texto e o bloco "Implantação com a Actionbox" abaixo; no Microvix a foto está em "Ideal para".

- Fotos (suas, da pasta IMAGENS SHUTTERSTOCK): Reshop, Equals e Linx ERP em "Visão geral" (foto ao lado do texto, bloco de implantação abaixo). No E-millennium a foto de loja de moda foi trocada pela do centro de distribuição.

- Rodapé: nova coluna "Institucional" (Sobre nós, Cases, Suporte, Contato). "Sobre nós" saiu do menu do cabeçalho em todas as páginas (inclui blog).

## 2026-12-20 - URLs limpas e segurança
- Links internos sem "index.html": agora apontam para "/" , "/#contato" e "/#solucoes". `/index.html` redireciona (301) para `/` e o domínio sem "www" redireciona para "www".
- Novo `.htaccess`: sem listagem de pastas, bloqueio de arquivos ocultos/de bastidores, cabeçalhos de segurança (HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP, X-Robots-Tag noai), bloqueio por User-Agent de robôs de treinamento de IA e programas de cópia de site.
- `robots.txt`: lista de robôs de IA proibidos e `Disallow: /contato.php`.
- `contato.php`: só aceita envio vindo do próprio site (Origin/Referer), limite de 5 envios/hora por IP, cookie de sessão seguro, cabeçalhos nosniff/no-store.

## 2026-12-20 - Landing pages de conversão
- 7 landing pages, uma por subdomínio (pasta do repositório em `landing-pages/`, gerador em `ferramentas/lp-build.js`, conteúdo em `ferramentas/lp-data.js`):
  - calçados (`xn--calados-wxa`, aparece como calçados.actionboxsistemas.com.br) → Seta Digital
  - confeccoes → Linx ERP / e-millennium
  - moda → Microvix
  - oticas → Microvix Vision e VisioLens
  - intelligence → Actionbox Intelligence
  - sitescorporativos → Sites e aplicativos
  - mkt → Linx Reshop (marketing e fidelização)
- Cada página: formulário no topo, dores e solução, "como funciona", FAQ com dados estruturados, WhatsApp fixo, barra fixa no celular, SEO próprio (canonical, sitemap, robots) e `.htaccess` com cabeçalhos de segurança e bloqueio de robôs de IA.
- Formulário de cada landing envia por `contato.php` próprio (aceita subdomínios, registra a landing de origem, o porte e a campanha UTM). Já dispara eventos `generate_lead` (GA), `Lead` (Meta Pixel) e `dataLayer` se esses scripts forem instalados.
- Menu: nova coluna "Por segmento" em Soluções (Calçados, Confecções, Moda, Óticas); em Serviços, "Actionbox Intelligence" e "Sites e aplicativos" agora levam às landing pages e foi criado "Marketing e fidelização". Rodapé atualizado.

- Rodapé reordenado: Institucional, Soluções, Mais e Contato. O grupo "Outras soluções" (Reshop, Equals, PlugBoleto) passou para baixo de "Mais".

- Rodapé: o grupo "Por segmento" (Calçados, Confecções, Moda, Óticas) saiu de Soluções e ficou abaixo de Institucional.

- Segmentos (home): novos cards Frigoríficos e açougues, Distribuidoras e Fábricas. Rodapé: link "Outros" abaixo de Óticas, que leva à seção Segmentos (/#segmentos).

- Rodapé: o título "ERPs" (em Soluções) agora é um link para a seção Soluções da página inicial (/#solucoes).

- Formulários: as 18 páginas internas agora enviam de verdade pelo contato.php (antes só mostravam a mensagem). contato.php (site e 7 landing pages) envia por SMTP autenticado com site@actionboxsistemas.com.br quando a senha estiver em domains/actionboxsistemas.com.br/.ab-smtp.php (fora do site); sem ela, usa o envio simples anterior.

- Landing pages: no celular, os logos de marcas ficam em 3 por linha e menores.
