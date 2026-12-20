# Como ativar o Google Analytics / Tag Manager no site

O site já está preparado. Enquanto os IDs estiverem vazios, **nada é carregado e o aviso de cookies não aparece**.

## 1. Criar as contas (no Google, com a conta da empresa)
1. **Google Tag Manager** (tagmanager.google.com): crie uma conta e um contêiner "Web". Copie o ID `GTM-XXXXXXX`.
2. **Google Analytics 4** (analytics.google.com): crie a propriedade e um fluxo de dados Web com `https://www.actionboxsistemas.com.br`. Copie o ID `G-XXXXXXXXXX`.

## 2. Colocar o ID no site
Edite **somente** `assets/tags-config.js` (na raiz e em `publicar/assets/`):

```js
window.ACTIONBOX_TAGS = { gtm: "GTM-XXXXXXX", ga4: "" };
```
- **Com Tag Manager (recomendado):** preencha só `gtm` e configure a tag GA4 dentro do GTM (tipo "Tag do Google", ID `G-...`, acionador "All Pages").
- **Sem Tag Manager:** deixe `gtm` vazio e preencha só `ga4`.
- Envie o arquivo ao site. O aviso de cookies passa a aparecer e o Google só carrega depois do "Aceitar" (Consent Mode v2).

## 3. Conversões (dentro do Tag Manager)
Crie acionadores e eventos para:
| Evento | Como detectar |
|---|---|
| Clique no WhatsApp | Clique em link cujo URL contém `wa.me` |
| Clique no telefone | Clique em link cujo URL começa com `tel:` |
| Clique no e-mail | Clique em link cujo URL começa com `mailto:` |
| Envio do formulário | Formulário de contato (o envio usa `contato.php`; use o acionador "Envio de formulário" ou um evento personalizado) |

No GA4, marque esses eventos como **Eventos-chave** (conversões).

## 4. Vincular
- GA4 ↔ Search Console (Admin > Vínculos de produtos).
- GA4 ↔ Google Ads, e importe as conversões para as campanhas.

## 5. Testar
- Tag Manager: botão **Visualizar**; abra o site, clique em "Aceitar" e confira as tags disparando.
- GA4: Relatórios em tempo real.

## O que já está liberado no servidor
A política de segurança (`.htaccess`) já permite `googletagmanager.com` e `google-analytics.com`. Nenhum outro ajuste é necessário.
