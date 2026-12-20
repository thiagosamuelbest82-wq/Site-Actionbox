const S=[
['Implantação do Linx e-millennium','ERP omnichannel para grandes varejistas, redes, D2C, atacado e indústria. Diagnóstico, implantação, integração com e-commerce e marketplaces, treinamento da equipe e suporte contínuo pela franquia autorizada Linx/TOTVS.'],
['Implantação do Linx Microvix','ERP em nuvem para lojas, redes e franquias: PDV, estoque por grade, compras, fiscal e financeiro com conta digital integrada. Implantamos o sistema, treinamos sua equipe e acompanhamos a operação.'],
['Implantação do Linx ERP','Gestão completa com financeiro, contábil, fiscal, estoque, logística, comercial e produção (MRP) para varejo e indústria. Consultoria para escolher a solução, implantação acompanhada, treinamento e suporte.'],
['Implantação do Linx SetaDigital','ERP especialista para lojas de calçados, com grade de tamanhos e cores, PDV e retaguarda integrados, crediário e análise de dados com a Seta IA. Implantação, treinamento e suporte para redes de 1 a 100 lojas.'],
['Microvix Vision para óticas','ERP e PDV para óticas: receituário, vendas de lentes e armações, ordem de serviço ao laboratório, antecipação financeira e aplicativo VisioLens. Implantação, treinamento e suporte pela Actionbox.'],
['Loja virtual com Linx Commerce','Plataforma de e-commerce completa para B2C, B2B, omnichannel e marketplace, com loja no ar em até 30 dias e mais de 200 parceiros integrados. Implantamos a plataforma e integramos ao seu ERP.'],
['Fidelidade e promoções com Linx Reshop','Motor de promoção aplicado direto no PDV, cashback automatizado, programa de fidelidade e reengajamento de clientes por WhatsApp e SMS. Configuramos regras, réguas de relacionamento e acompanhamos os resultados.'],
['Conciliação de cartões com Equals','Conciliação de vendas e cartões, auditoria automática de taxas, controle de chargebacks e fluxo de caixa com antecipações, com baixa automática no ERP. A Actionbox integra a Equals ao seu financeiro.'],
['Integração com marketplaces: Plugg.To','Hub que conecta seu ERP e sua loja a mais de 70 marketplaces, com catálogo, estoque, preços e pedidos sincronizados, nota fiscal e expedição automatizadas. Configuramos as conexões e acompanhamos a operação.'],
['Emissão de boletos por API: PlugBoleto','Emissão e registro de boletos em tempo real, com vários bancos em um único padrão e sem VAN bancária. Integramos o PlugBoleto ao seu ERP e financeiro para automatizar a cobrança.'],
['Consultoria e diagnóstico empresarial','Diagnóstico da operação, mapeamento de processos, organização financeira, estruturação de estoque e compras, plano de contas, indicadores e treinamento das equipes, com plano de ação e acompanhamento.'],
['Actionbox Intelligence: dashboards e metas','Plataforma de dashboards, indicadores, metas, alertas, DRE e simulador de vendas, com consultor virtual de IA. Funciona com qualquer ERP com API, como Linx Microvix e e-millennium.'],
['Desenvolvimento de sites e aplicativos','Sites institucionais, lojas virtuais integradas ao ERP, aplicativos web e mobile e integrações por API, com SEO, desempenho, hospedagem, manutenção e evolução contínua.'],
['Suporte e treinamento de sistemas Linx','Suporte local da franquia para os sistemas Linx, com treinamento de equipes, acompanhamento pós-implantação e canal de atendimento por WhatsApp. Também orientamos o acionamento do suporte da Linx.']];
let md='# Serviços do Google Meu Negócio\n\nNome até 120 caracteres; descrição até 300. Cadastre em Editar perfil > Serviços (ou Produtos).\n\n';
let ok=true;
for(const [n,d] of S){if(d.length>300||n.length>120)ok=false;md+=`## ${n}\n${d}\n\n*(${d.length} caracteres)*\n\n`}
require('fs').writeFileSync('../google-meu-negocio/servicos-descricoes.md',md);
console.log(ok?'todos dentro do limite':'EXCEDE');S.forEach(([n,d])=>console.log(d.length,n))
