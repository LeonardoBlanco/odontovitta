export interface Treatment {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  image: string;
  features: string[];
  duration: string;
  idealFor: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  cro: string;
  bio: string;
  image: string;
  specialties: string[];
  instagram?: string;
  linkedin?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  treatment: string;
  comment: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "Geral" | "Tratamentos" | "Agendamento" | "Pagamento";
}

export const TREATMENTS: Treatment[] = [
  {
    id: "implantes",
    title: "Implantes Dentários",
    shortDescription: "Recupere a estética, segurança e a funcionalidade mastigatória com carga imediata e planejamento 3D.",
    fullDescription: "Os implantes dentários da OdontoVitta utilizam pinos de titânio de grau cirúrgico de altíssima biocompatibilidade e próteses de zircônia pura. Através do escaneamento intraoral 3D e cirurgia guiada sem cortes desnecessários, oferecemos recuperação ultra rápida e estética imperceptível.",
    iconName: "Sparkles",
    image: "/images/clinic-equipment.png",
    features: [
      "Planejamento 3D Guiado por Computador",
      "Pinos em Titânio Neodent / Straumann",
      "Possibilidade de Carga Imediata",
      "Recuperação Confortável e Segura"
    ],
    duration: "1 a 3 sessões para cirurgia guiada",
    idealFor: "Pessoas que perderam um ou mais dentes e buscam fixação definitiva e natural."
  },
  {
    id: "clareamento",
    title: "Clareamento Dental",
    shortDescription: "Um sorriso radiante e naturalmente mais branco com protocolos a laser e gel dessensibilizante premium.",
    fullDescription: "Combinamos a tecnologia de clareamento a laser frio em consultório com o acompanhamento de moldeiras personalizadas para uso caseiro. Nosso protocolo exclusivo protege o esmalte dos dentes e evita qualquer desconforto térmico ou sensibilidade.",
    iconName: "Sun",
    image: "/images/hero-dentist.png",
    features: [
      "Laser de última geração sem sensibilidade",
      "Géis clareadores com nitrato de potássio",
      "Resultado visível na primeira sessão",
      "Proteção de gengiva com barreira fotopolimerizável"
    ],
    duration: "1 a 2 sessões de 50min em consultório",
    idealFor: "Quem deseja eliminar manchas causadas por café, vinho e envelhecimento natural com máximo conforto."
  },
  {
    id: "invisalign",
    title: "Invisalign® & Ortodontia",
    shortDescription: "Alinhamento dental imperceptível com placas transparentes de alta tecnologia e escaneamento iTero 3D.",
    fullDescription: "O tratamento com alinhadores transparentes Invisalign é a solução mais moderna e discreta para corrigir a posição dos dentes. Através da simulação virtual iTero®, você visualiza o resultado final do seu sorriso antes mesmo de iniciar o tratamento.",
    iconName: "ShieldCheck",
    image: "/images/treatment-invisalign.png",
    features: [
      "Visualização 3D do resultado antes do início",
      "Totalmente removível para refeições e higiene",
      "Sem fios ou braquetes metálicos",
      "Consultas mais rápidas e espaçadas"
    ],
    duration: "6 a 18 meses (dependendo do caso)",
    idealFor: "Adultos e jovens que buscam correção ortodôntica discreta sem impactar a rotina."
  },
  {
    id: "lentes",
    title: "Lentes de Contato Dental",
    shortDescription: "Lâminas ultra-finas de cerâmica para harmonização da cor, formato e proporção dos seus dentes.",
    fullDescription: "As lentes de contato dental em porcelana feldspática ou dissilicato de lítio (E-Max) possuem espessura de 0.2mm a 0.5mm. Elas corrigem pequenas imperfeições, manchas resistentes, diastemas (espaços) e dentes desgastados com desgastes mínimos ou nulos.",
    iconName: "Smile",
    image: "/images/before-after.png",
    features: [
      "Cerâmica E-Max de altíssima durabilidade",
      "Design de Sorriso Digital (DSD) personalizado",
      "Test-drive do sorriso antes do procedimento final",
      "Resistente a manchas de café e alimentos"
    ],
    duration: "2 a 3 consultas",
    idealFor: "Quem quer transformar completamente a estética do sorriso com acabamento natural e sofisticado."
  },
  {
    id: "preventiva",
    title: "Odontologia Preventiva",
    shortDescription: "Check-up digital com câmera intraoral, limpeza profilática profunda e aplicação de flúor mineral.",
    fullDescription: "A saúde bucal começa pela prevenção inteligente. Realizamos profilaxia com ultrassom magnético, remoção de tártaro sem dor, check-up preventivo digital de alta resolução que identifica microcálculos e cáries em estágios iniciais.",
    iconName: "Activity",
    image: "/images/clinic-reception.png",
    features: [
      "Check-up preventivo com câmera intraoral HD",
      "Profilaxia com jacto de bicarbonato e ultrassom",
      "Aplicação de flúor mineralizante",
      "Orientação personalizada de higiene bucal"
    ],
    duration: "1 consulta de 45min",
    idealFor: "Manutenção periódica a cada 6 meses para toda a família."
  },
  {
    id: "harmonizacao",
    title: "Harmonização Orofacial",
    shortDescription: "Procedimentos sutis para valorizar a simetria do seu rosto, lábios e contornos faciais com segurança médica.",
    fullDescription: "A harmonização facial na OdontoVitta busca realçar sua beleza natural com naturalidade. Utilizamos ácido hialurônico premium, toxina botulínica e bioestimuladores de colágeno aplicados por cirurgiões especialistas em anatomia da cabeça e pescoço.",
    iconName: "HeartHandshake",
    image: "/images/dr-lucas.png",
    features: [
      "Preenchimento labial com contorno anatômico natural",
      "Toxina Botulínica para rugas e bruxismo",
      "Bioestimuladores de Colágeno (Radiesse / Sculptra)",
      "Anestesia odontológica para procedimento sem dor"
    ],
    duration: "1 sessão de 60min",
    idealFor: "Quem busca rejuvenescimento facial suave, simetria e alívio para tensões musculares faciais."
  }
];

export const SPECIALISTS: Specialist[] = [
  {
    id: "marina",
    name: "Dra. Marina Almeida",
    role: "Especialista em Estética & Lentes de Contato",
    cro: "CRO-SP 114.582",
    bio: "Mestre em Dentística Restauradora pela USP, especialista em Design de Sorriso Digital (DSD) e Lentes de Porcelana E-Max.",
    image: "/images/dr-marina.png",
    specialties: ["Estética Dental", "Lentes de Contato", "Clareamento Laser"],
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  },
  {
    id: "rafael",
    name: "Dr. Rafael Costa",
    role: "Especialista em Implantodontia & Reabilitação",
    cro: "CRO-SP 98.410",
    bio: "Doutor em Implantodontia com mais de 12 anos de experiência em cirurgias guiadas 3D e enxertos ósseos complexos.",
    image: "/images/dr-rafael.png",
    specialties: ["Implantes Guiados 3D", "Carga Imediata", "Prótese sobre Implante"],
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  },
  {
    id: "beatriz",
    name: "Dra. Beatriz Martins",
    role: "Especialista em Ortodontia & Invisalign Doctor",
    cro: "CRO-SP 121.803",
    bio: "Invisalign Top Doctor Diamond Apex, especialista em alinhadores invisíveis e ortodontia estética preventiva.",
    image: "/images/dra-beatriz.png",
    specialties: ["Invisalign®", "Ortodontia Estética", "Ortopedia Facial"],
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  },
  {
    id: "lucas",
    name: "Dr. Lucas Ferreira",
    role: "Cirurgião Bocheco & Harmonização Facial",
    cro: "CRO-SP 105.744",
    bio: "Pós-graduado em Cirurgia Bucomaxilofacial e Harmonização Orofacial em Harvard Medical School Continuing Education.",
    image: "/images/dr-lucas.png",
    specialties: ["Harmonização Orofacial", "Cirurgia Oral", "Bruxismo & DTN"],
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Carolina Mendonça",
    avatar: "/images/dr-marina.png",
    rating: 5,
    treatment: "Lentes de Contato Dental",
    comment: "Fazer minhas lentes na OdontoVitta mudou completamente a minha autoestima. O resultado ficou ultra natural, ninguém diz que são lentes! Atendimento do início ao fim com um carinho que nunca vi.",
    verified: true
  },
  {
    id: "2",
    name: "Eduardo Silveira",
    avatar: "/images/dr-rafael.png",
    rating: 5,
    treatment: "Implante 3D Carga Imediata",
    comment: "Tinha receio de cirurgia de implante por conta da dor. O Dr. Rafael usou a cirurgia guiada por computador e não senti absolutamente nada! No dia seguinte já estava trabalhando normalmente.",
    verified: true
  },
  {
    id: "3",
    name: "Juliana Paes Fontes",
    avatar: "/images/dra-beatriz.png",
    rating: 5,
    treatment: "Invisalign®",
    comment: "Tratamento ortodôntico muito rápido e discreto. A Dra. Beatriz é extremamente atenciosa e o escaneamento 3D no começo já me mostrou exatamente como meu sorriso ficaria.",
    verified: true
  },
  {
    id: "4",
    name: "Dr. Marcelo Ramos",
    avatar: "/images/dr-lucas.png",
    rating: 5,
    treatment: "Clareamento a Laser + Profilaxia",
    comment: "Ambiente impecável que parece um hotel 5 estrelas. Pontualidade britânica e profissionais com nível técnico altíssimo. Recomendo de olhos fechados para toda minha família.",
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    category: "Agendamento",
    question: "Como funciona a primeira consulta de avaliação?",
    answer: "Na sua primeira visita, realizamos uma anamnese completa, escaneamento intraoral em 3D quando indicado e fotografias digitais do seu sorriso. Nossos especialistas elaboram um plano de tratamento personalizado apresentando todas as opções, prazos e investimentos."
  },
  {
    category: "Tratamentos",
    question: "Vocês trabalham com Invisalign® e alinhadores invisíveis?",
    answer: "Sim! Somos uma clínica credenciada Invisalign Top Doctor. Utilizamos o scanner iTero Element 5D para criar a simulação 3D instantânea do seu novo sorriso sem a necessidade daquelas moldagens desconfortáveis com massa."
  },
  {
    category: "Tratamentos",
    question: "O clareamento dental estraga o esmalte dos dentes?",
    answer: "Não! Os produtos clareadores utilizados na OdontoVitta são de linha premium importada com fórmula de pH neutro e adição de nitrato de potássio e flúor. Eles agem apenas nas moléculas de pigmento profundo sem desgastar ou danificar o esmalte."
  },
  {
    category: "Pagamento",
    question: "Quais formas de pagamento e parcelamento estão disponíveis?",
    answer: "Oferecemos condições flexíveis em cartão de crédito em até 12x sem juros, PIX com desconto especial para pagamento à vista e financiamento odontológico direto mediante análise."
  },
  {
    category: "Pagamento",
    question: "A clínica aceita convênios odontológicos?",
    answer: "Trabalhamos na modalidade particular e de atendimento VIP via sistema de reembolso médico/odontológico. Nossa equipe prepara toda a documentação, laudos e recibos necessários para você solicitar o reembolso junto ao seu plano de saúde."
  },
  {
    category: "Geral",
    question: "A clínica possui estacionamento e acessibilidade?",
    answer: "Sim! Contamos com serviço de manobrista (valet parking) gratuito no próprio edifício na Av. Paulista, além de estrutura totalmente acessível com elevadores, rampas e banheiros adaptados."
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Recepção VIP OdontoVitta",
    category: "Ambiente",
    image: "/images/clinic-reception.png",
    aspect: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    id: 2,
    title: "Consultório 3D High-Tech",
    category: "Tecnologia",
    image: "/images/clinic-equipment.png",
    aspect: "col-span-1 row-span-1"
  },
  {
    id: 3,
    title: "Atendimento Humanizado",
    category: "Equipe",
    image: "/images/hero-dentist.png",
    aspect: "col-span-1 row-span-1"
  },
  {
    id: 4,
    title: "Sala de Procedimentos Estéticos",
    category: "Estrutura",
    image: "/images/before-after.png",
    aspect: "col-span-1 md:col-span-2 row-span-1"
  }
];
