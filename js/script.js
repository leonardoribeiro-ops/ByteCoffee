// Lista de produtos da loja
let produtos = [
  {
    id: 1,
    nome: "Processador Ryzen 5 5600",
    categoria: "Processadores",
    preco: 749.90,
    imagem: "https://cdn.dooca.store/174137/files/ryzen5-pt2-0lfsj.jpg"
  },
  {
    id: 2,
    nome: "Placa de vídeo RTX 4090",
    categoria: "Placas de vídeo",
    preco: 1899.90,
    imagem: "https://waz.vtexassets.com/arquivos/ids/226984-800-auto?v=638337868057400000&width=800&height=auto&aspect=true"
  },
  {
    id: 3,
    nome: "Memória RAM 16GB DDR4",
    categoria: "Memórias",
    preco: 289.90,
    imagem: "https://images.kabum.com.br/produtos/fotos/496127/memoria-kingston-fury-renegade-rgb-16gb-ddr4-2x8gb-4200mhz-cl19-preto-kf442c19rb2ak2-16_1707313580_gg.jpg"
  },
  {
    id: 4,
    nome: "Teclado Mecânico RGB",
    categoria: "Periféricos",
    preco: 219.90,
    imagem: "https://images.kabum.com.br/produtos/fotos/sync_mirakl/634520/Teclado-Mec-nico-Gamer-Switch-Blue-LED-RGB-7-Cores-Rainbow-12-Fun-es-Anti-Ghosting-Abnt2-Usb-Para-PC-Computador-Notebook-Mac_1725976862_gg.jpg"
  },
  {
    id: 5,
    nome: "SSD 1TB NVMe",
    categoria: "Memórias",
    preco: 459.90,
    imagem: "https://a-static.mlcdn.com.br/%7Bw%7Dx%7Bh%7D/unidade-de-estado-solido-move-speed-hb7450-ssd-de-1-tb-pcie-4-0-nvme-m-2/nocnocestadosunidos/buybox-cpb0c69pnnb8/b20946f6760d2065a61e19149ec44065.jpeg"
  },
  {
    id: 6,
    nome: "Mouse Gamer 7200 DPI",
    categoria: "Periféricos",
    preco: 129.90,
    imagem: "https://http2.mlstatic.com/D_Q_NP_977554-MLA118323419098_102026-F.webp"
  },
  {
    id: 7,
    nome: "Processador Intel Core i5",
    categoria: "Processadores",
    preco: 899.90,
    imagem: "https://s2-techtudo.glbimg.com/yznzqr0XEWk3weOgP7RgcAdZGFg=/0x0:984x689/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2021/S/e/sPwkpLSv6rB73VBnD6qw/intel1.jpg"
  },
  {
    id: 8,
    nome: "Placa de vídeo RX 7600",
    categoria: "Placas de vídeo",
    preco: 1699.90,
    imagem: "https://m.media-amazon.com/images/I/81r9ckmK1XL._AC_UF894,1000_QL80_.jpg"
  },

  {
    id: 9, 
    nome: "Placa-mãe ASUS PRIME A520M-K", 
    categoria: "Placas-mãe",
    preco: 499.90, 
    imagem: "https://images-na.ssl-images-amazon.com/images/I/8167DVOm0ZL._AC_UL495_SR435,495_.jpg"
  },
  {
    id: 10, 
    nome: "Placa-mãe B550M DDR4", 
    categoria: "Placas-mãe",
    preco: 689.90, 
    imagem: "https://images.kabum.com.br/produtos/fotos/114781/placa-mae-gigabyte-b550m-aorus-elite-amd-am4-micro-atx-ddr4_1594908595_gg.jpg", 
  },
  {
    id: 11, 
    nome: "Fonte 650W 80 Plus Bronze",
     categoria: "Fontes",
    preco: 379.90, 
    imagem: "https://img.kalunga.com.br/fotosdeprodutos/608769z_3.jpg"
  },
  {
    id: 12,
     nome: "Fonte 750W 80 Plus Gold",
      categoria: "Fontes",
    preco: 599.90,
     imagem: "https://down-br.img.susercontent.com/file/sg-11134201-8258y-mr8vgaqnfuo738"
  },
  {
    id: 13, 
    nome: "Gabinete Gamer Mid Tower", 
    categoria: "Gabinetes",
    preco: 329.90, 
    imagem: "https://images.kabum.com.br/produtos/fotos/405811/gabinete-gamer-hayom-mid-tower-rgb-atx-lateral-em-vidro-temperado-3x-cooler-fan-rgb-preto-gb1710_1678219033_gg.jpg"
  },
  {
    id: 14, 
    nome: "Gabinete Aquário com lateral de vidro", 
    categoria: "Gabinetes",
    preco: 459.90, 
    imagem: "https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/oficinadosbits/media/uploads/produtos/foto/klfspfgb/file.png"
  },
  {
    id: 15,
     nome: "Cooler para processador torre", 
     categoria: "Refrigeração",
    preco: 159.90, 
    imagem: "https://http2.mlstatic.com/D_NQ_NP_915337-MLA113149092023_062026-O.webp"
  },
  {
    id: 16, 
    nome: "Water Cooler 240mm RGB", 
    categoria: "Refrigeração",
    preco: 389.90, 
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb7VB6aqUfqSdkd26EafmaOj-T-0pjwVyIax1pKoMmq4kPUUYaEnyvo8Cv&s=10"
  },
  {
    id: 17, 
    nome: "Kit 3 ventoinhas RGB 120mm", 
    categoria: "Refrigeração",
    preco: 119.90, 
    imagem: "https://images.kabum.com.br/produtos/fotos/sync_mirakl/173007/large/Kit-Com-3-Ventoinhas-Rise-Mode-Smart-120mm-RGB-Preto-RM-FN-02-RGB_1794857923.jpg"
  },
  {
    id: 18, 
    nome: "HD 2TB SATA", 
    categoria: "Memórias",
    preco: 349.90, 
    imagem: "https://cdn.shoppub.io/cdn-cgi/image/w=1500,h=1500,q=80,f=auto/oficinadosbits/media/uploads/produtos/foto/nsejchgp/file.png"
  },
  {
    id: 19, 
    nome: "SSD SATA 480GB", 
    categoria: "Memórias",
    preco: 219.90, 
    imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcT7VnakPsZDq6CmCu0epk6WZYRQOkDcXj8BPi_9tLGSlBu_jei-IDVCiKyCLgMHxqt5p3vSBbL_bDw_hNW7U0uwf3vwsua3q4GvD01AACIcdGRSBGYT59X5jw&usqp=CAc"
  },
  {
    id: 20, 
    nome: "Monitor LED 24 polegadas Full HD", 
    categoria: "Monitores",
    preco: 699.90, 
    imagem: "https://lojamultilaser.vtexassets.com/arquivos/ids/1531085-800-auto?v=638956259161070000&width=800&height=auto&aspect=true"
  },
  {
    id: 21, 
    nome: "Monitor Gamer 27 polegadas 144Hz", 
    categoria: "Monitores",
    preco: 1199.90, 
    imagem: "https://m.media-amazon.com/images/I/71Kew9IgooL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: 22, 
    nome: "Headset Gamer com microfone", 
    categoria: "Periféricos",
    preco: 189.90, 
    imagem: "https://http2.mlstatic.com/D_NQ_NP_737925-MLB110790400044_052026-O.webp"
  },
  {
    id: 23, 
    nome: "Webcam Full HD 1080p", 
    categoria: "Acessórios",
    preco: 499.90, 
    imagem: "https://m.media-amazon.com/images/I/61gRXI6KzvL.jpg"
  },
  {
    id: 24, 
    nome: "Caixa de som USB 2.0", 
    categoria: "Acessórios",
    preco: 89.90, 
    imagem: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfcu0e3u1wcnd2"
  },
  {
    id: 25, 
    nome: "Nobreak 1200VA", 
    categoria: "Acessórios",
    preco: 1000.90, 
    imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_742675-MLB119585543649_102026-F-nobreak-gamer-jbr-zeus-1000va-senoidal-pura-220v-rgb.webp"
  },
  {
    id: 26, 
    nome: "Kit teclado e mouse sem fio", 
    categoria: "Periféricos",
    preco: 139.90, 
    imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_858216-MLA120691136967_112026-F.webp"
  },
  {
    id: 27, 
    nome: "Cabo HDMI 2 metros", 
    categoria: "Acessórios",
    preco: 29.90, 
    imagem: "https://m.media-amazon.com/images/I/71I0mkn8vaL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: 28, 
    nome: "Pasta térmica para processador", 
    categoria: "Refrigeração",
    preco: 34.90, 
    imagem: "https://http2.mlstatic.com/D_NQ_NP_929825-MLA100083731079_122025-O.webp"
  },
  {
    id: 29, 
    nome: "Adaptador Wi-Fi USB", 
    categoria: "Acessórios",
    preco: 79.90, 
    imagem: "https://http2.mlstatic.com/D_NQ_NP_734130-MLU73038283912_112023-O.webp"
  },
  {
    id: 30, 
    nome: "Mouse sem Fio", 
    categoria: "Acessórios",
    preco: 59.90, 
    imagem: "https://luegopagocdn.azureedge.net/luegopago-uploads/compressed/VIORU1.webp"
  }
  ,
  {
    id: 31, 
    nome: "Mousepad", 
    categoria: "Acessórios",
    preco: 30.99, 
    imagem: "https://cdn.awsli.com.br/2500x2500/2860/2860803/produto/395417840/1e1fad2d4d9d4de9a4c4d1f70db59b64-zx7q23ihqe.jpg"
  }
  ,
  {
    id: 32, nome: "Microfone", categoria: "Acessórios", preco: 305.99,
    imagem: "https://assets.sistemawbuy.com.br/arquivos/8217ae1ca07b5f8bdc35e6be7d5b09bd/produtos/662a6a697bbc9/5115_a740d87b-33e2-46c3-8803-092f4dd89da3-662a6a69b2cbc.jpeg"
  },
  { id: 33, nome: "Placa de vídeo GeForce RTX 4060", categoria: "Placas de vídeo", preco: 1899.90, imagem: "https://fujiokadistribuidor.vteximg.com.br/arquivos/ids/406611"},
  { id: 34, nome: "Processador AMD Ryzen 7", categoria: "Processadores", preco: 1299.90, imagem: "https://images.tcdn.com.br/img/img_prod/1214924/processador_am4_ryzen_7_5700g_23373_1_41c6d9849f7991efc535f449a3e167df.jpg" },
  { id: 35, nome: "Memória RAM 32GB DDR4", categoria: "Memórias", preco: 499.90, imagem: "https://images.kabum.com.br/produtos/fotos/110809/memoria-corsair-vengeance-lpx-32gb-2666mhz-ddr4-c16-black-cmk32gx4m1a2666c16_1589915887_gg.jpg" },
  { id: 36, nome: "SSD NVMe 2TB", categoria: "Memórias", preco: 699.90, imagem: "https://a-static.mlcdn.com.br/450pxx450px/ssd-huadisk-2tb-m-2-pcie-4-0-nvme-7100-mb-s/nocnocestadosunidos/buybox-cpb0hc17vqw5/1eab9958fbf0da84d53ce26ce8d69847.jpeg" },
  { id: 37, nome: "Monitor Gamer 24 polegadas", categoria: "Monitores", preco: 899.90, imagem: "https://a-static.mlcdn.com.br/420x420/monitor-gamer-24-1ms-180hz-ips-amd-freesync-full-hd-hdmi-dp-frameless-hq-premium-hq24ip18/3greentechnology/83115/79d50a9c8d98a106e8b0182ff232cf6a.jpg" },
  { id: 38, nome: "Teclado Gamer Compacto", categoria: "Periféricos", preco: 179.90, imagem: "https://images.kabum.com.br/produtos/fotos/sync_mirakl/313198/large/Teclado-Mec-nico-Gamer-Compacto-Redragon-Fizz-Cinza-E-Branco-RGB_1783000433.jpg" },
  { id: 39, nome: "Mouse Gamer RGB", categoria: "Periféricos", preco: 149.90, imagem: "https://img.terabyteshop.com.br/produto/g/mouse-gamer-digital-alliance-luna-xs-rm-177-rgb-dpi-7200-8-botoes-branco_224783.jpg" },
  { id: 40, nome: "Headset USB Surround", categoria: "Periféricos", preco: 249.90, imagem: "https://cdn.iset.io/assets/00665/produtos/5670/fone-gamer-force-one-supersonic-white-usb-7.1-surround-50mm-rgb-fr.au.su.02-06.png" },
  { id: 41, nome: "Placa-mãe B760M", categoria: "Placas-mãe", preco: 899.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTa1VmW0m7WNHQh28FC-bM-KrtxQCIp35AruaclABTZp62N-U8M4UwLxo&s=10" },
  { id: 42, nome: "Fonte 850W 80 Plus", categoria: "Fontes", preco: 729.90, imagem: "https://images.kabum.com.br/produtos/fotos/521072/fonte-gigabyte-ultra-durable-850w-80-plus-gold-branca-modular-pfc-ativo-bivolt-branco-gp-ud850gm-pg5-white_1750443595_gg.jpg" },
  { id: 43, nome: "Gabinete Gamer Mesh", categoria: "Gabinetes", preco: 399.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq_WWlqMeabsNF3Z9h4RyFe8eCw9ph4VT7BI6pRyqNeg&s=10" },
  { id: 44, nome: "Webcam Full HD com microfone", categoria: "Acessórios", preco: 219.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR100MG8wliyoKR01DZEON_bewJ-WGUs0BdcsHYVdN6hw&s=10" },
  { id: 45, nome: "PC Gamer Ryzen 5 5600G", categoria: "Computadores", preco: 2899.90, imagem: "https://cdn.dooca.store/559/products/pc-gamer-completo-ryzen-5-5600gt-16gb-ddr4-ssd-480gb-500w-80-plus-9-7fmeu_620x620+fill_ffffff.png?v=1787667177&webp=0" },
  { id: 46, nome: "Cadeira Gamer Ergonômica", categoria: "Periféricos", preco: 899.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK3ntMHNbbvwFqC-GESmWdVgnvSwh1OOlmx18Zrfi30A&s=10" },
  { id: 47, nome: "Controle Gamer USB", categoria: "Periféricos", preco: 159.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFma5qshjtqgrF9w_KwAXrJBpiDAqe3rVEPhZWMt1JkA&s=10" },
  { id: 48, nome: "Placa de vídeo RTX 4060", categoria: "Placas de vídeo", preco: 2199.90, imagem: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRHKxyvOZK40Rn9_DKCM3qKtD7eWQi2Yfsk6sxsqDU8bwwqgc7Igt1G3XtCw2SiJIv1OaJIhTEbuddE3wAsBQrTIBX1xKOyak2wd6PNIlhcr72GoycwVEUW231npzP4WbPrN0oiIZXvVrU&usqp=CAc" },
  { id: 49, nome: "Memória RAM 32GB DDR4", categoria: "Memórias", preco: 549.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBjnmhwtWUdUJVaN1p35pl5sP6dgkRnlu4XL1cPfVKdw&s=10" },
  { id: 50, nome: "Monitor Gamer 24 polegadas", categoria: "Monitores", preco: 899.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfz6rAKC1VuRkD6Bp_KAM4oXDniuoLs_6sxVah04DN5w&s=10" },
  { id: 51, nome: "Headset Gamer Surround", categoria: "Periféricos", preco: 249.90, imagem: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQoQMrXz3wVlMmSgwgBgeu0nMEAbAqTGNt9aT_DZhtLX_8mNTZNLdpoT59mi-9K5NpxSuo52NkyeQWroAdZJIqsgkq3tTcB67dwfDzEDTBW_1yvrKzfQNDsIxPBHUsjPWkkTzX4gQ&usqp=CAc" },
  { id: 52, nome: "Webcam Full HD com microfone", categoria: "Acessórios", preco: 189.90, imagem: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSUq1P-tAsA7N8IELeiZ0UXBfvZerLvU5ahVEZWDsDIbo314eXqYHLkRZ20B_3pmnkC2uSP0zyJtCNiYPzl65wjhIWvJCdqsfZGMtu53VvL8OYnKkrG3SXK65-rLmtXJ-PtFcvE6Lc&usqp=CAc" },
  { id: 53, nome: "SSD NVMe 2TB", categoria: "Memórias", preco: 799.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbooEPbLqDu7t0UQAmvbVyz8RW7QW4cWzxk8A-asnSWw&s" },
  { id: 54, nome: "Kit de iluminação RGB", categoria: "Acessórios", preco: 99.90, imagem: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQJ0yokx2d9loW9mm26YKNkuKwkWL2A4GjQxaT3KbU-Xr8S3op07d70yNStqeu5C5jwRXPmIygfTHX2h4RkRqOqDCa9MVvdDhcZucTtXhP-Z_JJ2vjQJBXEdQ" },
  { id: 55, nome: "Mesa Gamer", categoria: "Acessórios", preco: 799.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjTyA4C5sgh_vflXImnZZC5gSYF5qVC6Afj47F7Athzg&s=10" },
  { id: 56, nome: "Kit Mesa & Cadeira ", categoria: "Acessórios", preco: 1000.90, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQpRodZ1IeqOg_zJcSvReddRmsbxtKgBP_7TMX1CYZxw&s=10" },
];

// Variáveis principais
let carrinho = [];
let categoriaAtual = "Todos";
let paginaProdutos = 1;
const produtosPorPagina = 8;

// Elementos da página
const listaProdutos = document.getElementById("listaProdutos");
const busca = document.getElementById("busca");
const painelChat = document.getElementById("painelChat");
const modalCarrinho = document.getElementById("modalCarrinho");

// Formata o preço dos produtos
function moeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Mostra os produtos na página
function mostrarProdutos() {
  const pesquisa = busca.value.toLowerCase();
  const produtosFiltrados = produtos.filter(produto =>
    (categoriaAtual === "Todos" || produto.categoria === categoriaAtual) &&
    produto.nome.toLowerCase().includes(pesquisa)
  );
  const totalPaginas = Math.max(1, Math.ceil(produtosFiltrados.length / produtosPorPagina));
  if (paginaProdutos > totalPaginas) paginaProdutos = totalPaginas;
  const inicio = (paginaProdutos - 1) * produtosPorPagina;
  const paginaAtual = produtosFiltrados.slice(inicio, inicio + produtosPorPagina);
  listaProdutos.innerHTML = "";
  if (!produtosFiltrados.length) {
    listaProdutos.innerHTML = "<p class='vazio'>Nenhum produto encontrado.</p>";
    renderizarPaginacao(0); return;
  }
  paginaAtual.forEach(produto => {
    const card = document.createElement("article");
    card.className = "produto";
    card.innerHTML = `
      ${produto.imagem ? `<div class="produto-imagem"><img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><div class="imagem-indisponivel">Imagem indisponível</div></div>` : `<div class="produto-icone" role="img" aria-label="${produto.nome}">${produto.icone || "🖥️"}</div>`}
      <small>${produto.categoria}</small><h3>${produto.nome}</h3><div class="preco">${moeda(produto.preco)}</div>
      <p class="estoque-produto" style="font-size:13px;color:${Number(produto.estoque ?? 0) > 0 ? '#00a879' : '#c0392b'};margin:6px 0 10px">${Number(produto.estoque ?? 0) > 0 ? `Estoque disponível: ${Number(produto.estoque)} unidade(s)` : 'Produto indisponível no momento'}</p>
      <button ${Number(produto.estoque ?? 0) <= 0 ? 'disabled' : ''} onclick="adicionarCarrinho(${produto.id})">${Number(produto.estoque ?? 0) > 0 ? 'Adicionar ao carrinho' : 'Sem estoque'}</button>
      <button onclick="verRecomendacoes(${produto.id})">Ver detalhes e sugestões</button>`;
    listaProdutos.appendChild(card);
  });
  renderizarPaginacao(produtosFiltrados.length);
}

function renderizarPaginacao(total) {
  const area = document.getElementById("paginacaoProdutos");
  if (!area) return;
  const totalPaginas = Math.max(1, Math.ceil(total / produtosPorPagina));
  if (total <= produtosPorPagina) { area.innerHTML = ""; return; }
  let botoes = `<button ${paginaProdutos === 1 ? "disabled" : ""} data-pagina="${paginaProdutos - 1}">anterior</button>`;
  for (let i = 1; i <= totalPaginas; i++) {
    if (i === 1 || i === totalPaginas || Math.abs(i - paginaProdutos) <= 2) {
      botoes += `<button class="${i === paginaProdutos ? "ativa" : ""}" data-pagina="${i}" aria-current="${i === paginaProdutos ? "page" : "false"}">${i}</button>`;
    } else if (Math.abs(i - paginaProdutos) === 3) botoes += `<span class="pagina-reticencias">...</span>`;
  }
  botoes += `<button ${paginaProdutos === totalPaginas ? "disabled" : ""} data-pagina="${paginaProdutos + 1}">próximo</button>`;
  area.innerHTML = botoes;
  area.querySelectorAll("button[data-pagina]").forEach(btn => btn.addEventListener("click", () => {
    const novaPagina = Number(btn.dataset.pagina);
    if (novaPagina < 1 || novaPagina > totalPaginas) return;
    paginaProdutos = novaPagina; mostrarProdutos();
    document.getElementById("produtos").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}

// Adiciona um produto ao carrinho
function adicionarCarrinho(id) {

  const produto = produtos.find(function(item) {
    return item.id === id;
  });

  const item = carrinho.find(function(item) {
    return item.id === id;
  });

  const quantidadeAtual = item ? item.quantidade : 0;
  if (Number(produto.estoque ?? 0) <= quantidadeAtual) {
    mostrarAviso('Quantidade indisponível no estoque.');
    return;
  }

  if (item) {

    item.quantidade++;

  } else {

    carrinho.push({
      ...produto,
      quantidade: 1
    });

  }

  atualizarCarrinho();

  mostrarAviso("Produto adicionado ao carrinho!");

}

// Atualiza as informações do carrinho
function atualizarCarrinho() {

  let quantidade = 0;
  let total = 0;

  carrinho.forEach(function(item) {

    quantidade += item.quantidade;
    total += item.preco * item.quantidade;

  });

  document.getElementById("quantidadeCarrinho").textContent = quantidade;

  document.getElementById("totalCarrinho").textContent = moeda(total);

  const area = document.getElementById("itensCarrinho");

  area.innerHTML = "";

  if (carrinho.length === 0) {

    area.innerHTML = "<p class='vazio'>Seu carrinho está vazio.</p>";

  } else {

    carrinho.forEach(function(item) {

      const linha = document.createElement("div");

      linha.className = "item-carrinho";

      linha.innerHTML = `
        <span>
          ${item.nome}<br>
          <small>${item.quantidade} x ${moeda(item.preco)}</small>
        </span>

        <span>
          ${moeda(item.preco * item.quantidade)}<br>

          <button onclick="removerCarrinho(${item.id})">
            Remover
          </button>
        </span>
      `;

      area.appendChild(linha);

    });

  }

}

// Remove um produto do carrinho
function removerCarrinho(id) {

  carrinho = carrinho.filter(function(item) {
    return item.id !== id;
  });

  atualizarCarrinho();

}

// Mostra recomendações de produtos
function verRecomendacoes(id) {

  const produto = produtos.find(function(item) {
    return item.id === id;
  });

  const recomendados = produtos.filter(function(item) {

    return item.id !== id &&
      item.categoria === produto.categoria;

  });

  const area = document.getElementById("recomendacoes");

  area.innerHTML = `
    <b>Produto escolhido: ${produto.nome}</b>
    <p>Veja outros produtos da mesma categoria:</p>
  `;

  if (recomendados.length === 0) {

    area.innerHTML += "<p>Não existem sugestões no momento.</p>";

  } else {

    recomendados.forEach(function(item) {

      area.innerHTML += `
        <p>${item.nome} - ${moeda(item.preco)}</p>
      `;

    });

  }

  document.querySelector(".recomendacoes").scrollIntoView({
    behavior: "smooth"
  });

}

// Filtro das categorias
document.getElementById("categorias").addEventListener("click", function(evento) {

  if (evento.target.tagName === "BUTTON") {

    document.querySelectorAll(".categoria").forEach(function(botao) {
      botao.classList.remove("ativa");
    });

    evento.target.classList.add("ativa");

    categoriaAtual = evento.target.dataset.categoria;
    paginaProdutos = 1;

    mostrarProdutos();

  }

});

// Links do guia: aplicam o filtro da categoria correspondente.
document.querySelectorAll("[data-ir-categoria]").forEach(function(link) {
  link.addEventListener("click", function() {
    const categoria = link.dataset.irCategoria;
    const botao = Array.from(document.querySelectorAll(".categoria"))
      .find(function(item) { return item.dataset.categoria === categoria; });
    if (botao) {
      document.querySelectorAll(".categoria").forEach(function(item) {
        item.classList.remove("ativa");
      });
      botao.classList.add("ativa");
      categoriaAtual = categoria;
    paginaProdutos = 1;
      mostrarProdutos();
    }
  });
});

// Pesquisa de produtos
busca.addEventListener("input", function() {
  paginaProdutos = 1;
  mostrarProdutos();
});

// Abre o carrinho
document.getElementById("abrirCarrinho").addEventListener("click", function() {
  modalCarrinho.classList.remove("fechado");
});

// Fecha o carrinho
document.getElementById("fecharCarrinho").addEventListener("click", function() {
  modalCarrinho.classList.add("fechado");
});

// Abre e fecha o assistente
document.getElementById("abrirChat").addEventListener("click", function() {
  painelChat.classList.toggle("fechado");
  this.setAttribute("aria-expanded", String(!painelChat.classList.contains("fechado")));
});

// Fecha o assistente
document.getElementById("fecharChat").addEventListener("click", function() {
  painelChat.classList.add("fechado");
  document.getElementById("abrirChat").setAttribute("aria-expanded", "false");
});

// Ajuda do assistente no carrinho
document.getElementById("ajudaCarrinho").addEventListener("click", function() {

  modalCarrinho.classList.add("fechado");

  painelChat.classList.remove("fechado");

  enviarMensagem("Pode me ajudar com os produtos do meu carrinho?");

});

// ASSISTENTE BYTECOFFEE
// Atendimento local baseado no catálogo real da loja (não usa uma API externa).
function normalizarTexto(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function responderAssistente(pergunta) {
  const texto = normalizarTexto(pergunta);
  const dinheiro = valor => moeda(valor);

  if (!texto) return "Digite uma dúvida para eu conseguir ajudar.";

  // Cumprimentos e apresentação
  if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai|tudo bem)[!. ]*$/.test(texto)) {
    return "Olá! Sou o assistente da ByteCoffee. Posso ajudar a encontrar produtos, comparar preços, consultar seu carrinho e explicar compatibilidade de peças. O que você precisa?";
  }
  if (texto.includes("ajuda") || texto.includes("o que voce faz") || texto.includes("como funciona")) {
    return "Posso ajudar com: encontrar produtos por categoria ou nome, consultar preços, comparar opções, sugerir peças para seu computador e verificar o conteúdo do carrinho. Também posso explicar conceitos básicos de hardware.";
  }

  // Carrinho: informações detalhadas e total
  if (texto.includes("carrinho") || texto.includes("minha compra") || texto.includes("meu pedido")) {
    if (!carrinho.length) return "Seu carrinho está vazio no momento. Você pode adicionar produtos pela vitrine e depois voltar aqui para consultar o total.";
    const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    const resumo = carrinho.map(item => `${item.quantidade}x ${item.nome} (${dinheiro(item.preco * item.quantidade)})`).join("; ");
    return `Seu carrinho tem ${totalItens} item(ns): ${resumo}. Total atual: ${dinheiro(total)}.`;
  }

  // Busca direta pelo nome do produto
  const produtoExato = produtos.find(p => {
    const nome = normalizarTexto(p.nome);
    return texto.includes(nome) || nome.split(" ").filter(palavra => palavra.length > 3).every(palavra => texto.includes(palavra));
  });
  if (produtoExato) {
    return `${produtoExato.nome}: ${dinheiro(produtoExato.preco)}. Categoria: ${produtoExato.categoria}. ${produtoExato.imagem ? "O produto possui imagem na vitrine." : "Consulte os detalhes disponíveis na vitrine."} Para adicioná-lo, clique em “Adicionar ao carrinho”.`;
  }

  // Perguntas de preço e faixa de valor
  if (texto.includes("mais barato") || texto.includes("menor preco") || texto.includes("mais em conta")) {
    const baratos = [...produtos].sort((a,b) => a.preco - b.preco).slice(0, 5);
    return "Os 5 produtos de menor preço são: " + baratos.map(p => `${p.nome} — ${dinheiro(p.preco)}`).join("; ") + ".";
  }
  if (texto.includes("mais caro") || texto.includes("maior preco")) {
    const caros = [...produtos].sort((a,b) => b.preco - a.preco).slice(0, 5);
    return "Os 5 produtos de maior preço são: " + caros.map(p => `${p.nome} — ${dinheiro(p.preco)}`).join("; ") + ".";
  }
  if (texto.includes("preco") || texto.includes("quanto custa") || texto.includes("valor") || texto.includes("quanto e")) {
    const categoria = produtos.filter(p => texto.includes(normalizarTexto(p.categoria)));
    const encontrados = categoria.length ? categoria : produtos.filter(p => {
      const termos = normalizarTexto(p.nome).split(" ");
      return termos.some(t => t.length > 3 && texto.includes(t));
    });
    if (encontrados.length) return encontrados.map(p => `${p.nome}: ${dinheiro(p.preco)}`).join("\n");
    return "Posso consultar o preço de qualquer item do catálogo. Diga o nome do produto ou a categoria, por exemplo: “preço dos monitores” ou “quanto custa o Ryzen 5 5600?”.";
  }

  // Comparação simples por categoria ou nomes mencionados
  if (texto.includes("compar") || texto.includes("diferenca") || texto.includes("qual e melhor")) {
    const citados = produtos.filter(p => {
      const nome = normalizarTexto(p.nome);
      return nome.split(" ").filter(t => t.length > 3).some(t => texto.includes(t));
    });
    if (citados.length >= 2) {
      return citados.slice(0, 4).map(p => `${p.nome}: ${dinheiro(p.preco)} (${p.categoria})`).join("\n") + "\nA melhor opção depende do uso e da compatibilidade com os outros componentes. Confira as especificações antes de comprar.";
    }
    const categoria = produtos.filter(p => texto.includes(normalizarTexto(p.categoria)));
    if (categoria.length) return "Na categoria " + categoria[0].categoria + " temos: " + categoria.map(p => `${p.nome} (${dinheiro(p.preco)})`).join("; ") + ". Para indicar a melhor opção, preciso saber seu uso e orçamento.";
    return "Posso comparar os produtos do catálogo. Informe os dois nomes que deseja comparar e, se possível, diga se o foco é jogos, trabalho ou uso cotidiano.";
  }

  // Categorias: sempre consulta o catálogo real, evitando nomes inventados
  const categorias = [...new Set(produtos.map(p => p.categoria))];
  const categoriaEncontrada = categorias.find(cat => texto.includes(normalizarTexto(cat)));
  const palavrasCategoria = [
    {termos:["processador","cpu","ryzen","intel"], nome:"Processadores"},
    {termos:["placa de video","gpu","rtx","radeon"], nome:"Placas de vídeo"},
    {termos:["memoria","ram","ssd","hd","armazenamento"], nome:"Memórias"},
    {termos:["placa mae","motherboard"], nome:"Placas-mãe"},
    {termos:["fonte","alimentacao"], nome:"Fontes"},
    {termos:["gabinete","case"], nome:"Gabinetes"},
    {termos:["cooler","refrigeracao","ventoinha","water cooler"], nome:"Refrigeração"},
    {termos:["monitor","tela"], nome:"Monitores"},
    {termos:["teclado","mouse","headset","periferico"], nome:"Periféricos"},
    {termos:["webcam","caixa de som","nobreak","hdmi","wifi","wi-fi","acessorio"], nome:"Acessórios"}
  ];
  const mapeamento = palavrasCategoria.find(grupo => grupo.termos.some(t => texto.includes(normalizarTexto(t))));
  const categoria = categoriaEncontrada || (mapeamento && mapeamento.nome);
  if (categoria) {
    const lista = produtos.filter(p => p.categoria === categoria);
    if (!lista.length) return `No momento não encontrei produtos na categoria ${categoria}.`;
    return `Temos ${lista.length} produto(s) em ${categoria}: ` + lista.map(p => `${p.nome} — ${dinheiro(p.preco)}`).join("; ") + ". Se quiser, posso ajudar a escolher com base no seu orçamento e no uso que pretende fazer.";
  }

  // Recomendações orientadas ao uso, sem prometer compatibilidade automática
  if (texto.includes("jogo") || texto.includes("gamer") || texto.includes("jogar")) {
    return "Para um computador voltado a jogos, vale avaliar principalmente processador, placa de vídeo, memória RAM, fonte e refrigeração. Na ByteMind há Ryzen 5 5600, Intel Core i5, RTX 4090, RX 7600, memórias e fontes. Diga seu orçamento e quais jogos pretende usar para eu filtrar as opções. A compatibilidade precisa ser conferida entre as peças.";
  }
  if (texto.includes("trabalho") || texto.includes("estudo") || texto.includes("escritorio")) {
    return "Para estudo e trabalho, normalmente vale priorizar um SSD, memória suficiente, um monitor confortável e um processador adequado aos programas usados. Temos SSDs, memórias, processadores e monitores. Quais programas você pretende utilizar e qual é seu orçamento?";
  }
  if (texto.includes("compatib") || texto.includes("serve") || texto.includes("funciona junto") || texto.includes("montar pc") || texto.includes("montagem")) {
    return "Posso ajudar a conferir a compatibilidade, mas preciso dos modelos exatos. Os pontos principais são: soquete do processador e placa-mãe, tipo de memória RAM, potência e conectores da fonte, espaço do gabinete e dimensões da placa de vídeo. Envie a lista das peças que pretende usar. Não vou afirmar compatibilidade sem esses dados.";
  }
  if (texto.includes("frete") || texto.includes("entrega") || texto.includes("prazo")) {
    return "As informações de frete e prazo não estão conectadas a um serviço de entrega neste protótipo. Você pode avançar no checkout para preencher o endereço; não consigo confirmar um prazo real por aqui.";
  }
  if (texto.includes("pagamento") || texto.includes("pix") || texto.includes("boleto") || texto.includes("cartao")) {
    return "O checkout do projeto apresenta opções demonstrativas de pagamento. Ele não confirma uma cobrança real. Confira as informações exibidas na etapa de pagamento antes de concluir o fluxo.";
  }
  if (texto.includes("obrigad")) return "Por nada! Se precisar, posso ajudar a encontrar uma peça, consultar preços ou comparar opções.";
  if (texto.includes("humano") || texto.includes("atendente") || texto.includes("contato")) {
    return "Este protótipo não possui atendimento humano conectado. Você pode continuar consultando os produtos e informações disponíveis na própria loja.";
  }

  return "Ainda não entendi exatamente sua dúvida. Posso ajudar com produtos e preços, categorias, comparação de peças, compatibilidade básica, carrinho e informações do checkout. Experimente perguntar: “Quais processadores vocês têm?” ou “Qual é o produto mais barato?”.";
}

// Adiciona mensagem na conversa
function adicionarMensagem(texto, tipo) {

  const mensagens = document.getElementById("mensagens");

  const mensagem = document.createElement("div");

  mensagem.className = "mensagem " + tipo;

  mensagem.textContent = texto;

  mensagens.appendChild(mensagem);

  mensagens.scrollTop = mensagens.scrollHeight;

}

// Envia uma pergunta pelo campo ou pelos atalhos do chat.
function enviarMensagem(pergunta) {
  const texto = String(pergunta || "").trim();
  if (!texto) return;
  adicionarMensagem(texto, "usuario");
  const entrada = document.getElementById("entradaChat");
  if (entrada) entrada.value = "";
  const resposta = responderAssistente(texto);
  setTimeout(function() {
    adicionarMensagem(resposta, "bot");
  }, 250);
}

document.getElementById("formChat").addEventListener("submit", function(evento) {
  evento.preventDefault();
  const entrada = document.getElementById("entradaChat");
  enviarMensagem(entrada.value);
});

document.getElementById("atalhosChat").addEventListener("click", function(evento) {
  const botao = evento.target.closest("[data-pergunta]");
  if (botao) enviarMensagem(botao.getAttribute("data-pergunta"));
});

// Fecha as janelas ao clicar fora do carrinho
modalCarrinho.addEventListener("click", function(evento) {

  if (evento.target === modalCarrinho) {
    modalCarrinho.classList.add("fechado");
  }

});

// Fecha as janelas com ESC
document.addEventListener("keydown", function(evento) {

  if (evento.key === "Escape") {

    modalCarrinho.classList.add("fechado");
    modalCheckout.classList.add("fechado");
    painelChat.classList.add("fechado");

  }

});

// Mostra avisos sem interromper a navegação
function mostrarAviso(texto) {
  let aviso = document.getElementById("avisoAcao");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.id = "avisoAcao";
    aviso.className = "aviso-acao";
    document.body.appendChild(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add("visivel");
  clearTimeout(mostrarAviso.timer);
  mostrarAviso.timer = setTimeout(function() {
    aviso.classList.remove("visivel");
  }, 2200);
}

// Atualiza o catálogo e as quantidades disponíveis com os dados do servidor.
async function atualizarCatalogoDaLoja() {
  try {
    const resposta = await fetch('/api/produtos');
    if (!resposta.ok) throw new Error('Não foi possível atualizar o catálogo.');
    const catalogo = await resposta.json();
    if (Array.isArray(catalogo) && catalogo.length) {
      // Junta o catálogo local completo com os dados atuais do MongoDB.
      // Assim, nenhum produto ou imagem local desaparece quando a API
      // retorna uma lista menor. O estoque só é liberado quando existe
      // registro correspondente no banco de dados.
      const produtosLocaisPorId = new Map(
        produtos.map(produto => [Number(produto.id), produto])
      );
      const produtosServidorPorId = new Map(
        catalogo.map(produto => [Number(produto.id), produto])
      );
      const todosOsIds = new Set([
        ...produtosLocaisPorId.keys(),
        ...produtosServidorPorId.keys()
      ]);

      produtos = Array.from(todosOsIds).sort((a, b) => a - b).map(id => {
        const local = produtosLocaisPorId.get(id) || {};
        const servidor = produtosServidorPorId.get(id) || null;

        return {
          ...local,
          ...(servidor || {}),
          id,
          nome: servidor?.nome || local.nome || 'Produto',
          categoria: servidor?.categoria || local.categoria || 'Outros',
          imagem: local.imagem || servidor?.imagem || '',
          preco: Number(servidor?.preco ?? local.preco ?? 0),
          // Itens ainda não cadastrados no banco aparecem, mas não podem
          // ser comprados até que o estoque seja cadastrado pelo administrador.
          estoque: servidor ? Math.max(0, Number(servidor.estoque) || 0) : 0
        };
      });
    }
  } catch (erro) {
    console.warn('Catálogo ao vivo indisponível; usando catálogo local.', erro);
  }
  mostrarProdutos();
}
atualizarCatalogoDaLoja();
atualizarCarrinho();


// FLUXO DE CHECKOUT (DEMONSTRATIVO) COM CEP E SALVAMENTO POR ETAPA
const modalCheckout = document.getElementById("modalCheckout");
const formCheckout = document.getElementById("formCheckout");
const chaveRascunhoCheckout = "bytemind_checkout_rascunho";
const chaveDadosClienteCheckout = "bytecoffee_dados_cliente";
const camposPerfilCheckout = ["nome", "email", "telefone", "cep", "logradouro", "numero", "complemento", "bairro", "cidade", "estado"];
let passoCheckout = 1;
let consultaCepEmAndamento = false;
let referenciaPagamentoAtual = "";
let codigoBarrasAtual = "";
let cupomAplicado = null;
let freteAtual = 0;
let freteInfoAtual = null;

function obterCampoCheckout(nome) {
  return formCheckout.elements.namedItem(nome);
}

function lerDadosCheckout() {
  const dados = {};
  new FormData(formCheckout).forEach(function(valor, chave) {
    dados[chave] = valor;
  });
  return dados;
}

// Mantém os dados de identificação e entrega para facilitar compras futuras.
// Os campos continuam normais e editáveis em toda nova compra.
function salvarDadosClienteCheckout() {
  if (!formCheckout) return;
  const perfil = {};
  camposPerfilCheckout.forEach(function(nome) {
    const campo = obterCampoCheckout(nome);
    if (campo) perfil[nome] = campo.value.trim();
  });
  localStorage.setItem(chaveDadosClienteCheckout, JSON.stringify(perfil));
}

function restaurarDadosClienteCheckout() {
  let perfil = {};
  try { perfil = JSON.parse(localStorage.getItem(chaveDadosClienteCheckout) || "{}") || {}; }
  catch (erro) { perfil = {}; }
  camposPerfilCheckout.forEach(function(nome) {
    const campo = obterCampoCheckout(nome);
    if (campo && typeof perfil[nome] === "string") campo.value = perfil[nome];
  });
  if (perfil.cep) atualizarStatusCep("Dados de endereço salvos. Você pode editar qualquer campo.", "sucesso");
}

// Salva os campos e a etapa atual no navegador a cada alteração.
function salvarRascunhoCheckout() {
  if (!formCheckout) return;
  const rascunho = {
    dados: lerDadosCheckout(),
    etapa: passoCheckout,
    cupom: cupomAplicado ? cupomAplicado.codigo : "",
    referencia: referenciaPagamentoAtual,
    atualizadoEm: new Date().toISOString()
  };
  localStorage.setItem(chaveRascunhoCheckout, JSON.stringify(rascunho));
}

function restaurarRascunhoCheckout() {
  let rascunho;
  try {
    rascunho = JSON.parse(localStorage.getItem(chaveRascunhoCheckout) || "null");
  } catch (erro) {
    rascunho = null;
  }
  if (!rascunho || !rascunho.dados) return;
  if (rascunho.referencia) referenciaPagamentoAtual = rascunho.referencia;
  if (rascunho.cupom && regrasCupons[rascunho.cupom]) {
    cupomAplicado = { codigo: rascunho.cupom };
    const campoCupom = document.getElementById("cupomCheckout");
    if (campoCupom) campoCupom.value = rascunho.cupom;
  }

  Object.entries(rascunho.dados).forEach(function([nome, valor]) {
    const campo = obterCampoCheckout(nome);
    if (!campo) return;
    if (campo.type === "radio") {
      const opcao = formCheckout.querySelector(
        'input[name="' + nome + '"][value="' + CSS.escape(valor) + '"]'
      );
      if (opcao) opcao.checked = true;
    } else {
      campo.value = valor;
    }
  });

  const etapaSalva = Number(rascunho.etapa);
  if (etapaSalva >= 1 && etapaSalva <= 3) passoCheckout = etapaSalva;
}

function limparRascunhoCheckout() {
  localStorage.removeItem(chaveRascunhoCheckout);
}

function atualizarStatusCep(mensagem, tipo) {
  const status = document.getElementById("statusCep");
  if (!status) return;
  status.textContent = mensagem;
  status.className = "status-cep" + (tipo ? " " + tipo : "");
}

function formatarCep(valor) {
  const numeros = valor.replace(/\D/g, "").slice(0, 8);
  return numeros.length > 5
    ? numeros.slice(0, 5) + "-" + numeros.slice(5)
    : numeros;
}

async function calcularFreteCheckout() {
  const cep = obterCampoCheckout('cep').value.replace(/\D/g, '');
  const estado = obterCampoCheckout('estado').value.trim().toUpperCase();
  const area = document.getElementById('resultadoFrete');
  if (cep.length !== 8 || !estado) { freteAtual = 0; freteInfoAtual = null; area.textContent = 'Informe um CEP válido para calcular o frete.'; return; }
  const subtotal = carrinho.reduce((s, item) => s + item.preco * item.quantidade, 0);
  const quantidade = carrinho.reduce((s, item) => s + item.quantidade, 0);
  area.textContent = 'Calculando frete demonstrativo...';
  try {
    const resposta = await fetch('/api/frete', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({cep, estado, subtotal, quantidade}) });
    const dados = await resposta.json();
    if (!resposta.ok) throw new Error(dados.erro || 'Não foi possível calcular o frete.');
    freteAtual = Number(dados.valor) || 0;
    freteInfoAtual = dados;
    area.innerHTML = `<strong>${dados.valor === 0 ? 'Frete grátis' : 'Frete estimado: ' + moeda(freteAtual)}</strong><span>${escaparHTML(dados.regiao)} • Distância aproximada: ${escaparHTML(dados.distancia_estimada || 'não informada')}</span><span>${escaparHTML(dados.modalidade)} • Prazo estimado: ${escaparHTML(dados.prazo_estimado)}</span><small>${escaparHTML(dados.aviso)}</small>`;
    atualizarResumoCheckout();
    exibirDetalhesPagamento();
  } catch (erro) { freteAtual = 0; freteInfoAtual = null; area.textContent = erro.message; }
}

// Consulta a API pública ViaCEP e preenche os dados retornados.
async function buscarCep() {
  const campoCep = obterCampoCheckout("cep");
  const cep = campoCep.value.replace(/\D/g, "");

  campoCep.value = formatarCep(campoCep.value);

  if (cep.length === 0) {
    atualizarStatusCep("Digite o CEP para preencher o endereço automaticamente.", "");
    return;
  }
  if (cep.length !== 8) {
    atualizarStatusCep("CEP incompleto. Digite os 8 números.", "erro");
    return;
  }

  consultaCepEmAndamento = true;
  atualizarStatusCep("Consultando CEP...", "carregando");

  try {
    const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");
    if (!resposta.ok) throw new Error("Falha na consulta do CEP.");
    const endereco = await resposta.json();

    // Evita aplicar uma resposta antiga caso o usuário tenha digitado outro CEP.
    if (obterCampoCheckout("cep").value.replace(/\D/g, "") !== cep) return;

    if (endereco.erro) {
      atualizarStatusCep("CEP não encontrado. Confira os números ou preencha manualmente.", "erro");
      return;
    }

    obterCampoCheckout("logradouro").value = endereco.logradouro || "";
    obterCampoCheckout("bairro").value = endereco.bairro || "";
    obterCampoCheckout("cidade").value = endereco.localidade || "";
    obterCampoCheckout("estado").value = (endereco.uf || "").toUpperCase();

    salvarRascunhoCheckout();
    atualizarStatusCep("Endereço encontrado! Confira os dados e informe o número.", "sucesso");
    await calcularFreteCheckout();
  } catch (erro) {
    atualizarStatusCep("Não foi possível consultar agora. Você pode preencher o endereço manualmente.", "erro");
  } finally {
    consultaCepEmAndamento = false;
  }
}

function gerarCodigoBarrasDemo(referencia) {
  // Sequência numérica fictícia, apenas para demonstrar a aparência do boleto.
  return ("23790" + referencia.replace(/\D/g, "") + "000000000000000000000000000000000000000").slice(0, 44);
}

function exibirDetalhesPagamento() {
  const area = document.getElementById("detalhesPagamento");
  const escolha = formCheckout.querySelector('input[name="pagamento"]:checked');
  if (!escolha) {
    area.innerHTML = "<p>Selecione uma forma de pagamento para visualizar as instruções.</p>";
    return;
  }

  const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  const desconto = calcularDescontoCupom(subtotal);
  const total = Math.max(0, subtotal - desconto + freteAtual);
  const referencia = referenciaPagamentoAtual || (referenciaPagamentoAtual = "BM" + Date.now().toString().slice(-8));

  if (escolha.value === "PIX") {
    const payload = "BYTEMIND DEMONSTRACAO - NAO PAGAVEL | Pedido: " + referencia + " | Valor: " + total.toFixed(2);
    area.innerHTML = `
      <h4>PIX — QR Code demonstrativo</h4>
      <p>Escaneie apenas para visualizar o exemplo. Este QR Code <strong>não é uma cobrança PIX válida</strong>.</p>
      <div id="qrcodePagamento" class="qr-code"></div>
      <small class="codigo-pix-texto">Conteúdo ilustrativo: ${payload}</small>
      <button type="button" class="botao botao-secundario largura" id="copiarPixDemo">Copiar texto demonstrativo</button>
      <p class="aviso-seguranca">Pedido: ${referencia} • Nenhum pagamento será realizado.</p>
    `;
    const qrArea = document.getElementById("qrcodePagamento");
    if (window.QRCode) {
      new QRCode(qrArea, { text: payload, width: 190, height: 190, correctLevel: QRCode.CorrectLevel.M });
    } else {
      qrArea.textContent = "Biblioteca de QR Code indisponível. Verifique sua conexão.";
    }
    document.getElementById("copiarPixDemo").addEventListener("click", function() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(() => mostrarAviso("Texto demonstrativo copiado!"));
      } else {
        mostrarAviso("Não foi possível copiar neste navegador.");
      }
    });
  } else if (escolha.value === "Boleto") {
    codigoBarrasAtual = gerarCodigoBarrasDemo(referencia);
    area.innerHTML = `
      <h4>Boleto — código de barras demonstrativo</h4>
      <p>Representação visual fictícia. Não é boleto bancário e não pode ser pago.</p>
      <svg id="codigoBarrasSvg" class="codigo-barras-svg"></svg>
      <strong class="linha-digitavel">${codigoBarrasAtual}</strong>
      <p class="aviso-seguranca">Pedido: ${referencia} • Valor ilustrativo: ${moeda(total)}</p>
    `;
    if (window.JsBarcode) {
      JsBarcode("#codigoBarrasSvg", codigoBarrasAtual, { format: "CODE128", displayValue: false, height: 65, margin: 8 });
    } else {
      document.getElementById("codigoBarrasSvg").outerHTML = "<p>Biblioteca de código de barras indisponível.</p>";
    }
  } else {
    area.innerHTML = `
      <h4>Cartão de crédito</h4>
      <p>Na versão real, os dados do cartão devem ser inseridos em uma página segura do gateway de pagamento.</p>
      <p class="aviso-seguranca">Este protótipo não solicita nem armazena número do cartão, validade ou CVV.</p>
      <p>Referência do pedido: <strong>${referencia}</strong></p>
    `;
  }
}

function exibirPassoCheckout(passo) {
  passoCheckout = passo;
  document.querySelectorAll(".passo-checkout").forEach(function(el) {
    el.classList.toggle("ativo", Number(el.dataset.passo) === passo);
  });
  document.querySelectorAll(".etapa").forEach(function(el, indice) {
    el.classList.toggle("ativa", indice + 1 === passo);
  });
  salvarRascunhoCheckout();
  if (passo === 3) {
    atualizarResumoCheckout();
    exibirDetalhesPagamento();
  }
}

function validarPassoCheckout() {
  const atual = document.querySelector('.passo-checkout[data-passo="' + passoCheckout + '"]');
  const campos = atual.querySelectorAll("input[required]");
  for (const campo of campos) {
    if (campo.type === "radio") {
      if (!atual.querySelector('input[name="pagamento"]:checked')) {
        alert("Selecione uma forma de pagamento.");
        return false;
      }
    } else if (!campo.reportValidity()) {
      return false;
    }
  }
  if (passoCheckout === 2 && obterCampoCheckout("cep").value.replace(/\D/g, "").length !== 8) {
    alert("Informe um CEP válido com 8 números.");
    obterCampoCheckout("cep").focus();
    return false;
  }
  salvarRascunhoCheckout();
  return true;
}

function atualizarResumoCheckout() {
  const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  const desconto = calcularDescontoCupom(subtotal);
  const total = Math.max(0, subtotal - desconto + freteAtual);
  const qtd = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  document.getElementById("resumoCheckout").innerHTML =
    "<p>" + qtd + " item(ns) no pedido</p><p>Subtotal: " + moeda(subtotal) + "</p>" +
    (desconto ? "<p class=\"desconto-checkout\">Desconto (" + cupomAplicado.codigo + "): -" + moeda(desconto) + "</p>" : "") +
    "<p>Frete: " + (freteAtual ? moeda(freteAtual) : "Grátis") + "</p>" +
    "<p>Total: <strong>" + moeda(total) + "</strong></p>";
}

const regrasCupons = {
  BYTE5: { tipo: "percentual", valor: 5, descricao: "5% de desconto" },
  HARD30: { tipo: "fixo", valor: 30, minimo: 500, descricao: "R$ 30 de desconto em compras a partir de R$ 500" },
  VIP10: { tipo: "percentual", valor: 10, descricao: "10% de desconto" }
};

function calcularDescontoCupom(subtotal) {
  if (!cupomAplicado) return 0;
  const regra = regrasCupons[cupomAplicado.codigo];
  if (!regra) return 0;
  if (regra.minimo && subtotal < regra.minimo) return 0;
  return regra.tipo === "percentual" ? subtotal * regra.valor / 100 : regra.valor;
}

function aplicarCupomCheckout() {
  const campo = document.getElementById("cupomCheckout");
  const status = document.getElementById("statusCupomCheckout");
  const codigo = campo.value.trim().toUpperCase();
  const regra = regrasCupons[codigo];
  const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  if (!regra) {
    cupomAplicado = null;
    status.textContent = "Cupom não encontrado. Confira o código e tente novamente.";
    status.className = "cupom-status erro";
  } else if (codigo === "VIP10" && !clienteAtual?.vip) {
    cupomAplicado = null;
    status.textContent = "VIP10 é exclusivo para clientes cadastrados no Grupo VIP. Entre na sua conta e faça sua inscrição.";
    status.className = "cupom-status erro";
  } else if (regra.minimo && subtotal < regra.minimo) {
    cupomAplicado = null;
    status.textContent = "Este cupom exige uma compra mínima de " + moeda(regra.minimo) + ".";
    status.className = "cupom-status erro";
  } else {
    cupomAplicado = { codigo };
    status.textContent = "Cupom " + codigo + " aplicado! " + regra.descricao + ".";
    status.className = "cupom-status sucesso";
  }
  atualizarResumoCheckout();
  exibirDetalhesPagamento();
  salvarRascunhoCheckout();
}

document.getElementById("aplicarCupom")?.addEventListener("click", aplicarCupomCheckout);
document.getElementById("cupomCheckout")?.addEventListener("keydown", evento => {
  if (evento.key === "Enter") { evento.preventDefault(); aplicarCupomCheckout(); }
});

// Salva cada digitação/seleção, inclusive ao sair de um campo.
formCheckout.addEventListener("input", function(evento) {
  if (evento.target.name === "cep") {
    evento.target.value = formatarCep(evento.target.value);
  }
  salvarDadosClienteCheckout();
  salvarRascunhoCheckout();
});
formCheckout.addEventListener("change", function() {
  salvarDadosClienteCheckout();
  salvarRascunhoCheckout();
});

const campoCepCheckout = obterCampoCheckout("cep");
campoCepCheckout.addEventListener("blur", buscarCep);
obterCampoCheckout("estado").addEventListener("blur", calcularFreteCheckout);
campoCepCheckout.addEventListener("input", function() {
  if (this.value.replace(/\D/g, "").length === 8) buscarCep();
});

formCheckout.querySelectorAll('input[name="pagamento"]').forEach(function(opcao) {
  opcao.addEventListener("change", exibirDetalhesPagamento);
});

document.getElementById("iniciarCheckout").addEventListener("click", function() {
  if (!localStorage.getItem("bytecoffee_token")) {
    modalCarrinho.classList.add("fechado");
    document.getElementById("area-cliente")?.scrollIntoView({ behavior: "smooth" });
    mostrarAviso("Entre ou crie sua conta antes de finalizar a compra.");
    return;
  }
  if (carrinho.length === 0) {
    mostrarAviso("Adicione produtos antes de finalizar a compra.");
    return;
  }
  modalCarrinho.classList.add("fechado");
  modalCheckout.classList.remove("fechado");
  formCheckout.hidden = false;
  document.getElementById("pedidoConcluido").hidden = true;

  // Cada compra começa novamente pela identificação. Os dados pessoais e
  // de entrega são recuperados, mas permanecem editáveis pelo cliente.
  formCheckout.reset();
  restaurarDadosClienteCheckout();
  if (clienteAtual) {
    obterCampoCheckout("nome").value = clienteAtual.nome || "";
    obterCampoCheckout("email").value = clienteAtual.email || "";
    obterCampoCheckout("email").readOnly = true;
    if (clienteAtual.telefone) obterCampoCheckout("telefone").value = clienteAtual.telefone;
  }
  passoCheckout = 1;
  cupomAplicado = null;
  referenciaPagamentoAtual = "BM" + Date.now().toString().slice(-8);
  codigoBarrasAtual = "";
  const campoCupom = document.getElementById("cupomCheckout");
  if (campoCupom) campoCupom.value = "";
  const statusCupom = document.getElementById("statusCupomCheckout");
  if (statusCupom) { statusCupom.textContent = "Cupons disponíveis: BYTE5, HARD30 e VIP10."; statusCupom.className = "cupom-status"; }
  exibirPassoCheckout(1);
});

document.getElementById("fecharCheckout").addEventListener("click", function() {
  salvarRascunhoCheckout();
  modalCheckout.classList.add("fechado");
});

document.querySelectorAll(".avancar-checkout").forEach(function(botao) {
  botao.addEventListener("click", async function() {
    if (!validarPassoCheckout()) return;
    if (passoCheckout === 2 && consultaCepEmAndamento) {
      mostrarAviso("Aguarde a consulta do CEP terminar.");
      return;
    }
    if (passoCheckout === 2) {
      await calcularFreteCheckout();
      if (!freteInfoAtual) { mostrarAviso("Confira o CEP e a UF para calcular o frete."); return; }
    }
    exibirPassoCheckout(Math.min(3, passoCheckout + 1));
  });
});

document.querySelectorAll(".voltar-checkout").forEach(function(botao) {
  botao.addEventListener("click", function() {
    salvarRascunhoCheckout();
    exibirPassoCheckout(Math.max(1, passoCheckout - 1));
  });
});

formCheckout.addEventListener("submit", async function(evento) {
  evento.preventDefault();
  if (!validarPassoCheckout() || carrinho.length === 0) return;

  const botaoConfirmar = formCheckout.querySelector('button[type="submit"]');
  const textoOriginal = botaoConfirmar ? botaoConfirmar.textContent : "Confirmar pedido";
  if (botaoConfirmar) { botaoConfirmar.disabled = true; botaoConfirmar.textContent = "Salvando pedido..."; }

  try {
    const dados = lerDadosCheckout();
    salvarDadosClienteCheckout();
    const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    const desconto = calcularDescontoCupom(subtotal);
    await calcularFreteCheckout();
    const total = Math.max(0, subtotal - desconto + freteAtual);
    const resposta = await fetch("/api/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + localStorage.getItem("bytecoffee_token") },
      body: JSON.stringify({
        cliente: { nome: dados.nome, email: dados.email, telefone: dados.telefone },
        endereco: {
          cep: dados.cep, logradouro: dados.logradouro, numero: dados.numero,
          complemento: dados.complemento, bairro: dados.bairro,
          cidade: dados.cidade, estado: dados.estado
        },
        pagamento: dados.pagamento,
        cupom: cupomAplicado ? cupomAplicado.codigo : null,
        desconto,
        itens: carrinho.map(item => ({ produto_id: item.id, quantidade: item.quantidade }))
      })
    });
    const resultado = await resposta.json();
    if (!resposta.ok) throw new Error(resultado.erro || "Não foi possível salvar o pedido.");

    const pedidoSalvo = resultado.pedido;
    const pedido = {
      codigo: pedidoSalvo.codigo,
      cliente: { nome: dados.nome, email: dados.email },
      pagamento: dados.pagamento,
      total: Number(pedidoSalvo.total),
      status: "Aguardando pagamento",
      pagamento_expira_em: pedidoSalvo.pagamento_expira_em
    };
    limparRascunhoCheckout();

    formCheckout.hidden = true;
    const concluido = document.getElementById("pedidoConcluido");
    const detalhesPagamentoConfirmados = document.getElementById("detalhesPagamento").innerHTML;
    concluido.hidden = false;
    concluido.innerHTML = `
      <h3>Pedido registrado com sucesso!</h3>
      <p>Pedido <strong>${escaparHTML(pedido.codigo)}</strong></p>
      <p class="status-email-compra">${escaparHTML(resultado.mensagem || "Pedido registrado. Confira seu e-mail para mais informações.")}</p>
      <p>Subtotal: ${moeda(Number(pedidoSalvo.subtotal))}</p>
      <p>Frete: ${Number(pedidoSalvo.frete) ? moeda(Number(pedidoSalvo.frete)) : "Grátis"}</p>
      ${Number(pedidoSalvo.desconto) ? `<p>Desconto: <strong>-${moeda(Number(pedidoSalvo.desconto))}</strong></p>` : ""}
      <p>Total: <strong>${moeda(pedido.total)}</strong></p>
      <p>Pagamento: ${escaparHTML(pedido.pagamento)} • Status: <strong>Aguardando confirmação</strong></p>
      <p id="prazoPagamentoCheckout" style="font-weight:700;color:#c07800">Tempo para confirmar: 05:00</p>
      <div class="detalhes-pagamento pagamento-confirmado-na-tela">${detalhesPagamentoConfirmados}</div>
      <p class="aviso-seguranca">Protótipo acadêmico: nenhum valor será cobrado. Ao confirmar abaixo, o pagamento será marcado como simulado e o pedido avançará automaticamente a cada 1 minuto até ficar em rota.</p>
      <p>Depois que o pedido estiver em rota, confirme o recebimento na Área do Cliente para liberar a avaliação.</p>
      <button type="button" class="botao primario largura" id="confirmarPagamentoSimulado">Confirmar pagamento (simulação)</button>
      <button type="button" class="botao botao-secundario largura" id="irAcompanharPedido">Acompanhar pedido</button>
      <button type="button" class="botao botao-secundario largura" id="encerrarCheckout">Fechar</button>
    `;
    iniciarContagemPagamento(pedido.codigo, pedido.pagamento_expira_em, document.getElementById("prazoPagamentoCheckout"));
    carrinho = [];
    atualizarCarrinho();
    await atualizarCatalogoDaLoja();
    document.getElementById("encerrarCheckout").addEventListener("click", function() {
      modalCheckout.classList.add("fechado");
      formCheckout.reset();
      restaurarDadosClienteCheckout();
      cupomAplicado = null;
      passoCheckout = 1;
      exibirPassoCheckout(1);
    });
    document.getElementById("confirmarPagamentoSimulado").addEventListener("click", async function() {
      const botao = this; botao.disabled = true; botao.textContent = "Confirmando pagamento...";
      try {
        const r = await fetch(`/api/clientes/pedidos/${encodeURIComponent(pedido.codigo)}/confirmar-pagamento`, { method: "POST", headers: cabecalhoAutenticado() });
        const d = await r.json(); if (!r.ok) throw new Error(d.erro || "Não foi possível confirmar o pagamento.");
        mostrarAviso(d.mensagem);
        modalCheckout.classList.add("fechado");
        document.getElementById("codigoConsulta").value = pedido.codigo;
        document.getElementById("emailConsulta").value = pedido.cliente.email;
        document.getElementById("area-cliente")?.scrollIntoView({ behavior: "smooth" });
        await carregarPedidosCliente();
      } catch (e) { mostrarAviso(e.message); botao.disabled = false; botao.textContent = "Confirmar pagamento (simulação)"; }
    });
    document.getElementById("irAcompanharPedido").addEventListener("click", function() {
      modalCheckout.classList.add("fechado");
      document.getElementById("codigoConsulta").value = pedido.codigo;
      document.getElementById("emailConsulta").value = pedido.cliente.email;
      document.getElementById("acompanhar").scrollIntoView({ behavior: "smooth" });
      consultarPedido(pedido.codigo, pedido.cliente.email);
    });
  } catch (erro) {
    mostrarAviso(erro.message || "Erro ao salvar o pedido.");
  } finally {
    if (botaoConfirmar) { botaoConfirmar.disabled = false; botaoConfirmar.textContent = textoOriginal; }
  }
});

modalCheckout.addEventListener("click", function(evento) {
  if (evento.target === modalCheckout) {
    salvarRascunhoCheckout();
    modalCheckout.classList.add("fechado");
  }
});

// Área do cliente: consulta o pedido pelo código e pelo e-mail da compra.
function escaparHTML(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[caractere]);
}

async function consultarPedido(codigo, email) {
  const resultado = document.getElementById("resultadoAcompanhamento");
  resultado.innerHTML = "<p>Consultando pedido...</p>";
  try {
    const resposta = await fetch(`/api/pedidos/${encodeURIComponent(String(codigo).trim())}?email=${encodeURIComponent(String(email).trim())}`);
    const pedido = await resposta.json();
    if (!resposta.ok) throw new Error(pedido.erro || "Pedido não encontrado.");

    const itensHTML = (pedido.itens || []).map(item =>
      `<li>${escaparHTML(item.nome_produto)} — ${Number(item.quantidade)} x ${moeda(Number(item.preco_unitario))}</li>`
    ).join("");
    resultado.innerHTML = `
      <div class="pedido-status-card">
        <h3>Pedido ${escaparHTML(pedido.codigo)}</h3>
        <p><strong>Status do pedido:</strong> ${escaparHTML(pedido.status)}</p>
        <p><strong>Status do pagamento:</strong> <span class="status-pagamento">${escaparHTML(pedido.statusPagamento)}</span></p>
        <p><strong>Forma de pagamento:</strong> ${escaparHTML(pedido.pagamento)}</p>
        <p><strong>Frete:</strong> ${Number(pedido.frete) ? moeda(Number(pedido.frete)) : "Grátis"}</p>
        <p><strong>Prazo estimado:</strong> ${escaparHTML(pedido.prazoEstimado || "Não informado")}</p>
        <p><strong>Total:</strong> ${moeda(Number(pedido.total))}</p>
        <div class="historico-rastreamento"><strong>Histórico de etapas</strong>${(pedido.historico || []).map(h => `<p>✓ ${escaparHTML(formatarStatusPedido(h.status))} — ${new Date(h.em).toLocaleString("pt-BR")}</p>`).join("")}</div>
        <p><strong>Data:</strong> ${new Date(pedido.criadoEm).toLocaleString("pt-BR")}</p>
        <strong>Produtos:</strong>
        <ul>${itensHTML}</ul>
      </div>
    `;
  } catch (erro) {
    resultado.innerHTML = `<p class="mensagem-erro">${escaparHTML(erro.message || "Não foi possível consultar o pedido.")}</p>`;
  }
}

document.getElementById("formAcompanhar").addEventListener("submit", function(evento) {
  evento.preventDefault();
  consultarPedido(document.getElementById("codigoConsulta").value, document.getElementById("emailConsulta").value);
});

// Recupera a última etapa e os dados quando a página é recarregada.
restaurarRascunhoCheckout();
exibirPassoCheckout(passoCheckout);

/* UPLOAD DE FOTO PARA A LOGO */

const uploadLogo = document.getElementById("uploadLogo");
const logoPreview = document.getElementById("logoPreview");
const textoLogo = document.getElementById("textoLogo");

if (uploadLogo) {

  uploadLogo.addEventListener("change", function() {

    const arquivo = this.files[0];

    if (!arquivo) return;

    if (!arquivo.type.startsWith("image/")) {
      alert("Selecione uma imagem válida!");
      this.value = "";
      return;
    }

    // Limite de 5 MB
    if (arquivo.size > 5 * 1024 * 1024) {
      alert("A imagem deve ter no máximo 5 MB!");
      this.value = "";
      return;
    }

    const leitor = new FileReader();

    leitor.onload = function(event) {

      logoPreview.src = event.target.result;

      logoPreview.style.display = "block";

      textoLogo.style.display = "none";

    };

    leitor.readAsDataURL(arquivo);

  });

}
// BLACK FRIDAY: preços ilustrativos, sem alterar os preços originais do catálogo.
function renderizarBlackFriday() {
  const area = document.getElementById("listaBlackFriday");
  if (!area) return;
  const selecionados = produtos.filter(p => [1, 3, 4, 5, 6, 8, 20, 21, 22, 33, 36, 38].includes(p.id));
  area.innerHTML = "";
  selecionados.forEach(produto => {
    const promocional = produto.preco * 0.85;
    const card = document.createElement("article");
    card.className = "produto produto-black";
    card.innerHTML = `
      <span class="desconto-badge">15% OFF*</span>
      ${produto.imagem ? `<div class="produto-imagem"><img src="${produto.imagem}" alt="${produto.nome}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="imagem-indisponivel">Imagem indisponível</div></div>` : `<div class="produto-icone">🖥️</div>`}
      <small>${produto.categoria}</small><h3>${produto.nome}</h3>
      <del>${moeda(produto.preco)}</del><div class="preco">${moeda(promocional)}</div>
      <button onclick="adicionarCarrinhoComPreco(${produto.id}, ${promocional.toFixed(2)})">Adicionar ao carrinho</button>`;
    area.appendChild(card);
  });
}
function adicionarCarrinhoComPreco(id, preco) {
  const produto = produtos.find(p => p.id === id);
  if (!produto) return;
  const existente = carrinho.find(item => item.id === id);
  if (existente) { existente.quantidade++; existente.preco = preco; }
  else carrinho.push({ ...produto, preco, quantidade: 1 });
  atualizarCarrinho();
  mostrarAviso("Oferta adicionada ao carrinho!");
}

// Copia códigos promocionais de demonstração.
function copiarCupom(codigo) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(codigo).then(() => mostrarAviso("Cupom " + codigo + " copiado!"))
      .catch(() => mostrarAviso("Código do cupom: " + codigo));
  } else {
    mostrarAviso("Código do cupom: " + codigo);
  }
}

// Cadastro VIP vinculado à conta autenticada no servidor.
const formVip = document.getElementById("formVip");
if (formVip) formVip.addEventListener("submit", async function(evento) {
  evento.preventDefault();
  const status = document.getElementById("statusVip");
  const botao = formVip.querySelector('button[type="submit"]');
  const token = localStorage.getItem(chaveTokenCliente);
  if (!token || !clienteAtual) {
    status.textContent = "Primeiro entre ou crie sua conta na Área do Cliente. Depois volte aqui para ativar o VIP.";
    document.getElementById("area-cliente")?.scrollIntoView({ behavior: "smooth" }); return;
  }
  const emailDigitado = document.getElementById("emailVip").value.trim().toLowerCase();
  if (emailDigitado && emailDigitado !== clienteAtual.email.toLowerCase()) {
    status.textContent = "Use o mesmo e-mail da sua conta ByteCoffee: " + clienteAtual.email; return;
  }
  botao.disabled = true; const textoOriginal = botao.textContent; botao.textContent = "Ativando VIP...";
  try {
    const resposta = await fetch("/api/clientes/vip", { method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer " + token}, body:JSON.stringify({ nome:clienteAtual.nome, email:clienteAtual.email }) });
    const dados = await resposta.json(); if (!resposta.ok) throw new Error(dados.erro || "Não foi possível ativar o VIP.");
    clienteAtual = dados.cliente || { ...clienteAtual, vip:true }; atualizarTelaConta(clienteAtual);
    status.textContent = dados.mensagem || "Sua conta agora faz parte do Grupo VIP! O cupom VIP10 está liberado.";
    mostrarAviso("Cadastro VIP confirmado!");
  } catch (erro) { status.textContent = erro.message; }
  finally { botao.disabled = false; botao.textContent = textoOriginal; }
});

// Cria cartões de avaliações reais ou exemplos claramente identificados.
function criarCardAvaliacao(a) {
  const card = document.createElement("article");
  card.className = "avaliacao-card";
  const topo = document.createElement("div"); topo.className = "avaliacao-topo";
  const estrelas = document.createElement("span"); estrelas.className = "estrelas-avaliacao";
  estrelas.textContent = "★".repeat(Number(a.nota)) + "☆".repeat(5 - Number(a.nota));
  const selo = document.createElement("small");
  selo.className = a.demonstrativa ? "avaliacao-demo-selo" : "compra-nao-verificada";
  selo.textContent = a.demonstrativa ? "Exemplo demonstrativo" : "Compra verificada";
  topo.append(estrelas, selo);
  const comentario = document.createElement("p"); comentario.textContent = a.comentario;
  const produto = document.createElement("small"); produto.className = "produto-avaliacao"; produto.textContent = "Produto: " + (a.produto || "Produto da compra"); card.appendChild(produto);
  const rodape = document.createElement("div"); rodape.className = "avaliacao-rodape";
  const avatar = document.createElement("span"); avatar.className = "avatar-avaliacao";
  avatar.textContent = (a.nome || "C").trim().charAt(0).toUpperCase();
  const identificacao = document.createElement("div");
  const nome = document.createElement("strong"); nome.textContent = a.nome || "Cliente ByteCoffee";
  const data = document.createElement("small");
  data.textContent = a.demonstrativa ? "Conteúdo ilustrativo" : (a.data ? new Date(a.data).toLocaleDateString("pt-BR", { month: "2-digit", year: "numeric" }) : "");
  identificacao.append(nome, data); rodape.append(avatar, identificacao);
  card.append(topo, comentario, rodape);
  return card;
}

// Avaliações reais e exemplos demonstrativos aparecem identificados separadamente.
async function carregarAvaliacoes() {
  const area = document.getElementById("listaAvaliacoes"); if (!area) return;
  try {
    const resposta = await fetch("/api/avaliacoes"); if (!resposta.ok) throw new Error("Falha ao buscar avaliações.");
    const lista = await resposta.json();
    const reais = lista.filter(a => !a.demonstrativa);
    const total = reais.length, media = total ? reais.reduce((s,a)=>s+Number(a.nota),0)/total : 0;
    document.getElementById("mediaAvaliacoes").textContent = total ? media.toFixed(1) : "—";
    document.getElementById("totalAvaliacoes").textContent = total ? `${total} ${total===1?"avaliação verificada":"avaliações verificadas"}` : "Ainda sem avaliações verificadas";
    const distribuicao = document.getElementById("distribuicaoNotas");
    if (distribuicao) distribuicao.innerHTML = [5,4,3,2,1].map(nota=>{const qtd=reais.filter(a=>Number(a.nota)===nota).length;const pct=total?Math.round(qtd/total*100):0;return `<div class="linha-nota"><span>${nota}★</span><div><i style="width:${pct}%"></i></div><small>${pct}%</small></div>`;}).join("");
    area.innerHTML = "";
    lista.forEach(a => area.appendChild(criarCardAvaliacao(a)));
    const aviso = document.createElement("p"); aviso.className = "aviso-avaliacoes-demo";
    aviso.textContent = "Atenção: avaliações com o selo ‘Exemplo demonstrativo’ são fictícias e servem apenas para apresentação do projeto. A média considera somente compras verificadas.";
    area.appendChild(aviso);
  } catch(e) { area.innerHTML="<p class='mensagem-erro'>Não foi possível carregar as avaliações agora.</p>"; }
}

const trilhoAvaliacoes = document.getElementById("listaAvaliacoes");
document.getElementById("voltarAvaliacoes")?.addEventListener("click",()=>trilhoAvaliacoes.scrollBy({left:-320,behavior:"smooth"}));
document.getElementById("avancarAvaliacoes")?.addEventListener("click",()=>trilhoAvaliacoes.scrollBy({left:320,behavior:"smooth"}));
const formAvaliacao = document.getElementById("formAvaliacao");
if (formAvaliacao) formAvaliacao.addEventListener("submit",async function(evento){
  evento.preventDefault();
  if (!localStorage.getItem(chaveTokenCliente)||!clienteAtual) { mostrarAviso("Entre na sua conta para avaliar uma compra entregue.");document.getElementById("area-cliente")?.scrollIntoView({behavior:"smooth"});return; }
  const botao=formAvaliacao.querySelector('button[type="submit"]');botao.disabled=true;
  try {
    const resposta=await fetch("/api/avaliacoes",{method:"POST",headers:cabecalhoAutenticado(),body:JSON.stringify({codigo_pedido:document.getElementById("pedidoAvaliacao").value,nota:Number(document.getElementById("notaAvaliacao").value),comentario:document.getElementById("textoAvaliacao").value.trim()})});
    const dados=await resposta.json();if(!resposta.ok)throw new Error(dados.erro||"Não foi possível enviar a avaliação.");
    formAvaliacao.reset();await carregarAvaliacoes();await carregarPedidosCliente();mostrarAviso(dados.mensagem||"Obrigado por avaliar a ByteCoffee!");
  } catch(erro){mostrarAviso(erro.message);} finally{botao.disabled=false;}
});
function atualizarPedidosDisponiveisParaAvaliacao(pedidos) {
  const select=document.getElementById("pedidoAvaliacao");if(!select)return;const atual=select.value;
  const entregues=pedidos.filter(p=>p.status==="entregue"&&!p.avaliado);
  select.innerHTML='<option value="">Selecione um pedido entregue</option>'+entregues.map(p=>`<option value="${escaparHTML(p.codigo)}">Pedido ${escaparHTML(p.codigo)}</option>`).join("");
  if(entregues.some(p=>p.codigo===atual))select.value=atual;
}

mostrarProdutos();
renderizarBlackFriday();
carregarAvaliacoes();
// ================================================
// ÁREA DO CLIENTE: cadastro, login e histórico
// ================================================
let clienteAtual = null;
const chaveTokenCliente = "bytecoffee_token";
const statusConta = document.getElementById("statusContaCliente");

function mostrarStatusConta(texto, erro=false) {
  if (!statusConta) return;
  statusConta.textContent = texto;
  statusConta.classList.toggle("erro", erro);
}
function cabecalhoAutenticado() {
  return { "Content-Type": "application/json", "Authorization": "Bearer " + localStorage.getItem(chaveTokenCliente) };
}
function formatarStatusPedido(status) {
  const mapa = {
    aguardando_pagamento:"Aguardando pagamento", pago:"Pagamento confirmado",
    em_separacao:"Em separação", enviado:"Enviado", em_rota:"Em rota de entrega",
    entregue:"Entregue", cancelado:"Cancelado"
  };
  return mapa[status] || status;
}
function etapaPedido(status) {
  const etapas = ["Pedido realizado","Pagamento confirmado","Em separação","Enviado","Em rota","Entregue"];
  let atual = ({aguardando_pagamento:0,pago:1,em_separacao:2,enviado:3,em_rota:4,entregue:5,cancelado:-1})[status];
  return `<div class="linha-etapas-pedido">${etapas.map((e,i)=>`<span class="${atual >= i ? "concluida" : ""}"><i>${atual >= i ? "✓" : i+1}</i>${e}</span>`).join("")}</div>`;
}
// Evita requisições simultâneas e redesenhos desnecessários durante a atualização automática.
let assinaturaPedidosCliente = "";
function iniciarContagemPagamento(codigo, expiraEm, elemento) {
  if (!elemento || !expiraEm) return;
  let intervalo;
  const atualizar = () => {
    const restante = Math.max(0, new Date(expiraEm).getTime() - Date.now());
    const minutos = String(Math.floor(restante / 60000)).padStart(2, '0');
    const segundos = String(Math.floor((restante % 60000) / 1000)).padStart(2, '0');
    elemento.textContent = restante > 0 ? `Tempo para confirmar: ${minutos}:${segundos}` : 'Prazo encerrado. O pedido será cancelado automaticamente.';
    if (restante <= 0) { clearInterval(intervalo); setTimeout(() => { assinaturaPedidosCliente = ''; carregarPedidosCliente(true); }, 1500); }
  };
  atualizar();
  intervalo = setInterval(atualizar, 1000);
}

let requisicaoPedidosEmAndamento = false;
let pedidosClienteAtuais = [];
async function carregarPedidosCliente(silencioso = false) {
  const area = document.getElementById("listaPedidosCliente");
  if (!area || requisicaoPedidosEmAndamento) return;
  requisicaoPedidosEmAndamento = true;
  if (!silencioso && !assinaturaPedidosCliente) area.innerHTML = "<p>Consultando suas compras...</p>";
  try {
    const resposta = await fetch("/api/clientes/pedidos", { headers: cabecalhoAutenticado() });
    const dados = await resposta.json();
    if (!resposta.ok) throw new Error(dados.erro || "Não foi possível carregar os pedidos.");
    pedidosClienteAtuais = Array.isArray(dados.pedidos) ? dados.pedidos : [];
    const novaAssinatura = JSON.stringify(pedidosClienteAtuais);
    if (novaAssinatura === assinaturaPedidosCliente) return;
    assinaturaPedidosCliente = novaAssinatura;
    atualizarPedidosDisponiveisParaAvaliacao(dados.pedidos);
    area.innerHTML = dados.pedidos.length ? dados.pedidos.map(p => `
      <article class="pedido-cliente-card" id="pedido-${escaparHTML(p.codigo)}" tabindex="-1">
        <div class="pedido-cliente-cabecalho"><div><strong>Pedido ${escaparHTML(p.codigo)}</strong><small>${new Date(p.criado_em).toLocaleString("pt-BR")}</small></div>
          <span class="status-pedido-cliente">${escaparHTML(formatarStatusPedido(p.status))}</span></div>
        ${etapaPedido(p.status)}
        ${p.status === "aguardando_pagamento" && p.pagamento_expira_em ? `<p class="prazo-pagamento-pedido" data-expira="${escaparHTML(p.pagamento_expira_em)}" style="font-weight:700;color:#c07800">Prazo para pagamento: calculando...</p>` : ""}
        <div class="pedido-cliente-itens">${p.itens.map(i=>`<p>${escaparHTML(i.nome_produto)} × ${i.quantidade} <strong>${moeda(Number(i.total_item))}</strong></p>`).join("")}</div>
        <div class="pedido-cliente-rodape"><span>Pagamento: ${escaparHTML(p.status_pagamento || "Pendente")}</span><strong>Frete: ${Number(p.frete) ? moeda(Number(p.frete)) : "Grátis"} • Total: ${moeda(Number(p.total))}</strong></div>
        ${p.status === "em_rota" ? `<button type="button" class="botao primario confirmar-entrega-pedido" data-codigo="${escaparHTML(p.codigo)}">Confirmar que recebi a entrega</button>` : p.status === "entregue" ? `<p class="etapa-finalizada">Entrega confirmada! Você já pode avaliar sua compra.</p><button type="button" class="botao botao-secundario avaliar-pedido-agora" data-codigo="${escaparHTML(p.codigo)}">Avaliar produto</button>` : p.status === "aguardando_pagamento" ? `<button type="button" class="botao botao-secundario confirmar-pagamento-pedido" data-codigo="${escaparHTML(p.codigo)}">Confirmar pagamento (simulação)</button>` : `<p class="etapa-finalizada">As próximas etapas serão atualizadas automaticamente.</p>`}
      </article>`).join("") : "<p class='vazio'>Você ainda não realizou compras. Seus pedidos aparecerão aqui depois da primeira compra.</p>";
    area.querySelectorAll('.prazo-pagamento-pedido').forEach(el => {
      const expira = el.dataset.expira;
      const atualizarPrazo = () => {
        const restante = Math.max(0, new Date(expira).getTime() - Date.now());
        el.textContent = restante > 0 ? `Prazo para pagamento: ${String(Math.floor(restante / 60000)).padStart(2,'0')}:${String(Math.floor((restante % 60000) / 1000)).padStart(2,'0')}` : 'Prazo encerrado. Atualizando cancelamento...';
      };
      atualizarPrazo();
      const relogio = setInterval(() => {
        if (!el.isConnected) { clearInterval(relogio); return; }
        atualizarPrazo();
      }, 1000);
    });
    // Mantém o atalho sincronizado com o status mais recente sem mover a tela.
    definirDestinoEtapaCliente(pedidosClienteAtuais);
    area.querySelectorAll('.confirmar-pagamento-pedido').forEach(botao => botao.addEventListener('click', async () => {
      botao.disabled = true;
      try {
        const r = await fetch(`/api/clientes/pedidos/${encodeURIComponent(botao.dataset.codigo)}/confirmar-pagamento`, { method:'POST', headers:cabecalhoAutenticado() });
        const d = await r.json(); if (!r.ok) throw new Error(d.erro || 'Não foi possível confirmar o pagamento.');
        mostrarAviso(d.mensagem); await carregarPedidosCliente();
      } catch (e) { mostrarAviso(e.message); botao.disabled = false; }
    }));
    area.querySelectorAll('.confirmar-entrega-pedido').forEach(botao => botao.addEventListener('click', async () => {
      botao.disabled = true; botao.textContent = 'Confirmando recebimento...';
      try {
        const r = await fetch(`/api/clientes/pedidos/${encodeURIComponent(botao.dataset.codigo)}/confirmar-entrega`, { method:'POST', headers:cabecalhoAutenticado() });
        const d = await r.json(); if (!r.ok) throw new Error(d.erro || 'Não foi possível confirmar a entrega.');
        // Atualiza a lista de pedidos e libera o pedido recém-entregue no formulário.
        assinaturaPedidosCliente = '';
        await carregarPedidosCliente();
        const seletor = document.getElementById('pedidoAvaliacao');
        if (seletor) seletor.value = botao.dataset.codigo;
        const formularioAvaliacao = document.getElementById('formAvaliacao');
        if (formularioAvaliacao) {
          history.replaceState(null, '', location.pathname + '#formAvaliacao');
          formularioAvaliacao.scrollIntoView({ behavior:'smooth', block:'center' });
          document.getElementById('notaAvaliacao')?.focus({ preventScroll:true });
        }
        mostrarAviso(d.mensagem);
      } catch (e) { mostrarAviso(e.message); botao.disabled = false; botao.textContent = 'Confirmar que recebi a entrega'; }
    }));
    area.querySelectorAll('.avaliar-pedido-agora').forEach(botao => botao.addEventListener('click', () => {
      const seletor = document.getElementById('pedidoAvaliacao'); if (seletor) seletor.value = botao.dataset.codigo;
      document.getElementById('formAvaliacao')?.scrollIntoView({ behavior:'smooth', block:'start' });
    }));
    // Não forçamos window.scrollTo: a atualização silenciosa preserva a posição
    // natural da página e não provoca saltos durante a consulta periódica.
  } catch (erro) {
    if (!silencioso) area.innerHTML = `<p class="mensagem-erro">${escaparHTML(erro.message)}</p>`;
  } finally {
    requisicaoPedidosEmAndamento = false;
  }
}
function definirDestinoEtapaCliente(pedidos) {
  const atalho = document.getElementById("atalhoEtapaCliente");
  if (!atalho) return null;
  const pedido = [...(pedidos || [])].sort((a, b) => new Date(b.criado_em) - new Date(a.criado_em))[0];
  if (!pedido) {
    atalho.innerHTML = '<a class="botao botao-secundario" href="#produtos">Ainda não há compras. Ir para a loja →</a>';
    atalho.hidden = false;
    return { destino: document.getElementById("produtos"), tipo: "loja" };
  }
  const codigo = encodeURIComponent(pedido.codigo);
  if (pedido.status === "entregue" && !pedido.avaliado) {
    atalho.innerHTML = `<a class="botao primario" href="#formAvaliacao" data-destino-etapa="avaliar">Seu pedido foi entregue! Avaliar compra →</a>`;
    atalho.hidden = false;
    return { destino: document.getElementById("formAvaliacao"), tipo: "avaliar", codigo: pedido.codigo };
  }
  if (pedido.status === "entregue" && pedido.avaliado) {
    atalho.innerHTML = `<a class="botao botao-secundario" href="#listaPedidosCliente">Compra avaliada. Ver histórico de pedidos →</a>`;
    atalho.hidden = false;
    return { destino: document.getElementById("pedido-" + codigo), tipo: "historico" };
  }
  const texto = pedido.status === "aguardando_pagamento"
    ? "Seu pedido aguarda pagamento. Continuar para pagamento →"
    : "Acompanhe a etapa atual do seu pedido →";
  atalho.innerHTML = `<a class="botao primario" href="#pedido-${codigo}">${texto}</a>`;
  atalho.hidden = false;
  return { destino: document.getElementById("pedido-" + codigo), tipo: pedido.status === "aguardando_pagamento" ? "pagamento" : "status", codigo: pedido.codigo };
}
function direcionarClienteParaEtapa(pedidos) {
  const rota = definirDestinoEtapaCliente(pedidos);
  if (!rota) return;
  if (rota.tipo === "avaliar") {
    const seletor = document.getElementById("pedidoAvaliacao");
    if (seletor) seletor.value = rota.codigo;
  }
  let alvo = rota.destino || (rota.tipo === "avaliar" ? document.getElementById("avaliacoes") : document.getElementById("listaPedidosCliente"));
  if (rota.tipo === "pagamento" && rota.codigo) {
    alvo = document.querySelector(`#pedido-${CSS.escape(rota.codigo)} .confirmar-pagamento-pedido`) || alvo;
  }
  if (alvo) {
    alvo.scrollIntoView({ behavior: "smooth", block: "center" });
    if (rota.tipo === "pagamento") alvo.focus({ preventScroll: true });
  }
}

async function carregarContaCliente({ redirecionar = false } = {}) {
  const token = localStorage.getItem(chaveTokenCliente);
  if (!token) { atualizarTelaConta(null); return; }
  try {
    const resposta = await fetch("/api/clientes/me", { headers: cabecalhoAutenticado() });
    const dados = await resposta.json();
    if (!resposta.ok) throw new Error(dados.erro || "Sessão expirada.");
    clienteAtual = dados.cliente;
    atualizarTelaConta(clienteAtual);
    await carregarPedidosCliente();
    if (redirecionar) direcionarClienteParaEtapa(pedidosClienteAtuais);
  } catch (erro) {
    localStorage.removeItem(chaveTokenCliente);
    clienteAtual = null;
    atualizarTelaConta(null);
    pedidosClienteAtuais = [];
    const atalho = document.getElementById("atalhoEtapaCliente"); if (atalho) atalho.hidden = true;
  }
}
function atualizarTelaConta(cliente) {
  document.getElementById("clienteDesconectado").hidden = !!cliente;
  document.getElementById("clienteConectado").hidden = !cliente;
  const botaoVip = document.querySelector('#formVip button[type="submit"]');
  const statusVip = document.getElementById("statusVip");
  const nomeVip = document.getElementById("nomeVip"), emailVip = document.getElementById("emailVip");
  if (!cliente) {
    document.getElementById("seloVipCliente").hidden = true;
    if (botaoVip) { botaoVip.disabled = false; botaoVip.textContent = "Quero participar do VIP"; }
    if (nomeVip) nomeVip.value = "";
    if (emailVip) emailVip.value = "";
    if (statusVip) statusVip.textContent = "Entre na sua conta para vincular a participação VIP ao seu cadastro.";
    return;
  }
  document.getElementById("nomeClienteLogado").textContent = "Olá, " + cliente.nome + "!";
  document.getElementById("emailClienteLogado").textContent = cliente.email;
  document.getElementById("seloVipCliente").hidden = !cliente.vip;
  if (botaoVip) {
    botaoVip.disabled = !!cliente.vip;
    botaoVip.textContent = cliente.vip ? "Você já é cliente VIP" : "Quero participar do VIP";
  }
  if (nomeVip) nomeVip.value = cliente.nome;
  if (emailVip) emailVip.value = cliente.email;
  if (statusVip) statusVip.textContent = cliente.vip
    ? "Sua conta já faz parte do Grupo VIP. O cupom VIP10 está liberado."
    : "Entre para o Grupo VIP usando sua conta ByteCoffee.";
}
async function enviarAutenticacao(form, rota) {
  const botao = form.querySelector('button[type="submit"]');
  const original = botao.textContent;
  botao.disabled = true; botao.textContent = "Aguarde...";
  try {
    const dados = Object.fromEntries(new FormData(form).entries());
    const resposta = await fetch(rota, {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(dados)
    });
    const resultado = await resposta.json();
    if (!resposta.ok) throw new Error(resultado.erro || "Não foi possível autenticar.");
    localStorage.setItem(chaveTokenCliente, resultado.token);
    clienteAtual = resultado.cliente;
    assinaturaPedidosCliente = "";
    atualizarTelaConta(clienteAtual);
    mostrarStatusConta("Acesso realizado com sucesso!");
    form.reset();
    await carregarPedidosCliente();
    direcionarClienteParaEtapa(pedidosClienteAtuais);
    if (clienteAtual.telefone && obterCampoCheckout("telefone")) obterCampoCheckout("telefone").value = clienteAtual.telefone;
  } catch (erro) { mostrarStatusConta(erro.message, true); }
  finally { botao.disabled = false; botao.textContent = original; }
}
document.getElementById("formLoginCliente")?.addEventListener("submit", e => {
  e.preventDefault(); enviarAutenticacao(e.currentTarget, "/api/clientes/login");
});
document.getElementById("formCadastroCliente")?.addEventListener("submit", e => {
  e.preventDefault(); enviarAutenticacao(e.currentTarget, "/api/clientes/cadastro");
});
document.getElementById("sairContaCliente")?.addEventListener("click", async () => {
  try { await fetch("/api/clientes/sair", {method:"POST",headers:cabecalhoAutenticado()}); } catch {}
  localStorage.removeItem(chaveTokenCliente);
  clienteAtual = null;
  assinaturaPedidosCliente = "";
  atualizarTelaConta(null);
  pedidosClienteAtuais = [];
  const atalho = document.getElementById("atalhoEtapaCliente"); if (atalho) atalho.hidden = true;
  mostrarStatusConta("Você saiu da sua conta.");
});
document.getElementById("atualizarPedidosCliente")?.addEventListener("click", carregarPedidosCliente);
carregarContaCliente({ redirecionar: window.location.hash === "#area-cliente" });
// Ao abrir a Área do cliente pelo menu, leva a pessoa direto à ação pendente.
document.querySelectorAll('a[href="#area-cliente"]').forEach(link => {
  link.addEventListener("click", async evento => {
    if (!clienteAtual || !localStorage.getItem(chaveTokenCliente)) return;
    evento.preventDefault();
    await carregarPedidosCliente();
    direcionarClienteParaEtapa(pedidosClienteAtuais);
  });
});

// O servidor avança as etapas do pedido; atualizamos a área do cliente sem
// exigir que a pessoa recarregue a página ou clique em "Atualizar pedidos".
setInterval(() => {
  if (clienteAtual && !document.hidden) carregarPedidosCliente(true);
}, 15000);


// Abre a conta pelo ícone do cabeçalho.
document.querySelectorAll('a[href="#area-cliente"]').forEach(link => link.addEventListener('click', () => { const area=document.getElementById('area-cliente'); if(area) area.hidden=false; }));
document.getElementById('abrirAreaCliente')?.addEventListener('click', () => {
  const area = document.getElementById('area-cliente');
  const admin = document.getElementById('area-admin');
  if (!area) return;

  const vaiAbrir = area.hidden;
  area.hidden = !vaiAbrir;
  if (admin) admin.hidden = true;
  const acompanhar = document.getElementById('acompanhar');
  if (acompanhar) acompanhar.hidden = true;

  if (vaiAbrir) area.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
// Recuperação de senha por link enviado ao e-mail cadastrado.
const painelRecuperacao = document.getElementById('painelRecuperacaoSenha');
const formPedirRecuperacao = document.getElementById('formRecuperarSenha');
const formSalvarSenha = document.getElementById('formRedefinirSenha');
document.getElementById('abrirRecuperacaoSenha')?.addEventListener('click', () => {
  painelRecuperacao.hidden = false; formPedirRecuperacao.hidden = false; formSalvarSenha.hidden = true;
  painelRecuperacao.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.getElementById('fecharRecuperacaoSenha')?.addEventListener('click', () => { painelRecuperacao.hidden = true; });
formPedirRecuperacao?.addEventListener('submit', async e => {
  e.preventDefault(); const botao = formPedirRecuperacao.querySelector('button[type="submit"]'); botao.disabled = true;
  try {
    const email = new FormData(formPedirRecuperacao).get('email');
    const r = await fetch('/api/clientes/recuperar-senha', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({email}) });
    const d = await r.json(); if (!r.ok) throw new Error(d.erro || 'Não foi possível solicitar a recuperação.');
    mostrarStatusConta(d.mensagem || 'Confira sua caixa de entrada.');
  } catch (err) { mostrarStatusConta(err.message, true); } finally { botao.disabled = false; }
});
formSalvarSenha?.addEventListener('submit', async e => {
  e.preventDefault(); const dados = new FormData(formSalvarSenha); const senha = String(dados.get('senha') || '');
  if (senha !== String(dados.get('confirmarSenha') || '')) return mostrarStatusConta('As senhas não coincidem.', true);
  const botao = formSalvarSenha.querySelector('button[type="submit"]'); botao.disabled = true;
  try {
    const r = await fetch('/api/clientes/redefinir-senha', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({token:document.getElementById('tokenRedefinicao').value, senha}) });
    const d = await r.json(); if (!r.ok) throw new Error(d.erro || 'Não foi possível alterar a senha.');
    history.replaceState(null, '', location.pathname + '#area-cliente'); formSalvarSenha.hidden = true; mostrarStatusConta(d.mensagem); 
  } catch (err) { mostrarStatusConta(err.message, true); } finally { botao.disabled = false; }
});
const parametrosUrl = new URLSearchParams(location.search); const tokenRedefinicao = parametrosUrl.get('redefinir');
if (tokenRedefinicao && formSalvarSenha) {
  const area = document.getElementById('area-cliente'); if (area) area.hidden = false;
  painelRecuperacao.hidden = false; formPedirRecuperacao.hidden = true; formSalvarSenha.hidden = false;
  document.getElementById('tokenRedefinicao').value = tokenRedefinicao;
  setTimeout(() => painelRecuperacao.scrollIntoView({behavior:'smooth', block:'center'}), 300);
}

// Abre e fecha o acompanhamento de pedidos pelo botão do cabeçalho.
document.getElementById('abrirAcompanharPedido')?.addEventListener('click', () => {
  const area = document.getElementById('acompanhar');
  const cliente = document.getElementById('area-cliente');
  const admin = document.getElementById('area-admin');
  if (!area) return;

  const vaiAbrir = area.hidden;
  area.hidden = !vaiAbrir;
  if (cliente) cliente.hidden = true;
  if (admin) admin.hidden = true;

  if (vaiAbrir) area.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Administração: token temporário assinado pelo servidor; nunca usa credenciais no JavaScript.
const chaveTokenAdmin = 'bytecoffee_admin_token';
const formAdmin = document.getElementById('formLoginAdmin');
const painelEstoque = document.getElementById('painelEstoqueAdmin');
const statusAdmin = document.getElementById('statusAdmin');
function cabecalhoAdmin() { return {'Content-Type':'application/json', Authorization:'Bearer ' + localStorage.getItem(chaveTokenAdmin)}; }
async function carregarEstoqueAdmin() {
  const area = document.getElementById('listaEstoqueAdmin');
  try {
    const r = await fetch('/api/admin/produtos', {headers:cabecalhoAdmin()}); const lista = await r.json(); if (!r.ok) throw new Error(lista.erro || 'Não foi possível carregar o estoque.');
    area.innerHTML = lista.map(p => `<form class="linha-estoque-admin" data-id="${p.id}"><div><strong>${escaparHTML(p.nome)}</strong><small>Estoque atual: ${p.estoque}</small></div><label>Nova quantidade<input type="number" name="estoque" min="0" max="100000" step="1" value="${p.estoque}" required></label><button class="botao primario" type="submit">Salvar</button></form>`).join('');
    area.querySelectorAll('form').forEach(f => f.addEventListener('submit', async ev => {
      ev.preventDefault(); const b=f.querySelector('button'); b.disabled=true;
      try { const estoque=Number(new FormData(f).get('estoque')); const rr=await fetch(`/api/admin/produtos/${f.dataset.id}/estoque`,{method:'PATCH',headers:cabecalhoAdmin(),body:JSON.stringify({estoque})}); const dd=await rr.json(); if(!rr.ok)throw new Error(dd.erro||'Falha ao atualizar.'); statusAdmin.textContent=dd.mensagem; await carregarEstoqueAdmin(); }
      catch(err){statusAdmin.textContent=err.message;} finally{b.disabled=false;}
    }));
  } catch(err) { statusAdmin.textContent=err.message; }
}
formAdmin?.addEventListener('submit', async e => {
  e.preventDefault(); const b=formAdmin.querySelector('button'); b.disabled=true;
  try { const dados=Object.fromEntries(new FormData(formAdmin).entries()); const r=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(dados)}); const d=await r.json(); if(!r.ok)throw new Error(d.erro||'Falha no acesso.'); localStorage.setItem(chaveTokenAdmin,d.token); formAdmin.hidden=true; painelEstoque.hidden=false; statusAdmin.textContent=d.mensagem; await carregarEstoqueAdmin(); }
  catch(err){statusAdmin.textContent=err.message;} finally{b.disabled=false;}
});
document.getElementById('sairAdmin')?.addEventListener('click',()=>{localStorage.removeItem(chaveTokenAdmin);formAdmin.hidden=false;formAdmin.reset();painelEstoque.hidden=true;statusAdmin.textContent='Sessão administrativa encerrada.';});
document.getElementById('abrirAreaAdminRodape')?.addEventListener('click', () => {
  const area = document.getElementById('area-admin');
  const cliente = document.getElementById('area-cliente');
  if (!area) return;

  const vaiAbrir = area.hidden;
  area.hidden = !vaiAbrir;
  if (cliente) cliente.hidden = true;
  const acompanhar = document.getElementById('acompanhar');
  if (acompanhar) acompanhar.hidden = true;

  if (vaiAbrir) area.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


// Botão para mostrar ou esconder a senha digitada.
(function adicionarVisualizacaoSenha() {
  const estilo = document.createElement("style");
  estilo.textContent = `
    .campo-senha-visivel {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
    }
    .campo-senha-visivel input {
      flex: 1;
      min-width: 0;
    }
    .botao-mostrar-senha {
      flex: 0 0 auto;
      border: 1px solid rgba(154,171,192,.28);
      border-radius: 8px;
      background: #172438;
      color: #00c8ff;
      padding: 10px 12px;
      cursor: pointer;
      font: inherit;
      line-height: 1;
    }
    .botao-mostrar-senha:hover {
      border-color: #00c8ff;
    }
    .botao-mostrar-senha:focus-visible {
      outline: 2px solid #00c8ff;
      outline-offset: 2px;
    }
  `;
  document.head.appendChild(estilo);

  document.querySelectorAll('input[type="password"]').forEach((campo) => {
    if (campo.dataset.botaoSenhaAdicionado === "true") return;
    campo.dataset.botaoSenhaAdicionado = "true";

    const grupo = document.createElement("div");
    grupo.className = "campo-senha-visivel";
    campo.parentNode.insertBefore(grupo, campo);
    grupo.appendChild(campo);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-mostrar-senha";
    botao.textContent = "👁";
    botao.setAttribute("aria-label", "Mostrar senha");
    botao.title = "Mostrar senha";

    botao.addEventListener("click", () => {
      const mostrar = campo.type === "password";
      campo.type = mostrar ? "text" : "password";
      botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
      botao.title = mostrar ? "Ocultar senha" : "Mostrar senha";
    });

    grupo.appendChild(botao);
  });
})();
