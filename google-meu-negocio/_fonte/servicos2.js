const S=[
['Implantação e treinamento de sistemas de gestão (ERP)','Implantação, treinamento e suporte de ERPs Linx para varejo e indústria: e-millennium, Microvix, Linx ERP e SetaDigital. Diagnóstico, parametrização, migração de dados, capacitação da equipe e acompanhamento após a entrada em produção.'],
['E-commerce e marketplaces','Loja virtual com Linx Commerce (B2C, B2B e omnichannel) e integração com mais de 70 marketplaces pelo Plugg.To, com estoque, preços e pedidos sincronizados com o seu ERP. Implantação, treinamento e suporte pela Actionbox.'],
['Implantação de processos de vendas','Organização da rotina comercial e do PDV, com metas, indicadores, promoções, cashback e programa de fidelidade (Linx Reshop), além de reengajamento de clientes por WhatsApp e SMS. Processos desenhados, documentados e treinados com a equipe.'],
['Implantação de processos financeiros','Organização de contas a pagar e receber, fluxo de caixa, plano de contas e centros de custo, com conciliação de cartões (Equals) e emissão de boletos por API (PlugBoleto) integradas ao ERP, para menos trabalho manual e mais controle.'],
['Implantação de processos de compras','Estruturação do processo de compras com base em giro, cobertura e saldos do estoque, para comprar melhor e reduzir rupturas e itens parados. Definição de rotinas, responsáveis e indicadores, com treinamento da equipe.'],
['Gestão de estoque','Estruturação e controle de estoque: cadastro unificado de produtos, grade de tamanhos e cores, inventário, transferências entre lojas e acompanhamento de saldos em tempo real, com os sistemas Linx e consultoria de processos.'],
['Gestão de produção','Controle do processo produtivo da indústria com o Linx ERP e o módulo MRP: planejamento, ordens de produção, custos e integração com estoque, financeiro e fiscal. Implantação, treinamento e acompanhamento pela Actionbox.'],
['Fullcommerce e operação logística','ERP e logística para operações de fullcommerce, com e-millennium, WMS e TMS próprios: separação, expedição e rastreamento integrados ao pedido, estoque unificado entre canais e integração com operadores logísticos.'],
['Vendas online e omnichannel','Venda em loja física, e-commerce e marketplaces com estoque e pedidos unificados: entrega e retirada pelas lojas, prateleira infinita e site in store. Implantação das soluções Linx e consultoria para a sua estratégia de canais.']];
let md='# Serviços do Google Meu Negócio (versão por necessidade)\n\n';let ok=true;
for(const [n,d] of S){if(d.length>300||n.length>120)ok=false;md+=`## ${n}\n${d}\n\n*(${d.length} caracteres)*\n\n`}
require('fs').writeFileSync('servicos-descricoes-v2.md',md);
console.log(ok?'ok':'EXCEDE');S.forEach(([n,d])=>console.log(d.length,n.length,n))
