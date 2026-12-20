# Site Actionbox Sistemas

Site institucional da **Actionbox Sistemas e Consultoria** (franquia autorizada Linx/TOTVS).
No ar em: https://actionboxsistemas.com.br

## Como o site é feito

- **HTML estático escrito à mão**, sem WordPress, sem banco de dados e sem etapa de build.
- Um arquivo `.html` por página, CSS dentro de cada página e imagens em `assets/`.
- Único código de servidor: `contato.php` (envio do formulário por e-mail).
- Hospedagem: Hostinger (plano compartilhado/cloud), pasta `public_html` do domínio principal.

### Páginas (18)

| Grupo | Arquivos |
|---|---|
| Início | `index.html` |
| ERPs | `erp-e-millennium.html`, `microvix.html`, `erp-seta-digital.html`, `erp-linx.html` |
| Ecommerce e Marketplace | `linx-commerce.html`, `plugg-to.html` |
| Outras soluções | `linx-reshop.html`, `equals.html`, `plugboleto.html` |
| Serviços | `actionbox-intelligence.html`, `consultoria.html`, `diagnostico-empresarial.html`, `desenvolvimento-de-sites-e-aplicativos.html` |
| Institucional | `sobre-nos.html`, `cases.html`, `suporte.html`, `programa-finder.html` |

## SEO e Google

O SEO técnico está publicado. A configuração do Google (Search Console, GA4, Tag Manager, Meu Negócio, Bing) está listada em [`TAREFAS-GOOGLE.md`](TAREFAS-GOOGLE.md).

## Material do Google Meu Negócio

Pasta `google-meu-negocio/`: logo, capa, galeria de serviços, ilustrações, textos de serviços e arquivos de origem (`_fonte/`). Não vai para o site (fica fora de `publicar/`).

## Estrutura do repositório

```
.
├── publicar/                    cópia de trabalho do site (páginas, assets, contato.php)
├── *.html, assets/, ...         cópia equivalente na raiz (mantida em sincronia com publicar/)
├── backup/site-no-ar-2026-12-20/  fotografia do site exatamente como estava no ar nesta data
├── Imagens/, modelos/           materiais de apoio e modelos de layout
├── CHANGELOG.md                 histórico detalhado das alterações
└── README.md                    este arquivo
```

> A pasta `SKILLS/` (material de apoio) fica só no computador local e está no `.gitignore`.

## Backup

`backup/site-no-ar-2026-12-20/` contém as 18 páginas, `robots.txt`, `sitemap.xml`, `contato.php`
e todos os arquivos de `assets/` baixados do site público em **20/12/2026**, depois das alterações
do dia. Serve para restaurar o site: basta enviar o conteúdo dessa pasta para `public_html`.

Não fazem parte do backup:
- `app.actionboxsistemas.com.br` e `mkt.actionboxsistemas.com.br` (aplicações dos subdomínios,
  que ficam em `public_html/app` e `public_html/mkt`);
- arquivos que o servidor não entrega publicamente (código PHP é guardado no repositório).

O repositório também guarda o histórico completo: cada alteração é um commit.

## Como publicar uma alteração

1. Editar o arquivo na pasta de trabalho e conferir (abrir o `.html` no navegador).
2. Registrar no `CHANGELOG.md` e fazer commit.
3. Publicar na Hostinger.

**Atenção ao publicar:**
- A pasta `public_html` contém também `app/` e `mkt/` (subdomínios). **Nunca** use deploy que
  substitui o site inteiro (arquivo compactado ou "deploy from Git" na raiz), porque apagaria essas pastas.
- Publicar **arquivo a arquivo** (hPanel > Gerenciador de arquivos, FTP, ou edições pontuais via
  Hostinger MCP/CLI).
- Em 20/12/2026 o site no ar tinha HTML compactado, diferente da cópia local. As alterações
  foram feitas por edições de texto pontuais nas páginas do servidor. Antes de substituir um arquivo
  inteiro, compare com `backup/site-no-ar-2026-12-20/`.
- Mudanças de menu e rodapé repetem-se em **todas as 18 páginas**.

## Formulário de contato

- Formulário da página inicial (`index.html`, seção `#contato`) envia `POST` para `contato.php`.
- `contato.php` valida nome, e-mail e telefone; usa um campo oculto (`site`) como anti-spam; aceita
  1 envio a cada 30 s por sessão; envia o e-mail para **comercial@actionboxsistemas.com.br** com `mail()`.
- O remetente é `site@actionboxsistemas.com.br`. **Esse endereço precisa existir** (caixa ou alias) no
  domínio, senão a Hostinger pode barrar o envio.
- Os formulários das páginas internas ainda não enviam nada (só exibem "Obrigado"). Ligá-los ao
  `contato.php` é o próximo passo.

## Pendências e próximos passos

- Botão do **LinkedIn** no rodapé (falta o link da página da empresa).
- Ligar os formulários das páginas internas ao `contato.php`.
- Integração do formulário com o **CRM** (planejado: `POST` do lead para uma API do CRM, com a
  chave guardada no servidor, nunca no navegador).
- Painel para editar banners/textos sem mexer em código (hoje é edição de HTML).

## Histórico

Veja o [CHANGELOG.md](CHANGELOG.md).
