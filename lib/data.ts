export const BG_HEX = "#0B161A";

export const CONTATO = {
  nome: "Sul da Ilha Surf Bar",
  subtitulo: "Armação · Florianópolis",
  enderecoLinha1: "Av. Antônio Borges dos Santos, 792",
  enderecoLinha2: "Armação do Pântano do Sul",
  enderecoLinha3: "Florianópolis – SC · 88066-400",
  referencia: "Perto da Praia da Armação e da trilha do Matadeiro",
  horario: "Quarta a domingo, das 18h às 00h",
  notaHorario: "Horários podem variar na temporada de verão — confirme pelo WhatsApp ou Instagram.",
  whatsapp: "(48) 99167-3090",
  whatsappHref: "https://wa.me/5548991673090",
  instagram: "@suldailha.surfbar",
  instagramHref: "https://www.instagram.com/suldailha.surfbar/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Sul+da+Ilha+Surf+Bar+Av.+Ant%C3%B4nio+Borges+dos+Santos+792+Arma%C3%A7%C3%A3o+Florian%C3%B3polis",
};

export type TagPrato = {
  label: string;
  x: number; // fração horizontal sobre PLATE (0..1)
  ly: number; // fração vertical sobre PLATE (0..1)
};

export const ANATOMIA_BURGER = [
  { label: "PÃO BRIOCHE", yPct: 0.16, dy: -225, dx: 120 },
  { label: "AIOLI DA CASA", yPct: 0.33, dy: -115, dx: 145 },
  { label: "BACON DEFUMADO", yPct: 0.44, dy: -32, dx: 150 },
  { label: "ALCATRA & CHEDDAR", yPct: 0.56, dy: 55, dx: 150 },
  { label: "ALFACE & PICLES", yPct: 0.72, dy: 165, dx: 140 },
] as const;

export const LINEUP_TAGS: TagPrato[] = [
  { label: "BURGER", x: 0.13, ly: 0.50 },
  { label: "CAMARÃO", x: 0.315, ly: 0.52 },
  { label: "VEGGIE", x: 0.50, ly: 0.48 },
  { label: "PEIXE", x: 0.685, ly: 0.52 },
  { label: "CAIPIRINHA", x: 0.87, ly: 0.45 },
];

export type ItemCardapio = {
  nome: string;
  descricao: string;
  selo?: string;
};

export type SecaoCardapio = {
  id: string;
  titulo: string;
  subtitulo: string;
  itens: ItemCardapio[];
};

/**
 * Categorias e itens baseados nas informações públicas do Sul da Ilha Surf Bar.
 * Sem preços inventados — valores atualizados devem ser consultados no bar ou WhatsApp.
 */
export const SECOES_CARDAPIO: SecaoCardapio[] = [
  {
    id: "burguers",
    titulo: "Burguers Artesanais",
    subtitulo: "Feitos na casa para fechar o pós-praia",
    itens: [
      {
        nome: "Alcatra com Bacon",
        descricao:
          "Hambúrguer artesanal de alcatra, bacon crocante defumado, queijo derretido e molho da casa no pão tostado.",
        selo: "Clássico",
      },
      {
        nome: "Veggie de Grão-de-Bico",
        descricao:
          "Opção vegetariana/vegana artesanal de grão-de-bico servida em pão australiano.",
        selo: "Veggie",
      },
      {
        nome: "Veggie de Lentilha",
        descricao:
          "Hambúrguer de lentilha temperado na casa, servido em pão australiano.",
        selo: "Veggie",
      },
    ],
  },
  {
    id: "aperitivos",
    titulo: "Aperitivos & Frutos do Mar",
    subtitulo: "Porções para dividir na mesa",
    itens: [
      {
        nome: "Camarão à Milanesa",
        descricao: "Porção de camarões frescos empanados e dourados, servidos com limão.",
        selo: "Da Ilha",
      },
      {
        nome: "Porção de Peixe",
        descricao: "Iscas de peixe crocantes preparadas na hora para compartilhar com a galera.",
      },
      {
        nome: "Petiscos do Dia",
        descricao: "Opções sazonais de boteco e frutos do mar conforme disponibilidade da casa.",
      },
    ],
  },
  {
    id: "executivos",
    titulo: "Pratos Principais & Executivos",
    subtitulo: "Pratos leves e bem servidos da costa",
    itens: [
      {
        nome: "Peixe do Dia",
        descricao: "Prato principal com peixe fresco e acompanhamentos da casa.",
      },
      {
        nome: "Sugestões Executivas",
        descricao: "Combinações individuais práticas — consulte as opções disponíveis no dia.",
      },
    ],
  },
  {
    id: "drinks",
    titulo: "Drinks, Caipirinhas & Doses",
    subtitulo: "Coquetelaria clássica e cerveja bem gelada",
    itens: [
      {
        nome: "Caipirinhas",
        descricao: "Clássica de limão e variações de frutas preparadas na hora.",
        selo: "Bar",
      },
      {
        nome: "Coquetéis Clássicos",
        descricao: "Drinks clássicos de praia e balcão feitos sob medida.",
      },
      {
        nome: "Cervejas & Doses",
        descricao: "Seleção de cervejas geladas, doses e bebidas não alcoólicas.",
      },
    ],
  },
  {
    id: "sobremesas",
    titulo: "Sobremesas",
    subtitulo: "Para fechar a noite sem pressa",
    itens: [
      {
        nome: "Sobremesas da Casa",
        descricao: "Consulte com a equipe as opções doces disponíveis na noite.",
      },
    ],
  },
];
