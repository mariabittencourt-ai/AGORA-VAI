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

  /* ---------- Nossa história (rascunhos — troque pelos seus textos) ---------- */
  marcos: [
    { ano: "2021", titulo: "A ideia nasce",
      texto: "Uma vontade grande de adoçar o dia dos outros e uma cozinha cheia de receita. Seis cestas e R$ 100 foram o primeiro passo." },
    { ano: "2021–2023", titulo: "Aprendendo na prática",
      texto: "Anos de teste, erro e acerto. A gente aprendeu a ouvir quem provava, ajustou o ponto de cada receita e foi ganhando confiança, uma encomenda de cada vez." },
    { ano: "2025", titulo: "Nasce a Doces Delas Doceria",
      texto: "O carinho virou marca, com nome, identidade e um cantinho só nosso. A Doces Delas Doceria abre as portas, ou melhor, as sacolas de entrega." },
    { ano: "2025", titulo: "Só delivery, do nosso jeito",
      texto: "Sem loja física: o doce sai da cozinha direto para a sua casa. Funcionamos de segunda a sexta à tarde, para chegar fresquinho." },
    { ano: "Final de 2025", titulo: "Mais perto de você",
      texto: "Além do nosso cardápio oficial, passamos a atender também por aplicativos, para você pedir pelo canal que for mais fácil." },
    { ano: "2026", titulo: "E o que vem por aí",
      texto: "Mais sabores, mais encomendas e a mesma vontade do primeiro dia. Quem provou já sabe: ainda tem muito doce pela frente." }
  ],
  fechamento: {
    titulo: "Obrigada por fazer parte.",
    texto: "Cada pedido que chega é um voto de confiança. A gente continua fazendo com o mesmo carinho de sempre."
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
