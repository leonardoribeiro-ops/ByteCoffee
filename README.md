# ByteCoffee — versão MongoDB

Esta versão substitui a conexão MySQL por MongoDB. O front-end foi mantido e as rotas existentes da área do cliente, pedidos, rastreamento e catálogo continuam disponíveis.

## Requisitos
- Node.js
- MongoDB Community Server em execução (ou MongoDB Atlas)
- MongoDB Compass (opcional, para visualizar os dados)

## Instalação
1. Instale/inicie o MongoDB Community Server. O Compass sozinho não é o servidor do banco.
2. Copie `.env.example` para `.env` (ou use as configurações padrão `mongodb://127.0.0.1:27017`).
3. No terminal, dentro desta pasta, execute `npm install`.
4. Execute `npm start`.
5. Abra `http://localhost:3000`.

Na inicialização, o sistema cria os índices e garante que as 10 categorias e os 44 produtos-base de `seed.json` existam no banco, sem duplicar os registros já cadastrados.

## Coleções
- `clientes`: contas, hash de senha e indicação VIP.
- `sessoes`: sessões com expiração automática.
- `categorias`: categorias do catálogo.
- `produtos`: catálogo e estoque.
- `pedidos`: pedido, endereço, itens e pagamento embutidos no documento.
- `avaliacoes`: avaliações verificadas de pedidos entregues.

## Importante sobre dados antigos
Os clientes e pedidos que estavam no MySQL não são transferidos automaticamente. Esta versão inicia com as coleções de clientes/pedidos vazias. Os 44 produtos do arquivo SQL fornecido foram convertidos para `seed.json` e serão cadastrados automaticamente. Guarde o arquivo `banco_de_dados.sql` como cópia de referência; ele não é executado pelo MongoDB.

## Atualizar status de pedido pelo MongoDB Compass
Abra a coleção `pedidos`, localize o documento pelo campo `codigo` e altere `status` para um destes valores:
`aguardando_pagamento`, `pago`, `em_separacao`, `enviado`, `em_rota`, `entregue`, `cancelado`.

Os pagamentos são demonstrativos: não existe cobrança real nem confirmação automática por operadora.


RECURSOS DE SIMULACAO DE ENTREGA E FRETE
- O CEP e consultado pelo ViaCEP para preencher o endereco.
- O frete e uma estimativa academica calculada por faixas de CEP, regiao, distancia aproximada a partir da loja em Campinas/SP e quantidade de itens. Compras a partir de R$ 400,00 recebem frete gratis demonstrativo. A loja fica na Av. da Saudade, 125 - Pte. Preta, Campinas - SP, 13041-670.
- A estimativa nao consulta transportadoras e nao representa preco ou prazo real.
- Depois de criar um pedido, confirme o pagamento demonstrativo na Área do Cliente. O servidor avança automaticamente as etapas e a tela atualiza sem precisar recarregar a página. Quando o pedido estiver em rota, confirme o recebimento para liberar a avaliação.
FLUXO AUTOMÁTICO DE PEDIDOS (SIMULAÇÃO)
Após registrar o pedido, o cliente deve clicar em “Confirmar pagamento (simulação)” na Área do Cliente. O sistema não cobra valores reais. A partir dessa confirmação, o status avança automaticamente a cada 1 minuto: Pagamento confirmado → Em separação → Enviado → Em rota. Quando estiver em rota, somente o cliente conectado pode clicar em “Confirmar que recebi a entrega”. Depois disso, o sistema direciona para a área de avaliações e seleciona o pedido entregue. As avaliações de demonstração são fictícias e aparecem com o selo “Exemplo demonstrativo” e a indicação “Conteúdo ilustrativo”; a média considera apenas compras verificadas.


## Aviso automático de estoque zerado

Quando uma venda reserva a última unidade de um produto, o servidor envia um aviso ao endereço configurado em `ADMIN_EMAIL`, usando o Resend. Configure `RESEND_API_KEY`, `EMAIL_FROM` e `ADMIN_EMAIL` no ambiente do Render. Consulte `AVISO_ESTOQUE_ADMIN.txt` para testar e entender a limitação do remetente de teste do Resend.
