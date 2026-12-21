# Tarefas: configurar o Google para actionboxsistemas.com.br

Situação em 2026-12-20: o SEO técnico do site está publicado (títulos, descriptions, canonical,
Open Graph, schema, sitemap com 56 URLs, robots.txt, 404). Falta tudo que depende de login.

Site canônico: `https://www.actionboxsistemas.com.br/` (o domínio sem www redireciona para ele).

## 0. Antes de começar (decisões e dados)
- [ ] Definir uma conta Google da empresa (e-mail corporativo, não pessoal) que será dona de tudo
- [ ] Reunir o endereço físico completo, horário de atendimento e categoria do negócio (para Meu Negócio e schema)
- [ ] Decidir se o atendimento é em local físico ou só online (muda o tipo de perfil no Meu Negócio)
- [ ] Ter acesso ao DNS do domínio (hPanel > Domínios > DNS) para a verificação

## 1. Google Search Console (prioridade 1)
- [ ] Criar propriedade do tipo **Domínio** `actionboxsistemas.com.br` (cobre www, sem www e subdomínios)
- [ ] Verificar pelo **registro TXT no DNS** (não altera o site e não esbarra na política de segurança CSP)
- [ ] Enviar o sitemap: `https://www.actionboxsistemas.com.br/sitemap.xml`
- [ ] Inspecionar a URL da home e pedir indexação
- [ ] Pedir indexação das páginas de soluções (e-millennium, Microvix, Linx ERP, Seta Digital, Linx Commerce, Reshop, Plugg.To, PlugBoleto, Equals, Intelligence, Consultoria)
- [ ] Conferir o relatório **Páginas** (indexadas x não indexadas) após 3 a 7 dias
- [ ] Conferir **Experiência > Core Web Vitals** e **Dados estruturados** após ~2 semanas
- [ ] Adicionar outros responsáveis (sócios/agência) em Configurações > Usuários

## 2. Google Analytics 4
- [ ] Criar conta e propriedade GA4, com fluxo de dados web para `https://www.actionboxsistemas.com.br`
- [ ] Instalar a tag (ver nota de segurança abaixo)
- [ ] Marcar como conversão (eventos-chave): envio do formulário de contato, clique no WhatsApp (`wa.me`), clique em telefone (`tel:`), clique em e-mail (`mailto:`)
- [ ] Vincular o GA4 ao Search Console (Admin > Vínculos de produtos)
- [ ] Definir retenção de dados de 14 meses e excluir tráfego interno (IP do escritório)

## 3. Google Tag Manager (recomendado, no lugar de colar tags na mão)
- [ ] Criar contêiner Web e instalar o código nas 56 páginas
- [ ] Configurar no GTM: tag GA4, eventos de clique (WhatsApp, telefone, e-mail) e envio de formulário
- [ ] Testar com o modo Visualização antes de publicar o contêiner

## 4. Google Meu Negócio (Perfil da Empresa)
- [ ] Criar/reivindicar o perfil "Actionbox Sistemas e Consultoria"
- [ ] Preencher categoria principal e secundárias, endereço, telefone `(38) 2100-0740`, site, horários e áreas atendidas
- [ ] Verificar o perfil (código por correio, telefone ou vídeo)
- [ ] Subir logo, capa e fotos reais; cadastrar serviços/produtos (ERPs, e-commerce, consultoria)
- [ ] Pedir avaliações a clientes ativos e responder todas
- [ ] Depois: acrescentar o endereço no schema da home (`PostalAddress`) com os mesmos dados do perfil

## 5. Bing Webmaster Tools (rápido)
- [ ] Importar o site direto do Search Console
- [ ] Enviar o mesmo sitemap

## 6. Verificações de qualidade (depois de indexar)
- [ ] PageSpeed Insights da home e de 2 páginas de solução (meta: Desempenho acima de 80 no celular)
- [ ] Teste de Resultados Rich (search.google.com/test/rich-results) na home e em 1 post do blog
- [ ] Teste de dispositivos móveis / Lighthouse no Chrome
- [ ] Pesquisar `site:actionboxsistemas.com.br` e conferir quantas páginas aparecem
- [ ] Verificar `X-Robots-Tag` e `robots.txt`: o site permite Google e Bing; só robôs de treinamento de IA estão bloqueados

## 7. Google Ads (opcional)
- [ ] Criar conta Google Ads e vincular ao GA4
- [ ] Importar as conversões do GA4
- [ ] Definir palavras-chave: "ERP para varejo", "Microvix", "Linx e-millennium", "sistema para loja de calçados" etc.

## 8. Rotina contínua
- [ ] Toda semana: olhar Search Console (consultas, cliques, erros)
- [ ] Todo mês: publicar 1 a 2 posts novos no blog e atualizar o `sitemap.xml` (campo lastmod)
- [ ] Todo mês: revisar posição das palavras-chave principais e páginas que mais convertem
- [ ] Ao criar página nova: título único, description de 120 a 155 caracteres, canonical, entrada no sitemap

## Concluído em 2026-12-20 (técnico, sem login)
- [x] Auditoria: 56 URLs do sitemap com status 200, redirecionamentos http/www corretos, compressão Brotli ativa, nenhum link quebrado, JSON-LD válido, canonicals corretos
- [x] Lighthouse (home, celular): Desempenho 100, SEO 100, Boas práticas 100, Acessibilidade 91
- [x] Código de Analytics/Tag Manager pronto e Consent Mode v2 + aviso de cookies (LGPD): ver `google-ads-seo/ativar-acompanhamento.md`
- [x] CSP liberada para Google Tag Manager e Analytics
- [x] IndexNow: 56 URLs enviadas ao Bing e Yandex
- [x] Plano de Google Ads e palavras-chave: `google-ads-seo/`

## Pendências técnicas do site (a resolver quando retomar)
- [x] ~~**Política de segurança (CSP) no `.htaccess` bloqueia o Google Analytics e o Tag Manager.** Antes de instalar qualquer tag é preciso liberar em `script-src` (`https://www.googletagmanager.com`), `connect-src` (`https://*.google-analytics.com`, `https://*.analytics.google.com`, `https://*.googletagmanager.com`) e `img-src` (já aceita `https:`). Sem isso as tags não funcionam~~ (resolvido)
- [ ] Títulos acima de 60 caracteres (vários no blog e em cases, e-millennium, Linx Commerce) podem ser cortados no Google; decidir se encurta
- [ ] Faltam `width` e `height` em cerca de 30 imagens da home (evita saltos de layout)
- [x] Compressão verificada: Brotli ativo
- [ ] Adicionar endereço ao schema da home depois do passo 4
- [x] Aviso de cookies/LGPD: implementado (aparece quando os IDs forem preenchidos)

## Pendência: WhatsApp nas landing pages (CONCLUÍDA em 2026-12-20)
- [x] O site principal usa o WhatsApp Business **(38) 2100-0740** (`wa.me/553821000740`) desde 2026-12-20.
- [x] As landing pages (`landing-pages/*` e `ferramentas/lp-build.js`) ainda usam o número antigo **(38) 99142-0242**. Trocar **depois** que o usuário terminar de avaliar cada uma (as landing pages não devem ser alteradas antes disso).

## Onde paramos (2026-12-20) · continuar amanhã
Feito:
- [x] Search Console: domínio verificado (TXT no DNS), sitemap enviado (56 páginas, 0 erros), home com indexação solicitada
- [x] Tag Manager `GTM-NJMN4D9Z` no site (com aviso de cookies/Consent Mode) e tag do GA4 `G-YFX7K208HB` publicada
- [x] Conversões publicadas no Tag Manager: click_whatsapp, click_telefone, click_email, generate_lead (formulário envia o evento pelo dataLayer)
- [x] WhatsApp do site e das landing pages trocado para (38) 2100-0740 (WhatsApp Business); ícone oficial no botão flutuante e no card da home

Próximos passos (na ordem):
1. [ ] Analytics: Admin > Exibição de dados > Eventos > aba Eventos-chave > Novo evento-chave: criar `generate_lead`, `click_whatsapp`, `click_telefone`, `click_email` (os padrão close_convert_lead, purchase, qualify_lead não são nossos; desativar purchase). Não usar "Criar evento".
2. [ ] Testar em aba anônima (Aceitar cookies; clicar WhatsApp, telefone, e-mail; enviar formulário) e ver em Relatórios > Tempo real
3. [ ] Analytics: vincular ao Search Console (Admin > Vínculos de produtos); retenção de dados 14 meses
4. [ ] Search Console: em 7 dias ver Páginas (erros/indexadas); em 14 dias ver Desempenho; pedir indexação de microvix, erp-e-millennium, linx-commerce, consultoria
5. [ ] Google Meu Negócio: criar perfil (negócio com área de atuação, endereço oculto), verificar, enviar logo/capa/galeria, publicar as 12 postagens (2 por semana) usando (38) 2100-0740. Material em google-meu-negocio/
6. [ ] Google Ads (só depois do 1): conta, vincular GA4, importar conversões, campanhas do plano em google-ads-seo/
7. [ ] Opcional: Bing Webmaster Tools (importar do Search Console); revisar títulos acima de 60 caracteres (muda texto visível: só com aprovação)
Observação: existe um segundo contêiner GTM-53RKWPJR na conta; o site usa só o GTM-NJMN4D9Z.
