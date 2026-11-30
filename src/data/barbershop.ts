export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  featured?: boolean;
  bookingLabel: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  rating: number;
  text: string;
  topics: ('preco' | 'ambiente' | 'corte' | 'atendimento')[];
  highlightQuote?: string;
}

export interface SubscriptionPlan {
  id: 'corte' | 'barba' | 'completo';
  name: string;
  tagline: string;
  cadence: string;
  idealFor: string;
  includes: string[];
  comparisonSingle: string;
  comparisonMember: string;
}

export const BARBERSHOP_INFO = {
  brandName: 'Sávio Barbearia',
  fullTitle: 'Sávio Barbearia | Messejana | Assinatura',
  neighborhood: 'Messejana',
  city: 'Fortaleza - CE',
  address: 'Av. Frei Cirilo, 4000 - Lj 05 - Messejana, Fortaleza - CE, 60840-285',
  shortAddress: 'Av. Frei Cirilo, 4000 - Lj 05',
  plusCode: '5GJ3+96 Messejana, Fortaleza - CE',
  phoneDisplay: '(85) 98507-5395',
  whatsappNumber: '5585985075395',
  whatsappUrl: 'https://wa.me/5585985075395',
  instagramUrl: 'https://www.instagram.com/saviobarbearia/',
  instagramHandle: '@saviobarbearia',
  cashbarberUrl: 'https://cashbarber.com.br',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=S%C3%A1vio+Barbearia+Av.+Frei+Cirilo+4000+Lj+05+Messejana+Fortaleza+CE+60840-285',
  closingTime: '19:00',
  rating: '5,0',
  reviewCount: 495,
  sinceYear: '2019',
  logoPath: '/assets/aistudio/image_25492cc4.png',
  teamPhotoPath: '/assets/aistudio/image_a238afca.png',
  inclusiveNote: 'Empresa que acolhe a comunidade LGBTQ+',
  barbers: ['Sem preferência', 'Sávio', 'Lucas'] as const,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte',
    number: '01.',
    title: 'Corte de Precisão & Acabamento',
    subtitle: 'Degradê · Social · Visagismo',
    description:
      'Execução limpa na tesoura e na máquina, respeitando o formato do rosto e a textura natural do fio com finalização impecável.',
    highlights: [
      'Consultoria rápida de estilo com Sávio ou Lucas',
      'Contorno e pezinho alinhados na navalha',
      'Lavagem e finalização conforme preferência',
    ],
    featured: true,
    bookingLabel: 'Corte Masculino',
  },
  {
    id: 'barba',
    number: '02.',
    title: 'Barba & Navalha Clássica',
    subtitle: 'Alinhamento · Hidratação · Conforto',
    description:
      'Desenho simétrico que valoriza o maxilar, preparo cuidadoso da pele e acabamento firme sem irritação.',
    highlights: [
      'Modelagem proporcional ao rosto',
      'Lâmina descartável com higienização rigorosa',
    ],
    bookingLabel: 'Barba na Navalha',
  },
  {
    id: 'combo',
    number: '03.',
    title: 'Combo Corte + Barba',
    subtitle: 'Visual Completo · Capricho de Ponta a Ponta',
    description:
      'A combinação preferida dos clientes de longa data para sair da cadeira com corte e barba em total harmonia.',
    highlights: [
      'Integração perfeita entre costeletas, degradê e barba',
      'Atendimento sem pressa e música boa no salão',
    ],
    bookingLabel: 'Corte + Barba',
  },
  {
    id: 'assinatura',
    number: '04.',
    title: 'Clube de Assinatura CashBarber',
    subtitle: 'Recorrência · Praticidade · Economia',
    description:
      'Mantenha o corte ou a barba sempre em dia durante o mês inteiro por um valor fixo mensal integrado ao CashBarber.',
    highlights: [
      'Retoques frequentes sem pagar avulso a cada visita',
      'Gestão simples e rápida pelo CashBarber ou WhatsApp',
    ],
    bookingLabel: 'Plano de Assinatura',
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'corte',
    name: 'Assinatura Corte',
    tagline: 'Para manter o degradê e o alinhamento sempre novos.',
    cadence: 'Frequência mensal recorrente via CashBarber',
    idealFor: 'Quem renova o corte a cada semana ou quinzena',
    includes: [
      'Cortes recorrentes ao longo do mês',
      'Acabamento e alinhamento na navalha',
      'Prioridade e praticidade no agendamento',
    ],
    comparisonSingle: 'Pagamento a cada ida à barbearia',
    comparisonMember: 'Mensalidade única com visual sempre alinhado',
  },
  {
    id: 'barba',
    name: 'Assinatura Barba',
    tagline: 'Para quem precisa da barba desenhada toda semana.',
    cadence: 'Frequência mensal recorrente via CashBarber',
    idealFor: 'Rotina profissional ou manutenção constante da barba',
    includes: [
      'Desenho e aparo recorrente na navalha',
      'Cuidado contínuo com os fios e contornos',
      'Check-in direto sem burocracia no balcão',
    ],
    comparisonSingle: 'Custo acumulado por sessão avulsa',
    comparisonMember: 'Previsibilidade no orçamento mensal',
  },
  {
    id: 'completo',
    name: 'Assinatura Corte + Barba',
    tagline: 'A experiência completa do Sávio sem se preocupar com datas.',
    cadence: 'Plano completo via CashBarber',
    idealFor: 'Quem não abre mão de cabelo e barba impecáveis todo mês',
    includes: [
      'Corte e barba recorrentes no mesmo plano',
      'Atendimento com a equipe de confiança em Messejana',
      'Melhor relação custo-benefício para frequentadores assíduos',
    ],
    comparisonSingle: 'Combos avulsos acumulados no mês',
    comparisonMember: 'Plano único recomendado por assinantes 5,0',
  },
];

export const REVIEW_TOPICS = [
  { id: 'all', label: 'Todas', count: 495 },
  { id: 'preco', label: 'Preço', count: 22 },
  { id: 'ambiente', label: 'Ambiente', count: 20 },
  { id: 'corte', label: 'Corte', count: 13 },
  { id: 'atendimento', label: 'Atendimento', count: 13 },
] as const;

export const GOOGLE_SUMMARY_QUOTES = [
  'Lugar massa, música boa, corte fenomenal.',
  'Ótimo atendimento, bons preços e serviço de qualidade!',
  'Ambiente excelente, profissionais ótimos e atenciosos.',
];

export const REAL_REVIEWS: ReviewItem[] = [
  {
    id: 'humberto',
    author: 'Humberto Romero',
    meta: '5 avaliações · 4 fotos',
    timeAgo: 'há 1 semana',
    rating: 5,
    text: 'Frequento essa barbearia desde 2019 e, ao longo de todos esses anos, sempre tive uma excelente experiência. O Sávio, proprietário, é um cara excepcional, muito atencioso e dedicado a oferecer um atendimento de qualidade. O Lucas, barbeiro, também entrega um trabalho impecável.',
    topics: ['atendimento', 'corte', 'ambiente'],
  },
  {
    id: 'helio',
    author: 'Helio Salgado',
    meta: '1 avaliação verificada',
    timeAgo: 'há 1 semana',
    rating: 5,
    text: 'Já sou cliente há mais de 5 anos e continuo muito satisfeito! Atendimento sempre excelente, ambiente agradável e profissionais que trabalham com muito capricho. É bom encontrar um lugar onde a gente se sente à vontade e sabe que pode confiar no serviço. Recomendo de olhos fechados!',
    topics: ['atendimento', 'ambiente', 'corte'],
  },
  {
    id: 'rodrigo',
    author: 'Rodrigo Melo',
    meta: '9 avaliações · 9 fotos',
    timeAgo: 'há 3 semanas',
    rating: 5,
    text: 'Top demais, Sávio gente boa demais, profissional e tanto, assinando plano muito satisfeito. Preço justo e qualidade garantida.',
    topics: ['preco', 'atendimento', 'corte'],
  },
];
