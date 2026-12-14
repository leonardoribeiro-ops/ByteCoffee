# APRESENTAÇÃO DO BYTECOFFEE — 3 PESSOAS

**Tempo sugerido:** 8 a 10 minutos  
**Jeito de apresentar:** falar com calma, sem decorar palavra por palavra. Cada pessoa pode adaptar as frases para ficar natural.

## Antes de começar

Deixem o site aberto e testem antes:
- página inicial e catálogo;
- busca e categorias;
- área do cliente;
- painel administrativo;
- estoque de pelo menos um produto;
- carrinho e cálculo demonstrativo de frete;
- área de pedidos e avaliações.

**Importante:** o pagamento e a entrega são simulações acadêmicas. Não digam que existe cobrança real. O envio de e-mails depende das configurações e das limitações da conta do Resend usada na demonstração.

---

## Pessoa 1 — Apresentação, ideia e parte visual

**Fala:**

“Bom dia! Nosso projeto se chama ByteCoffee. Ele é um e-commerce demonstrativo voltado para a venda de peças, periféricos e acessórios de informática.

A ideia foi transformar uma loja de informática tradicional em uma loja online, onde o cliente consegue visualizar os produtos, pesquisar, comparar opções e montar o carrinho.

A gente organizou o site para ficar simples de navegar. Na página inicial temos o catálogo, as categorias e a busca. Também temos páginas e áreas para o cliente acompanhar a própria compra.

O catálogo possui 56 produtos divididos em 11 categorias. Cada produto tem informações como nome, descrição, preço e imagem. A paginação organiza a exibição para não deixar todos os produtos amontoados na mesma tela.

Agora vou mostrar rapidamente como o cliente navega pelo site.”

**Demonstração:**
1. Mostrar a página inicial.
2. Pesquisar um produto.
3. Abrir uma categoria.
4. Mostrar um produto e adicionar ao carrinho.
5. Mostrar a organização das páginas do catálogo.

**Transição:**

“Essa foi a parte que o cliente vê. Agora a próxima pessoa vai explicar como o sistema funciona por trás do site e onde os dados ficam armazenados.”

---

## Pessoa 2 — Banco de dados, API e servidor

**Fala:**

“Na parte técnica, o projeto foi desenvolvido com HTML, CSS e JavaScript no front-end. No back-end usamos Node.js com Express, que é responsável por receber as solicitações do site e aplicar as regras do sistema.

A comunicação entre o site e o servidor acontece por meio de uma API. Por exemplo, quando a página precisa mostrar os produtos, ela faz uma solicitação para a rota de produtos, e o servidor consulta o banco e devolve os dados.

O banco de dados utilizado é o MongoDB. Os dados são organizados em coleções, como produtos, clientes, pedidos, categorias e avaliações.

Uma parte importante é que os produtos ficam cadastrados no banco sem duplicação. Na inicialização, o servidor confere os produtos do arquivo seed e cadastra os que ainda não existem. Assim, os produtos que já estão no banco não perdem o estoque que foi registrado.

Também existe uma área administrativa protegida por senha, onde é possível consultar os produtos e atualizar o estoque.

Agora vou mostrar a parte do banco e do controle de estoque.”

**Demonstração:**
1. Mostrar o MongoDB/Compass ou o painel do banco, se estiver disponível.
2. Mostrar a coleção `produtos`.
3. Mostrar que existem 56 produtos.
4. Abrir a área administrativa.
5. Mostrar a atualização de estoque de um produto.

**Transição:**

“Com o catálogo e o banco funcionando, falta mostrar como acontece uma compra e quais regras o sistema aplica. Essa parte será apresentada agora.”

---

## Pessoa 3 — Compra, estoque, pedidos e conclusão

**Fala:**

“Na parte de compra, o cliente precisa entrar na conta para finalizar o pedido. O sistema confere os produtos e as quantidades diretamente no banco, então não depende apenas das informações que aparecem na tela.

Quando o pedido é criado, o estoque é reservado. Isso evita que duas compras usem a mesma quantidade disponível. O pedido fica aguardando pagamento por até cinco minutos. Como é um projeto escolar, a confirmação de pagamento é simulada e não existe cobrança real.

Se o prazo termina sem confirmação, o pedido é cancelado e o estoque reservado volta a ficar disponível. Quando o pagamento é confirmado na simulação, o pedido segue pelas etapas de separação, envio e rota de entrega.

O cliente também pode acompanhar o pedido, confirmar que recebeu a entrega e depois registrar uma avaliação. Além disso, o sistema possui cadastro, login, recuperação de senha, cupom VIP e cálculo demonstrativo de frete.

Com isso, o projeto reúne as principais partes de um e-commerce: catálogo, conta do cliente, administração, banco de dados, API e fluxo de pedidos.

A gente concluiu o ByteCoffee como um protótipo funcional para demonstrar como essas tecnologias podem trabalhar juntas. Obrigado!”

**Demonstração:**
1. Entrar na conta de demonstração.
2. Mostrar carrinho e resumo do pedido.
3. Mostrar o prazo de pagamento e o status pendente, se houver um pedido de teste.
4. Mostrar a área de acompanhamento.
5. Mostrar a área de avaliações.

---

## Perguntas que a professora pode fazer

**1. Por que vocês escolheram MongoDB?**  
“Porque ele armazena os dados em documentos, o que combina com informações como produtos e pedidos, que possuem vários campos e listas de itens.”

**2. O que é uma API nesse projeto?**  
“É a parte que faz a comunicação entre o site e o servidor. O front-end pede uma informação ou envia uma ação, e o servidor processa e responde.”

**3. O pagamento é real?**  
“Não. É uma simulação acadêmica. A gente consegue demonstrar o fluxo do pedido sem realizar cobranças.”

**4. Como vocês evitam vender um produto sem estoque?**  
“O servidor consulta e reserva a quantidade no banco. A atualização verifica se ainda existe estoque suficiente antes de concluir a reserva.”

**5. O que acontece se o cliente não pagar em cinco minutos?**  
“O pedido é cancelado automaticamente e o estoque reservado volta a ficar disponível.”

**6. O que acontece quando o servidor inicia?**  
“Ele conecta ao MongoDB, cria os índices necessários e confere o arquivo seed para cadastrar categorias e produtos que ainda não existem.”

**7. O que vocês aprenderam com o projeto?**  
“A gente conseguiu juntar front-end, back-end, API e banco de dados em um sistema só. Também aprendemos que não basta a página funcionar visualmente: as regras precisam ser conferidas no servidor.”

---

## Checklist para o dia da apresentação

- [ ] Conferir se o Render está ativo.
- [ ] Testar o login da conta que será usada na demonstração.
- [ ] Conferir se o catálogo mostra os 56 produtos.
- [ ] Conferir se o banco está conectado.
- [ ] Deixar um produto com estoque disponível para o teste.
- [ ] Evitar criar muitos pedidos de teste antes da apresentação.
- [ ] Não mostrar senhas, tokens, `.env` ou chaves de serviço na tela.
- [ ] Explicar que pagamento, frete e entrega são simulações.
- [ ] Cada pessoa deve saber explicar sua parte, sem precisar decorar tudo.
