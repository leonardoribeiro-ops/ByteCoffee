# ByteMind — Loja virtual demonstrativa

## Requisitos
- Navegador atualizado.
- Visual Studio Code (recomendado).
- Extensão Live Server para executar a interface localmente.
- MySQL Server 8.0 ou superior e MySQL Workbench (para criar/consultar o banco).

## Estrutura
- `index.html`: estrutura da loja e etapas de checkout.
- `css/style.css`: estilos e responsividade.
- `js/script.js`: catálogo, carrinho, recomendações, assistente e checkout demonstrativo.
- `banco_de_dados.sql`: criação do banco `bytemind`, tabelas e dados iniciais.
- `README.md`: este guia.

## Como executar a interface
1. Extraia o ZIP em uma pasta.
2. Abra a pasta `ByteMind_corrigida` no VS Code.
3. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
4. A loja será aberta no navegador. É necessário internet para carregar as imagens externas dos produtos.

Também é possível abrir `index.html` diretamente no navegador, mas o Live Server é recomendado.

## Como criar o banco de dados
### MySQL Workbench
1. Inicie o MySQL Server e abra o Workbench.
2. Conecte-se à instância local.
3. Abra `banco_de_dados.sql` em **File > Open SQL Script**.
4. Execute o script (ícone de raio).
5. Atualize o painel **Schemas** e confirme a criação do schema `bytemind`.

### Terminal
Na pasta do projeto, execute:

```bash
mysql -u root -p < banco_de_dados.sql
```

Informe a senha do usuário MySQL quando solicitada. O script cria o banco e as tabelas e insere categorias e produtos iniciais.

## Estrutura do banco
- `clientes`: identificação e contato dos compradores.
- `enderecos`: endereços vinculados aos clientes.
- `categorias`: categorias do catálogo.
- `produtos`: catálogo, preços e estoque.
- `pedidos`: dados gerais e situação do pedido.
- `itens_pedido`: produtos, quantidades e preços registrados em cada pedido.
- `pagamentos`: método, valor, situação e referência da transação.

As chaves estrangeiras garantem os relacionamentos entre clientes, endereços, pedidos, itens, produtos e pagamentos.

## Como testar a finalização da compra
1. Adicione um ou mais produtos ao carrinho.
2. Abra **Carrinho > Finalizar compra**.
3. Preencha nome, e-mail e telefone.
4. Informe o endereço de entrega.
5. Escolha PIX, cartão de crédito ou boleto e confirme.
6. A tela apresenta um código de pedido demonstrativo.

## Limitação importante do protótipo
A finalização da compra funciona no navegador para demonstrar o fluxo da identificação à escolha do pagamento. O pedido de demonstração fica salvo no `localStorage` do navegador. **O site ainda não está conectado ao MySQL e não realiza cobranças nem pagamentos reais.**

Para uso real, é necessário desenvolver um backend/API que valide os dados, grave clientes, endereços, pedidos, itens e pagamentos no MySQL e integre um provedor de pagamento. Dados de cartão não devem ser coletados ou armazenados diretamente por este protótipo.


## Pagamentos demonstrativos e acompanhamento de pedidos

- Na etapa de pagamento, selecionar PIX exibe um QR Code visual demonstrativo. O conteúdo não é um payload PIX válido e não recebe dinheiro.
- Selecionar boleto exibe um código de barras e uma sequência numérica fictícios, que não podem ser pagos.
- Cartão de crédito exibe somente orientações; o protótipo não coleta dados de cartão.
- Depois de confirmar o pedido, o cliente recebe um código de pedido e pode consultar o andamento na área “Acompanhar pedido”, usando o código e o mesmo e-mail informado na compra.
- A consulta permite simular a confirmação do pagamento para apresentação/testes. Essa ação altera apenas o status local e não comprova uma transação.
- Pedidos e status ficam no `localStorage` do navegador utilizado. Não existe conta de cliente, sincronização entre dispositivos, backend, emissão real de boleto ou integração PIX/cartão.

Para pagamentos reais, conecte o checkout a um gateway de pagamento (por exemplo, Mercado Pago, PagBank ou outro provedor), gere cobranças no servidor e atualize o status por webhook autenticado. Nunca confie em status de pagamento enviado apenas pelo navegador.


## Catálogo ampliado para montagem de PC

A vitrine inclui agora placas-mãe, fontes, gabinetes, refrigeração, armazenamento,
monitores, headsets, webcams, caixas de som, nobreak e cabos. A seção "Montar PC"
apresenta uma lista dos componentes essenciais e atalhos para as categorias.

Os preços e estoques do projeto são dados demonstrativos. Antes de montar uma
configuração real, confira compatibilidade de soquete, memória, dimensões do
gabinete, conectores e potência da fonte.

O catálogo inicial também foi atualizado em `banco_de_dados.sql`.


Catálogo do protótipo: 30 produtos em 10 categorias.


## Persistência de clientes e pedidos no MySQL

A versão atualizada grava os dados do cliente, endereço, pedido, itens e pagamento nas tabelas já existentes do banco `bytecoffee`. O cliente acompanha a compra pelo código do pedido e pelo mesmo e-mail informado no checkout.

### Configuração
1. Mantenha o seu arquivo `.env` local com as credenciais que já funcionam. O arquivo `.env` não é distribuído neste ZIP por conter senha.
2. Se precisar criar um `.env`, use `.env.example` como modelo e preencha com as configurações locais do MySQL.
3. Não execute novamente `banco_de_dados.sql` em um banco que já tenha dados: o script de criação pode apagar e recriar tabelas.
4. Na pasta do projeto, execute `node server.js` e abra `http://localhost:3000` (não use Live Server para testar as rotas da API).
5. Faça uma compra de teste com dados fictícios e consulte o pedido usando o código gerado e o e-mail informado.

### Observações importantes
- Nesta versão, o cliente é identificado pelo e-mail no checkout. Ainda não existe login com senha/conta autenticada.
- O pagamento continua sendo demonstrativo; nenhum PIX, boleto ou cartão é cobrado. Não informe dados reais de cartão.
- O estoque é reduzido quando o pedido é registrado.
- Para mudar o andamento manualmente no MySQL Workbench, use `UPDATE pedidos SET status = 'em_separacao' WHERE codigo = 'CODIGO_DO_PEDIDO';`. Os status permitidos são `aguardando_pagamento`, `pago`, `em_separacao`, `enviado`, `entregue` e `cancelado`.
- Cupons e descontos ainda são recursos demonstrativos; antes de uma loja real, a validação do cupom precisa ser feita no servidor.


RECURSOS DE SIMULACAO DE ENTREGA E FRETE
- O CEP e consultado pelo ViaCEP para preencher o endereco.
- O frete e uma estimativa academica calculada pela regiao/UF e quantidade de itens. Compras a partir de R$ 1.500,00 recebem frete gratis demonstrativo.
- A estimativa nao consulta transportadoras e nao representa preco ou prazo real.
- Depois de criar um pedido e entrar na Area do Cliente, use o botao "Simular próxima etapa" para avançar: aguardando pagamento -> pagamento confirmado -> em separação -> enviado -> em rota -> entregue.
- A simulacao altera o status salvo no MongoDB e atualiza a linha de acompanhamento. Nenhum pagamento ou envio real acontece.

ATUALIZAÇÃO: AVALIAÇÃO APÓS ENTREGA E GRUPO VIP
- Ao simular a última etapa (Entregue), a página direciona automaticamente para a seção de avaliações e seleciona o pedido entregue.
- Só é possível avaliar um pedido entregue pertencente à conta conectada.
- Cada pedido aceita uma única avaliação; as avaliações são salvas na coleção MongoDB 'avaliacoes' e exibidas publicamente como compra verificada.
- Para ativar o VIP, entre na Área do Cliente e depois envie o formulário Grupo VIP. Nome e e-mail são preenchidos com os dados da conta. O servidor confirma o VIP na conta e libera VIP10 somente para essa conta.
- Se uma conta já for VIP, a página informa que o benefício já está ativo.
FLUXO AUTOMÁTICO DE PEDIDOS (SIMULAÇÃO)
Após registrar o pedido, o cliente deve clicar em “Confirmar pagamento (simulação)”. O sistema não cobra valores reais. A partir dessa confirmação, o status avança automaticamente a cada 1 minuto: Pagamento confirmado → Em separação → Enviado → Em rota. Quando estiver em rota, somente o cliente conectado pode clicar em “Confirmar que recebi a entrega”. Depois disso, o sistema direciona para a área de avaliações e seleciona o pedido entregue. As avaliações de demonstração são fictícias e aparecem com o selo “Exemplo demonstrativo” e a indicação “Conteúdo ilustrativo”; a média considera apenas compras verificadas.
