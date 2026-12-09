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


Catálogo do protótipo: 30 produtos em 10 categorias.
