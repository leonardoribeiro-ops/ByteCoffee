
-- =====================================================
-- BYTECOFFEE - BANCO DE DADOS COMPLETO
-- MySQL 8+
-- =====================================================

CREATE DATABASE IF NOT EXISTS bytecoffee
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE bytecoffee;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS pagamentos;
DROP TABLE IF EXISTS sessoes_clientes;
DROP TABLE IF EXISTS itens_pedido;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS enderecos;
DROP TABLE IF EXISTS produtos;
DROP TABLE IF EXISTS categorias;
DROP TABLE IF EXISTS clientes;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- TABELA CLIENTES
-- =====================================================

CREATE TABLE clientes (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  telefone VARCHAR(25) NOT NULL,
  senha_hash VARCHAR(255) NULL,
  vip BOOLEAN NOT NULL DEFAULT FALSE,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================================================
-- SESSÕES DE LOGIN DOS CLIENTES
-- =====================================================

CREATE TABLE sessoes_clientes (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expira_em DATETIME NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sessoes_cliente FOREIGN KEY (cliente_id)
    REFERENCES clientes(id) ON UPDATE CASCADE ON DELETE CASCADE,
  INDEX idx_sessoes_expira (expira_em)
) ENGINE=InnoDB;

-- =====================================================
-- TABELA ENDERECOS
-- =====================================================

CREATE TABLE enderecos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id BIGINT UNSIGNED NOT NULL,
  cep VARCHAR(9) NOT NULL,
  logradouro VARCHAR(180) NOT NULL,
  numero VARCHAR(20) NOT NULL,
  complemento VARCHAR(100) NULL,
  bairro VARCHAR(100) NOT NULL,
  cidade VARCHAR(100) NOT NULL,
  estado CHAR(2) NOT NULL,
  principal BOOLEAN NOT NULL DEFAULT FALSE,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_enderecos_cliente
    FOREIGN KEY (cliente_id)
    REFERENCES clientes(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,

  INDEX idx_enderecos_cliente (cliente_id)
) ENGINE=InnoDB;

-- =====================================================
-- TABELA CATEGORIAS
-- =====================================================

CREATE TABLE categorias (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  descricao VARCHAR(255) NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================================================
-- TABELA PRODUTOS
-- =====================================================

CREATE TABLE produtos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  categoria_id BIGINT UNSIGNED NOT NULL,
  nome VARCHAR(180) NOT NULL,
  descricao TEXT NULL,
  preco DECIMAL(10,2) NOT NULL,
  imagem_url VARCHAR(500) NULL,
  estoque INT UNSIGNED NOT NULL DEFAULT 0,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

  CONSTRAINT chk_produtos_preco CHECK (preco >= 0),

  CONSTRAINT fk_produtos_categoria
    FOREIGN KEY (categoria_id)
    REFERENCES categorias(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

  INDEX idx_produtos_categoria (categoria_id),
  INDEX idx_produtos_ativo (ativo)
) ENGINE=InnoDB;

-- =====================================================
-- TABELA PEDIDOS
-- =====================================================

CREATE TABLE pedidos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id BIGINT UNSIGNED NOT NULL,
  endereco_id BIGINT UNSIGNED NOT NULL,
  codigo VARCHAR(30) NOT NULL UNIQUE,
  subtotal DECIMAL(10,2) NOT NULL,
  frete DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  total DECIMAL(10,2) NOT NULL,

  status ENUM(
    'aguardando_pagamento',
    'pago',
    'em_separacao',
    'enviado',
    'em_rota',
    'entregue',
    'cancelado'
  ) NOT NULL DEFAULT 'aguardando_pagamento',

  observacoes TEXT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

  CONSTRAINT chk_pedidos_valores
    CHECK (subtotal >= 0 AND frete >= 0 AND total >= 0),

  CONSTRAINT fk_pedidos_cliente
    FOREIGN KEY (cliente_id)
    REFERENCES clientes(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

  CONSTRAINT fk_pedidos_endereco
    FOREIGN KEY (endereco_id)
    REFERENCES enderecos(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

  INDEX idx_pedidos_cliente (cliente_id),
  INDEX idx_pedidos_status (status),
  INDEX idx_pedidos_data (criado_em)
) ENGINE=InnoDB;

-- =====================================================
-- TABELA ITENS_PEDIDO
-- =====================================================

CREATE TABLE itens_pedido (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  pedido_id BIGINT UNSIGNED NOT NULL,
  produto_id BIGINT UNSIGNED NOT NULL,
  nome_produto VARCHAR(180) NOT NULL,
  quantidade INT UNSIGNED NOT NULL,
  preco_unitario DECIMAL(10,2) NOT NULL,
  total_item DECIMAL(10,2) NOT NULL,

  CONSTRAINT chk_itens_quantidade CHECK (quantidade > 0),
  CONSTRAINT chk_itens_valores
    CHECK (preco_unitario >= 0 AND total_item >= 0),

  CONSTRAINT fk_itens_pedido
    FOREIGN KEY (pedido_id)
    REFERENCES pedidos(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,

  CONSTRAINT fk_itens_produto
    FOREIGN KEY (produto_id)
    REFERENCES produtos(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

  INDEX idx_itens_pedido (pedido_id),
  INDEX idx_itens_produto (produto_id)
) ENGINE=InnoDB;

-- =====================================================
-- TABELA PAGAMENTOS
-- =====================================================

CREATE TABLE pagamentos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  pedido_id BIGINT UNSIGNED NOT NULL,

  metodo ENUM(
    'pix',
    'cartao_credito',
    'boleto'
  ) NOT NULL,

  valor DECIMAL(10,2) NOT NULL,

  status ENUM(
    'pendente',
    'aprovado',
    'recusado',
    'estornado',
    'cancelado'
  ) NOT NULL DEFAULT 'pendente',

  transacao_id VARCHAR(120) NULL,
  pago_em DATETIME NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

  CONSTRAINT chk_pagamentos_valor CHECK (valor >= 0),

  CONSTRAINT fk_pagamentos_pedido
    FOREIGN KEY (pedido_id)
    REFERENCES pedidos(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

  INDEX idx_pagamentos_pedido (pedido_id),
  INDEX idx_pagamentos_status (status)
) ENGINE=InnoDB;

-- =====================================================
-- CADASTRO DAS 10 CATEGORIAS
-- =====================================================

INSERT INTO categorias (id, nome, descricao) VALUES
(1, 'Processadores', 'Processadores para computadores'),
(2, 'Placas de vídeo', 'GPUs para jogos e produtividade'),
(3, 'Memórias', 'Memória RAM e armazenamento'),
(4, 'Periféricos', 'Teclados, mouses e acessórios'),
(5, 'Placas-mãe', 'Placas-mãe e plataformas para processadores'),
(6, 'Fontes', 'Fontes de alimentação para computadores'),
(7, 'Gabinetes', 'Gabinetes e estruturas para computadores'),
(8, 'Refrigeração', 'Coolers, water coolers e ventoinhas'),
(9, 'Monitores', 'Monitores para trabalho e jogos'),
(10, 'Acessórios', 'Webcams, caixas de som, nobreaks e cabos');

-- =====================================================
-- CADASTRO DOS 44 PRODUTOS
-- =====================================================

INSERT INTO produtos
(id, categoria_id, nome, descricao, preco, imagem_url, estoque)
VALUES

-- PRODUTOS 1 A 10

(1, 1, 'Processador Ryzen 5 5600',
 'Processador AMD Ryzen 5 5600',
 749.90,
 'https://cdn.dooca.store/174137/files/ryzen5-pt2-0lfsj.jpg', 10),

(2, 2, 'Placa de vídeo RTX 4090',
 'Placa de vídeo dedicada',
 1899.90,
 'https://waz.vtexassets.com/arquivos/ids/226984-800-auto?v=638337868057400000&width=800&height=auto&aspect=true', 5),

(3, 3, 'Memória RAM 16GB DDR4',
 'Memória RAM DDR4 16GB',
 289.90,
 'https://images.kabum.com.br/produtos/fotos/496127/memoria-kingston-fury-renegade-rgb-16gb-ddr4-2x8gb-4200mhz-cl19-preto-kf442c19rb2ak2-16_1707313580_gg.jpg', 20),

(4, 4, 'Teclado Mecânico RGB',
 'Teclado mecânico com iluminação RGB',
 219.90,
 'https://images.kabum.com.br/produtos/fotos/sync_mirakl/634520/Teclado-Mec-nico-Gamer-Switch-Blue-LED-RGB-7-Cores-Rainbow-12-Fun-es-Anti-Ghosting-Abnt2-Usb-Para-PC-Computador-Notebook-Mac_1725976862_gg.jpg', 15),

(5, 3, 'SSD 1TB NVMe',
 'Unidade de armazenamento SSD NVMe 1TB',
 459.90,
 'https://a-static.mlcdn.com.br/%7Bw%7Dx%7Bh%7D/unidade-de-estado-solido-move-speed-hb7450-ssd-de-1-tb-pcie-4-0-nvme-m-2/nocnocestadosunidos/buybox-cpb0c69pnnb8/b20946f6760d2065a61e19149ec44065.jpeg', 12),

(6, 4, 'Mouse Gamer 7200 DPI',
 'Mouse gamer com sensor de até 7200 DPI',
 129.90,
 'https://http2.mlstatic.com/D_Q_NP_977554-MLA118323419098_102026-F.webp', 25),

(7, 1, 'Processador Intel Core i5',
 'Processador Intel Core i5',
 899.90,
 'https://s2-techtudo.glbimg.com/yznzqr0XEWk3weOgP7RgcAdZGFg=/0x0:984x689/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2021/S/e/sPwkpLSv6rB73VBnD6qw/intel1.jpg', 8),

(8, 2, 'Placa de vídeo RX 7600',
 'Placa de vídeo AMD Radeon RX 7600',
 1699.90,
 'https://m.media-amazon.com/images/I/81r9ckmK1XL._AC_UF894,1000_QL80_.jpg', 7),

(9, 5, 'Placa-mãe ASUS PRIME A520M-K',
 'Placa-mãe ASUS PRIME A520M-K',
 499.90,
 'https://images-na.ssl-images-amazon.com/images/I/8167DVOm0ZL._AC_UL495_SR435,495_.jpg', 8),

(10, 5, 'Placa-mãe B550M DDR4',
 'Placa-mãe Gigabyte B550M DDR4',
 689.90,
 'https://images.kabum.com.br/produtos/fotos/114781/placa-mae-gigabyte-b550m-aorus-elite-amd-am4-micro-atx-ddr4_1594908595_gg.jpg', 8),

-- PRODUTOS 11 A 20

(11, 6, 'Fonte 650W 80 Plus Bronze',
 'Fonte de alimentação 650W com certificação 80 Plus Bronze',
 379.90,
 'https://img.kalunga.com.br/fotosdeprodutos/608769z_3.jpg', 12),

(12, 6, 'Fonte 750W 80 Plus Gold',
 'Fonte de alimentação 750W com certificação 80 Plus Gold',
 599.90,
 'https://down-br.img.susercontent.com/file/sg-11134201-8258y-mr8vgaqnfuo738', 7),

(13, 7, 'Gabinete Gamer Mid Tower',
 'Gabinete para computador com espaço para montagem e ventilação',
 329.90,
 'https://images.kabum.com.br/produtos/fotos/405811/gabinete-gamer-hayom-mid-tower-rgb-atx-lateral-em-vidro-temperado-3x-cooler-fan-rgb-preto-gb1710_1678219033_gg.jpg', 10),

(14, 7, 'Gabinete Aquário com lateral de vidro',
 'Gabinete com lateral de vidro para visualização dos componentes',
 459.90,
 'https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/oficinadosbits/media/uploads/produtos/foto/klfspfgb/file.png', 6),

(15, 8, 'Cooler para processador torre',
 'Cooler a ar para auxiliar na refrigeração do processador',
 159.90,
 'https://http2.mlstatic.com/D_NQ_NP_915337-MLA113149092023_062026-O.webp', 15),

(16, 8, 'Water Cooler 240mm RGB',
 'Sistema de refrigeração líquida com radiador de 240mm',
 389.90,
 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb7VB6aqUfqSdkd26EafmaOj-T-0pjwVyIax1pKoMmq4kPUUYaEnyvo8Cv&s=10', 6),

(17, 8, 'Kit 3 ventoinhas RGB 120mm',
 'Kit com três ventoinhas de 120mm para gabinete',
 119.90,
 'https://images.kabum.com.br/produtos/fotos/sync_mirakl/173007/large/Kit-Com-3-Ventoinhas-Rise-Mode-Smart-120mm-RGB-Preto-RM-FN-02-RGB_1794857923.jpg', 15),

(18, 3, 'HD 2TB SATA',
 'Disco rígido de 2TB para armazenamento de arquivos',
 349.90,
 'https://cdn.shoppub.io/cdn-cgi/image/w=1500,h=1500,q=80,f=auto/oficinadosbits/media/uploads/produtos/foto/nsejchgp/file.png', 10),

(19, 3, 'SSD SATA 480GB',
 'Unidade de estado sólido SATA de 480GB',
 219.90,
 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcT7VnakPsZDq6CmCu0epk6WZYRQOkDcXj8BPi_9tLGSlBu_jei-IDVCiKyCLgMHxqt5p3vSBbL_bDw_hNW7U0uwf3vwsua3q4GvD01AACIcdGRSBGYT59X5jw&usqp=CAc', 12),

(20, 9, 'Monitor LED 24 polegadas Full HD',
 'Monitor de 24 polegadas com resolução Full HD',
 699.90,
 'https://lojamultilaser.vtexassets.com/arquivos/ids/1531085-800-auto?v=638956259161070000&width=800&height=auto&aspect=true', 8),

-- PRODUTOS 21 A 30

(21, 9, 'Monitor Gamer 27 polegadas 144Hz',
 'Monitor gamer de 27 polegadas com taxa de atualização de 144Hz',
 1199.90,
 'https://m.media-amazon.com/images/I/71Kew9IgooL._AC_UF894,1000_QL80_.jpg', 5),

(22, 4, 'Headset Gamer com microfone',
 'Headset para jogos e chamadas com microfone integrado',
 189.90,
 'https://http2.mlstatic.com/D_NQ_NP_737925-MLB110790400044_052026-O.webp', 15),

(23, 10, 'Webcam Full HD 1080p',
 'Webcam Full HD para reuniões e videochamadas',
 499.90,
 'https://m.media-amazon.com/images/I/61gRXI6KzvL.jpg', 12),

(24, 10, 'Caixa de som USB 2.0',
 'Par de caixas de som USB para computador',
 89.90,
 'https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfcu0e3u1wcnd2', 15),

(25, 10, 'Nobreak 1200VA',
 'Nobreak para proteção e alimentação temporária dos equipamentos',
 1000.90,
 'https://http2.mlstatic.com/D_NQ_NP_2X_742675-MLB119585543649_102026-F-nobreak-gamer-jbr-zeus-1000va-senoidal-pura-220v-rgb.webp', 5),

(26, 4, 'Kit teclado e mouse sem fio',
 'Conjunto de teclado e mouse sem fio',
 139.90,
 'https://http2.mlstatic.com/D_NQ_NP_2X_858216-MLA120691136967_112026-F.webp', 15),

(27, 10, 'Cabo HDMI 2 metros',
 'Cabo HDMI de 2 metros para conexão de vídeo',
 29.90,
 'https://m.media-amazon.com/images/I/71I0mkn8vaL._AC_UF894,1000_QL80_.jpg', 30),

(28, 8, 'Pasta térmica para processador',
 'Pasta térmica para auxiliar na transferência de calor entre o processador e o cooler',
 34.90,
 'https://http2.mlstatic.com/D_NQ_NP_929825-MLA100083731079_122025-O.webp', 25),

(29, 10, 'Adaptador Wi-Fi USB',
 'Adaptador USB para conectar o computador a redes Wi-Fi',
 79.90,
 'https://http2.mlstatic.com/D_NQ_NP_734130-MLU73038283912_112023-O.webp', 18),

(30, 10, 'Mouse sem Fio',
 'Mouse sem fio para computador',
 59.90,
 'https://luegopagocdn.azureedge.net/luegopago-uploads/compressed/VIORU1.webp', 20),

-- PRODUTOS 31 A 44

(31, 10, 'Mousepad',
 'Mousepad para computador',
 30.99,
 'https://cdn.awsli.com.br/2500x2500/2860/2860803/produto/395417840/1e1fad2d4d9d4de9a4c4d1f70db59b64-zx7q23ihqe.jpg', 20),

(32, 10, 'Microfone',
 'Microfone para computador',
 305.99,
 'https://assets.sistemawbuy.com.br/arquivos/8217ae1ca07b5f8bdc35e6be7d5b09bd/produtos/662a6a697bbc9/5115_a740d87b-33e2-46c3-8803-092f4dd89da3-662a6a69b2cbc.jpeg', 10),

(33, 2, 'Placa de vídeo GeForce RTX 4060',
 'Placa de vídeo GeForce RTX 4060',
 1899.90, NULL, 5),

(34, 1, 'Processador AMD Ryzen 7',
 'Processador AMD Ryzen 7',
 1299.90, NULL, 8),

(35, 3, 'Memória RAM 32GB DDR4',
 'Memória RAM DDR4 de 32GB',
 499.90, NULL, 15),

(36, 3, 'SSD NVMe 2TB',
 'SSD NVMe com capacidade de 2TB',
 699.90, NULL, 10),

(37, 9, 'Monitor Gamer 24 polegadas',
 'Monitor gamer de 24 polegadas',
 899.90, NULL, 6),

(38, 4, 'Teclado Gamer Compacto',
 'Teclado gamer compacto',
 179.90, NULL, 12),

(39, 4, 'Mouse Gamer RGB',
 'Mouse gamer com iluminação RGB',
 149.90, NULL, 15),

(40, 4, 'Headset USB Surround',
 'Headset USB com áudio surround',
 249.90, NULL, 10),

(41, 5, 'Placa-mãe B760M',
 'Placa-mãe com chipset B760M',
 899.90, NULL, 5),

(42, 6, 'Fonte 850W 80 Plus',
 'Fonte de alimentação de 850W',
 729.90, NULL, 7),

(43, 7, 'Gabinete Gamer Mesh',
 'Gabinete gamer Mesh',
 399.90, NULL, 8),

(44, 10, 'Webcam Full HD com microfone',
 'Webcam Full HD com microfone integrado',
 219.90, NULL, 10);

-- =====================================================
-- CONFERÊNCIA FINAL
-- =====================================================

SELECT
  COUNT(*) AS total_produtos
FROM produtos;

SELECT
  p.id,
  p.nome,
  c.nome AS categoria,
  p.preco,
  p.estoque,
  p.ativo
FROM produtos p
INNER JOIN categorias c
  ON p.categoria_id = c.id
ORDER BY p.id;
