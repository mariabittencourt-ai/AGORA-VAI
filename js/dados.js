/* =====================================================================
   DOCES DELAS DOCERIA — TODO O CONTEÚDO EDITÁVEL FICA AQUI
   As duas páginas (index.html e links/index.html) leem este arquivo.
   Caminhos de fotos são sempre a partir da raiz do site (ex.: "assets/fotos/x.jpg").
   Se uma foto não existir, o site mostra um quadrinho colorido com o nome.
   ===================================================================== */
window.DADOS = {

  /* ---------- Negócio ---------- */
  negocio: {
    nome: "Doces Delas Doceria",
    cidade: "Teresina-PI",
    desde: 2025,
    fuso: "America/Fortaleza",
    whatsapp: "5586988143564",
    whatsappExibicao: "(86) 9 8814-3564",
    instagramUsuario: "@ddelas.the",
    cupom: "PRIMEIRA10",
    cupomTexto: "10% de desconto no seu primeiro pedido"
  },

  /* ---------- Links de pedido ---------- */
  links: {
    pedir: "https://instadelivery.com.br/docesdelasthe", // PRINCIPAL
    ifood: "https://www.ifood.com.br/delivery/teresina-pi/majo-acai-lourival-parente/d6c57d32-6b1f-42a0-8448-49cfcb03cce1",
    ifoodLegenda: "No iFood você nos encontra como Majo Açaí",
    ifoodCurta: "aparece como Majo Açaí",
    food99: "https://oia.99app.com/dlp9/aC7fai",
    instagram: "https://instagram.com/ddelas.the"
  },

  /* Mensagens pré-preenchidas do WhatsApp */
  mensagens: {
    duvida: "Oi, Doces Delas! Tenho uma dúvida sobre os doces. Pode me ajudar? ♡",
    orcamento: "Oi, Doces Delas! Quero fazer um orçamento para uma encomenda/festa. Pode me ajudar? ♡"
  },

  /* ---------- Horário (segunda=1 ... sábado=6, domingo=0) ---------- */
  horario: {
    dias: [1, 2, 3, 4, 5],
    abre: 14,
    fecha: 17,
    texto: "Segunda a sexta, das 14h às 17h",
    textoFechado: "Sábado e domingo fechado"
  },

  /* ---------- Textos curtos ---------- */
  hero: {
    subtitulo: "Doces feitos à mão aqui em Teresina e levados até a sua porta, de segunda a sexta à tarde. É só escolher e esperar chegar."
  },

  /* Faixa que rola (marquee) */
  marquee: [
    "Feito à mão",
    "Cone trufado cheio até a ponta",
    "Só delivery em Teresina",
    "Palha italiana de dar saudade",
    "Coxinha pra festa e pro lanche",
    "Açaí trufado",
    "Brownie que abraça"
  ],

  /* ---------- Fotos ---------- */
  fotos: {
    hero: [
      { src: "assets/fotos/hero-1.jpg", alt: "Cones trufados da Doces Delas" },
      { src: "assets/fotos/hero-2.jpg", alt: "Palha italiana artesanal" },
      { src: "assets/fotos/hero-3.jpg", alt: "Coxinhas fritas na hora" },
      { src: "assets/fotos/hero-4.jpg", alt: "Açaí trufado no copo" }
    ],
    sobre: { src: "assets/fotos/sobre.jpg", alt: "Bandeja de doces de festa com palha italiana e Oreo, feitos pela Doces Delas", nome: "Foto da nossa cozinha" },
    links: { src: "assets/fotos/links-destaque.jpg", alt: "Caixas de palha italiana de amendoim e de Oreo", nome: "Doces Delas" },
    og: "assets/fotos/og.jpg", // 1200x630 — usada no compartilhamento
    instagram: [
      { src: "assets/fotos/insta-1.jpg", alt: "Palha italiana de Oreo embalada com a etiqueta da Doces Delas" },
      { src: "assets/fotos/insta-2.jpg", alt: "Brigadeiros com granulado em forminhas" },
      { src: "assets/fotos/insta-3.jpg", alt: "Coxinha de frango aberta mostrando o recheio cremoso" },
      { src: "assets/fotos/insta-4.jpg", alt: "Copo de açaí em camadas com creme" },
      { src: "assets/fotos/insta-5.jpg", alt: "Caixa de brigadeiros pretos e brancos" },
      { src: "assets/fotos/insta-6.jpg", alt: "Copo de açaí com creme na mão" }
    ]
  },

  /* ---------- Cardápio ---------- */
  categorias: [
    { id: "cones",      nome: "Cones trufados" },
    { id: "palha",      nome: "Palha italiana" },
    { id: "coxinhas",   nome: "Coxinhas" },
    { id: "acai",       nome: "Açaí trufado" },
    { id: "brownies",   nome: "Brownies e sobremesas" },
    { id: "encomendas", nome: "Encomendas" }
  ],

  /* preco: número (ex.: 12.5) ou null → mostra "Consulte no cardápio".
     destino: "whatsapp" leva ao WhatsApp (orçamento); sem destino vai ao Instadelivery.
     Para adicionar um produto, copie um bloco { ... } e mude os campos.
     (Itens abaixo são genéricos: troque pelos sabores reais.) */
  produtos: [
    { categoria: "cones", nome: "Cone trufado",
      desc: "Casquinha crocante recheada até a ponta com trufa cremosa. Cada mordida vem com uma surpresa.",
      preco: null, foto: "assets/fotos/cone-trufado.jpg" },
    { categoria: "palha", nome: "Palha italiana",
      desc: "Brigadeiro macio com biscoitinho crocante por cima. Aquele doce de vó, só que melhor.",
      preco: null, foto: "assets/fotos/palha-italiana.jpg" },
    { categoria: "coxinhas", nome: "Coxinha",
      desc: "Massa leve, recheio bem servido e fritura na hora. Boa pro lanche e pra festa.",
      preco: null, foto: "assets/fotos/coxinha.jpg" },
    { categoria: "acai", nome: "Açaí trufado",
      desc: "Açaí gelado com camadas de trufa. Refresca a tarde e adoça o dia.",
      preco: null, foto: "assets/fotos/acai-trufado.jpg" },
    { categoria: "brownies", nome: "Brownie",
      desc: "Casquinha fininha, miolo molhadinho e muito chocolate. Vai bem sozinho ou com sorvete.",
      preco: null, foto: "assets/fotos/brownie.jpg" },
    { categoria: "encomendas", nome: "Encomendas e festas",
      desc: "Cento de coxinha, kits, caixas presenteáveis e muito mais. Conta pra gente a ocasião.",
      preco: null, foto: "assets/fotos/encomendas.jpg", destino: "whatsapp", botao: "Pedir ↗" }
  ],

  /* ---------- Sobre ---------- */
  sobre: {
    texto: "Essa história começou com seis cestas e R$ 100. Não era muito, mas era o bastante para fazer, embalar e entregar com o coração. Hoje a gente segue no mesmo ritmo: cada doce é feito à mão, com ingrediente bom e atenção nos detalhes, porque doce de verdade é aquele que chega inteiro e dá vontade de repetir."
  },

  /* ---------- Nossa história ---------- */
  marcos: [
    { ano: "2021", titulo: "O nascimento da Doces Delas",
      texto: "A Doces Delas nasceu de um sonho: vender cones trufados e construir nosso próprio negócio. Mas, antes de começar, precisávamos levantar o dinheiro para investir. Foi assim que surgiu a ideia de vender cestas para o Dia dos Namorados. Conseguimos vender aproximadamente seis cestas e utilizamos todo o dinheiro arrecadado para comprar os primeiros ingredientes dos nossos cones trufados. Nossa primeira operação aconteceu no bairro Uruguai, na zona Leste de Teresina, onde Jackira morava. Foi ali que tudo começou!" },
    { ano: "2021–2023", titulo: "Primeiros passos e desafios",
      texto: "Começamos a conquistar clientes e crescer nas redes sociais, trabalhando principalmente com a venda de cones trufados. Porém, ainda muito jovens e com pouca experiência no empreendedorismo, enfrentamos dificuldades e situações que acabaram nos desanimando. Em 2023, decidimos fazer uma pausa para amadurecer, aprender mais e entender melhor o caminho que queríamos seguir." },
    { ano: "2025", titulo: "Um novo começo",
      texto: "Voltamos com outra mentalidade, mais maduras e determinadas a construir nosso próprio caminho. Sempre tivemos o desejo de conquistar nossa independência profissional e sabíamos que queríamos empreender. Recomeçamos com apenas R$ 100 de investimento, produzindo palhas italianas para vender na universidade e entre amigos do trabalho. Nosso Instagram continuava ativo e, aos poucos, nossos antigos clientes começaram a acompanhar esse novo capítulo." },
    { ano: "2025", titulo: "O retorno dos cones trufados",
      texto: "Com a volta da doceria, nossos clientes começaram a pedir um produto muito especial: os cones trufados! Atendendo a esses pedidos, trouxemos de volta o doce que deu origem ao nosso negócio, resgatando um pouco da nossa história e fortalecendo nossa conexão com quem sempre esteve conosco." },
    { ano: "Final de 2025", titulo: "A chegada das coxinhas",
      texto: "Decidimos sair um pouco da nossa zona de conforto e ampliar o cardápio com a venda de coxinhas. A novidade foi um verdadeiro marco para a Doces Delas, trazendo maior reconhecimento para a marca e impulsionando nossas vendas. Foi mais uma prova de que inovar e acreditar em novas possibilidades poderia nos levar ainda mais longe." },
    { ano: "2026", titulo: "Novos sabores, novos sonhos",
      texto: "Chegamos a 2026 com mais uma novidade: o açaí trufado! Continuamos buscando novas oportunidades, ampliando nosso cardápio e pensando sempre além do que já conquistamos. Nossa essência permanece a mesma desde o início: trabalhar com dedicação, oferecer produtos de qualidade e levar amor em forma de doce para cada cliente." }
  ],
  fechamento: {
    titulo: "E essa história ainda está só começando! ❤️",
    texto: "Hoje, somos imensamente gratas a todos que fizeram e fazem parte dessa trajetória. Cada pedido, cada indicação, cada mensagem e cada cliente que escolhe a Doces Delas contribui para que esse sonho continue crescendo. Começamos com seis cestas, R$ 100 e muita vontade de fazer acontecer."
  },

  /* ---------- Encomendas e festas ---------- */
  encomendas: [
    "Cones trufados para festas e eventos",
    "Palhas italianas em quantidade",
    "Coxinhas em cento",
    "Kits personalizados",
    "Caixas presenteáveis para quem você ama"
  ],

  /* ---------- Avaliações ----------
     Só aparecem avaliações com exemplo: false. Se não houver nenhuma real,
     a seção inteira some. notaIfood é opcional: { nota: 4.9, total: 120 } ou null. */
  notaIfood: null,
  avaliacoes: [
    { nome: "EXEMPLO — substituir", texto: "EXEMPLO — substituir pelo depoimento real de uma cliente.", nota: 5, exemplo: true }
  ]
};
