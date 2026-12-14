# ByteCoffee — E-commerce de Informática

O ByteCoffee é um projeto escolar de e-commerce demonstrativo de informática, desenvolvido para apresentar a venda de peças, periféricos e produtos relacionados à montagem de computadores.

O projeto reúne catálogo de produtos, carrinho, área do cliente, administração, pedidos, rastreamento, avaliações e um assistente virtual demonstrativo.

## 1. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- MongoDB
- MongoDB Compass
- Resend para envio de e-mails
- ViaCEP para consulta de CEP

## 2. Requisitos para executar

- Node.js instalado.
- MongoDB Community Server em execução ou uma conexão configurada com MongoDB Atlas.
- MongoDB Compass (opcional, para visualizar os dados).
- Navegador atualizado.

**Importante:** o MongoDB Compass é uma ferramenta para visualizar e administrar os dados. Ele não substitui o servidor MongoDB.

## 3. Estrutura principal do projeto

```text
ByteCoffee/
├── index.html
├── server.js
├── seed.json
├── package.json
├── package-lock.json
├── README.md
├── DOCUMENTACAO.md
├── .env.example
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── script.js
└── tests/
    └── catalogo.test.js
```

A pasta `tests` deve ser mantida caso esteja presente no projeto. A documentação completa também pode ser entregue em um arquivo Word separado.

## 4. Instalação

1. Instale e inicie o MongoDB Community Server ou configure o MongoDB Atlas.
2. Copie o arquivo `.env.example` e crie um arquivo chamado `.env`.
3. Preencha as variáveis de ambiente necessárias.
4. Abra o terminal dentro da pasta do projeto.
5. Execute:

```bash
npm install
```

6. Para iniciar o sistema, execute:

```bash
npm start
```

7. Abra o navegador e acesse:

```text
http://localhost:3000
```

## 5. Banco de dados

O ByteCoffee utiliza MongoDB para armazenar as informações. As principais coleções são:

| Coleção | Função |
|---|---|
| `clientes` | Armazena as contas dos clientes. |
| `sessoes` | Controla as sessões de acesso. |
| `categorias` | Armazena as categorias dos produtos. |
| `produtos` | Armazena os produtos e o estoque. |
| `pedidos` | Armazena os pedidos e seus dados. |
| `avaliacoes` | Armazena as avaliações dos pedidos entregues. |

O arquivo `seed.json` contém os dados iniciais do catálogo. Na inicialização, o sistema verifica os registros e cadastra os dados-base que ainda não existem.

A versão atual do catálogo foi organizada com 56 produtos-base e 11 categorias.

Os clientes e pedidos que estavam no banco MySQL antigo não são transferidos automaticamente para o MongoDB.

## 6. Funcionalidades

- Catálogo de produtos organizado por categorias.
- Consulta de preços e disponibilidade.
- Carrinho de compras.
- Cadastro e login de clientes.
- Recuperação de senha.
- Área administrativa.
- Consulta e gerenciamento de produtos e estoque.
- Criação e acompanhamento de pedidos.
- Simulação de confirmação de pagamento.
- Simulação das etapas de entrega.
- Consulta de CEP pelo ViaCEP.
- Estimativa demonstrativa de frete.
- Cupom demonstrativo `VIP10`.
- Avaliações de pedidos entregues.
- Assistente virtual demonstrativo.

## 7. Simulações

Algumas funções são demonstrativas e não representam operações comerciais reais:

- O pagamento não realiza cobrança por uma instituição financeira.
- O frete é uma estimativa acadêmica e não consulta transportadoras.
- O rastreamento simula as etapas de entrega.
- As avaliações identificadas como exemplos são fictícias.
- O assistente virtual utiliza respostas demonstrativas do projeto.

O frete grátis demonstrativo é aplicado a compras a partir de R$ 400,00.

## 8. Envio de e-mails

O projeto utiliza o Resend para o envio de e-mails, conforme as configurações do ambiente.

As principais variáveis utilizadas são:

- `RESEND_API_KEY`
- `EMAIL_FROM`
- `ADMIN_EMAIL`

No modo de teste, o Resend possui limitações de destinatários. Para enviar mensagens a outros endereços, é necessário verificar um domínio no serviço.

Não compartilhe sua chave de API nem o arquivo `.env`.

## 9. Testes automatizados

Caso a pasta de testes esteja presente e o comando esteja configurado no `package.json`, execute:

bash
npm test


## 10. Documentação completa

O arquivo `Documentacao_ByteCoffee.docx` contém a documentação detalhada do projeto, com as etapas de desenvolvimento, estrutura, tecnologias, banco de dados, API, funcionalidades, testes, publicação e limitações.

