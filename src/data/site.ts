export const WHATSAPP_URL =
  'https://wa.me/5500000000000?text=Ol%C3%A1!%20Quero%20o%20diagn%C3%B3stico%20gratuito%20de%20TI%20para%20a%20minha%20pousada.';

export const CTA_LABEL = 'Quero meu diagnóstico gratuito';

export const SITE = {
  brand: 'Newnetwork',
  title: 'Newnetwork — Seu hóspede vê o pôr do sol. A gente vê a rede.',
  description:
    'TI e segurança para pousadas. Enquanto seu hóspede aproveita a estadia, a Newnetwork mantém o Wi-Fi no ar, os dados das reservas protegidos e o backup em dia.',
  linkedinUrl: 'https://www.linkedin.com/in/nilton-cyber',
  phonePlaceholder: '[SEU NÚMERO]',
  emailPlaceholder: '[SEU E-MAIL]',
  cityPlaceholder: '[CIDADE/UF]',
  cnpjPlaceholder: '[CNPJ]',
  privacyNote: 'Os dados que você enviar são usados só para retornar o seu contato.',
};

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'O pior dia', href: '#dia' },
  { label: 'Pacotes', href: '#chaves' },
  { label: 'Diagnóstico', href: '#checkin' },
  { label: 'Quem cuida', href: '#quem' },
];

export interface NetworkNode {
  icon: string;
  label: string;
  sub: string;
}

export interface NetworkLog {
  status: 'BLOQUEADO' | 'OK';
  kind: 'blocked' | 'ok';
  text: string;
}

export const HERO = {
  eyebrow: 'TI E SEGURANÇA PARA POUSADAS',
  headlineBefore: 'Seu hóspede vê o pôr do sol. ',
  headlineAccent: 'A gente vê a rede.',
  subcopy:
    'Enquanto ele posta a foto da piscina, a Newnetwork mantém o Wi-Fi no ar, os dados das reservas protegidos e o backup em dia. Mensalidade fixa, sem susto na alta temporada.',
  primaryCta: CTA_LABEL,
  secondaryCta: 'Ver o que pode dar errado',
  navCta: 'Diagnóstico grátis',
  toggleGuest: 'Visão do hóspede',
  toggleNewnetwork: 'Visão Newnetwork',
  caption: 'Clique para trocar a visão · ilustração do monitoramento',
  nodes: [
    { icon: 'fa-solid fa-shield-halved', label: 'FIREWALL', sub: 'borda ativa' },
    { icon: 'fa-solid fa-bell-concierge', label: 'RECEPÇÃO', sub: 'caixa e PDV' },
    { icon: 'fa-solid fa-video', label: 'CÂMERAS', sub: 'gravação local' },
    { icon: 'fa-solid fa-wifi', label: 'WI-FI HÓSPEDES', sub: 'rede isolada' },
    { icon: 'fa-solid fa-calendar-check', label: 'RESERVAS', sub: 'acesso restrito' },
    { icon: 'fa-solid fa-cloud-arrow-up', label: 'BACKUP NUVEM', sub: 'cópia diária' },
  ] as NetworkNode[],
  logs: [
    {
      status: 'BLOQUEADO',
      kind: 'blocked',
      text: 'tentativa de login no roteador, origem externa',
    },
    {
      status: 'OK',
      kind: 'ok',
      text: 'Wi-Fi de hóspedes separado da rede do caixa',
    },
    {
      status: 'OK',
      kind: 'ok',
      text: 'backup da recepção concluído _',
    },
  ] as NetworkLog[],
  guestView: {
    eyebrow: 'EXPERIÊNCIA DO HÓSPEDE',
    quote: '“Pôr do sol na piscina, foto postada na hora e zero queda no Wi-Fi durante todo o feriado.”',
    metrics: [
      { icon: 'fa-solid fa-sun', value: '100%', label: 'Wi-Fi estável na piscina' },
      { icon: 'fa-solid fa-credit-card', value: '0 filas', label: 'Check-in e maquininha no ar' },
      { icon: 'fa-solid fa-star', value: '5,0 ★', label: 'Avaliação da estadia' },
    ],
  },
};

export interface MarqueeItem {
  icon: string;
  label: string;
}

export const MARQUEE_ITEMS: MarqueeItem[] = [
  { icon: 'fa-solid fa-shield-halved', label: 'FIREWALL COM BLOQUEIO AUTOMÁTICO' },
  { icon: 'fa-solid fa-wifi', label: 'WI-FI DE HÓSPEDES ISOLADO' },
  { icon: 'fa-solid fa-cloud-arrow-up', label: 'BACKUP DIÁRIO TESTADO' },
  { icon: 'fa-solid fa-bug-slash', label: 'ANTIVÍRUS GERENCIADO' },
  { icon: 'fa-brands fa-whatsapp', label: 'SUPORTE POR WHATSAPP' },
  { icon: 'fa-solid fa-file-lines', label: 'RELATÓRIO MENSAL' },
];

export interface DayChapter {
  hour: string;
  withoutTitle: string;
  withoutDesc: string;
  withTitle: string;
  withDesc: string;
}

export const WORST_DAY = {
  eyebrow: 'SÁBADO DE FERIADO · POUSADA LOTADA',
  headlineBefore: 'O pior dia da alta temporada começa ',
  headlineAccent: 'às 14h.',
  subcopy:
    'Uma tarde comum de lotação, contada duas vezes: sem ninguém cuidando da rede, e com a Newnetwork.',
  withoutLabel: 'SEM CUIDADO',
  withLabel: 'COM A NEWNETWORK',
  chapters: [
    {
      hour: '14h',
      withoutTitle: 'Fila de check-in na recepção.',
      withoutDesc: 'Quarenta celulares entram no mesmo Wi-Fi que o computador do caixa.',
      withTitle: 'Hóspedes em uma rede, caixa em outra.',
      withDesc: 'Ninguém conectado no Wi-Fi da piscina chega perto do sistema de reservas.',
    },
    {
      hour: '15h',
      withoutTitle: 'A internet cai.',
      withoutDesc: 'O roteador travou. A maquininha para, as reservas online também.',
      withTitle: 'O monitoramento avisa antes do hóspede.',
      withDesc: 'A falha aparece no painel, e o atendimento começa pelo WhatsApp na hora.',
    },
    {
      hour: '17h',
      withoutTitle: 'O computador da recepção não liga.',
      withoutDesc: 'O backup? Estava num pendrive. De março.',
      withTitle: 'O backup de ontem à noite está na nuvem.',
      withDesc: 'E foi testado no mês passado. A recepção volta a operar em outra máquina.',
    },
    {
      hour: '22h',
      withoutTitle: 'Avaliação de uma estrela.',
      withoutDesc: '“Pousada linda, mas o Wi-Fi não funciona.”',
      withTitle: 'O dono janta em paz.',
      withDesc: 'Na segunda-feira chega o relatório do que foi resolvido no fim de semana.',
    },
  ] as DayChapter[],
};

export interface PackageItem {
  eyebrow: string;
  name: string;
  audience: string;
  price: string;
  period: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PACKAGES = {
  eyebrow: 'PACOTES MENSAIS',
  headlineBefore: 'Escolha a chave da ',
  headlineAccent: 'sua pousada.',
  subcopy:
    'Três níveis de cuidado, uma mensalidade fixa. Depois do diagnóstico, eu indico qual cabe no tamanho da sua pousada.',
  footnote:
    'Implantação cobrada uma única vez, à parte. Equipamentos por conta da pousada. Contrato de 12 meses, com tempo de resposta combinado por escrito.',
  items: [
    {
      eyebrow: 'QUARTO 01',
      name: 'Essencial',
      audience: 'Pousadas pequenas, até 10 quartos',
      price: 'R$ [VALOR]',
      period: '/mês',
      features: [
        'Antivírus gerenciado',
        'Backup diário das reservas e da recepção',
        'Suporte remoto por WhatsApp em horário comercial',
        'Inventário dos equipamentos',
      ],
      ctaLabel: CTA_LABEL,
    },
    {
      eyebrow: 'SUÍTE 02 · RECOMENDADO',
      name: 'Pousada Segura',
      audience: 'De 10 a 30 quartos, com Wi-Fi para hóspedes',
      price: 'R$ [VALOR]',
      period: '/mês',
      featured: true,
      features: [
        'Tudo do Essencial',
        'Firewall com bloqueio automático de ataques',
        'Wi-Fi dos hóspedes separado da rede administrativa',
        'Monitoramento da rede',
        'Chamados em service desk próprio',
        'Relatório mensal de uma página',
      ],
      ctaLabel: CTA_LABEL,
    },
    {
      eyebrow: 'MASTER 03',
      name: 'Completo',
      audience: 'Acima de 30 quartos ou resorts',
      price: 'R$ [VALOR]',
      period: '/mês',
      features: [
        'Tudo do Pousada Segura',
        'Planejamento da cobertura Wi-Fi',
        'Configuração de câmeras e gravação',
        'Plantão na alta temporada',
        'Orientação básica de LGPD para dados de hóspedes',
      ],
      ctaLabel: CTA_LABEL,
    },
  ] as PackageItem[],
};

export const CHECKIN = {
  eyebrow: 'CARTÃO DE CHECK-IN',
  headlineBefore: 'Diagnóstico gratuito, ',
  headlineAccent: 'na sua pousada.',
  ctaLabel: CTA_LABEL,
  steps: [
    {
      step: 'ETAPA 1',
      title: '30 minutos de visita',
      desc: 'Com sua autorização, no horário de menos movimento.',
    },
    {
      step: 'ETAPA 2',
      title: 'Relatório em 48 horas',
      desc: 'Uma página, sem jargão, com os 3 maiores riscos.',
    },
    {
      step: 'ETAPA 3',
      title: 'Você decide',
      desc: 'Se fizer sentido, escolhemos o pacote juntos.',
    },
  ],
  ticketSpecs: [
    { label: 'HÓSPEDE', value: 'Sua pousada' },
    { label: 'DURAÇÃO', value: '30 min' },
    { label: 'VALOR', value: 'grátis' },
  ],
};

export const FOUNDER = {
  eyebrow: 'QUEM CUIDA DA SUA REDE',
  headlineBefore: 'Segurança de empresa grande, no tamanho ',
  headlineAccent: 'de uma pousada.',
  bio: '[SEU NOME], CISO e auditor de segurança da informação, fundador da Newnetwork.',
  photoPlaceholder: '[FOTO PROFISSIONAL]',
  linkedinLabel: 'Ver perfil no LinkedIn',
  credentials: [
    {
      icon: 'fa-solid fa-certificate',
      title: 'ISO 27001 e NIST',
      desc: 'Mais de 2 anos em auditoria e boas práticas de segurança em cloud, em mais de uma empresa.',
    },
    {
      icon: 'fa-solid fa-network-wired',
      title: 'TI montada do zero',
      desc: 'Estruturou a área de TI da Federação das Indústrias de Pernambuco (SENAI, SESI e IEL).',
    },
    {
      icon: 'fa-solid fa-graduation-cap',
      title: 'Formação',
      desc: 'Cibersegurança pela UFPE e MBA em andamento em segurança, privacidade e continuidade de negócios.',
    },
  ],
  testimonial: {
    eyebrow: 'DEPOIMENTO',
    quote: '[DEPOIMENTO DE UMA POUSADA CLIENTE, com autorização do dono]',
    author: '[Nome do dono] · [Nome da pousada]',
  },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS = {
  eyebrow: 'PERGUNTAS FREQUENTES',
  headlineBefore: 'Dúvidas antes ',
  headlineAccent: 'do check-in',
  items: [
    {
      question: 'Já tenho um técnico de confiança. Preciso trocar?',
      answer:
        'Não. Posso cuidar da segurança, do backup e do monitoramento e trabalhar junto com quem já atende a sua pousada.',
    },
    {
      question: 'Preciso comprar equipamento novo?',
      answer:
        'O diagnóstico mostra o que de fato falta. Os equipamentos ficam por conta da pousada, e você não é obrigado a comprar de mim.',
    },
    {
      question: 'Como é o contrato?',
      answer:
        'Mensalidade fixa, prazo de 12 meses e tempo de resposta combinado por escrito. A implantação é cobrada uma vez, à parte.',
    },
    {
      question: 'E os dados dos meus hóspedes?',
      answer:
        'Ficam com a pousada. Meu trabalho é manter o acesso restrito a quem precisa e garantir uma cópia segura, com orientação de LGPD no pacote Completo.',
    },
  ] as FaqItem[],
};

export const CTA = {
  status: 'DIAGNÓSTICO GRATUITO DISPONÍVEL',
  headlineBefore: 'Bom dia, ',
  headlineAccent: 'alta temporada.',
  subcopy:
    'Descubra hoje o que pode derrubar a rede da sua pousada, antes que o hóspede descubra por você.',
  buttonLabel: CTA_LABEL,
};
