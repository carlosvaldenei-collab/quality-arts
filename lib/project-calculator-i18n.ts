import type { Locale } from '@/components/site/language-provider'

export type ProjectTypeId = 'landing' | 'institutional' | 'catalog' | 'ecommerce'
export type AddonId = 'leads' | 'multilingual' | 'seo' | 'whatsapp'

export interface ProjectTypeOption {
  id: ProjectTypeId
  titlePt: string
  titleEn: string
  subtitlePt: string
  subtitleEn: string
  minPrice: number
  maxPrice: number
  minWeeks: number
  maxWeeks: number
}

export interface ProjectAddonOption {
  id: AddonId
  labelPt: string
  labelEn: string
  addPrice: number
  addWeeks: number
}

export const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: 'landing',
    titlePt: 'Landing Page',
    titleEn: 'Landing Page',
    subtitlePt: 'Página de alta conversão focada em campanhas e captação rápida.',
    subtitleEn: 'High-converting single page built for campaigns and fast lead capture.',
    minPrice: 1800,
    maxPrice: 2800,
    minWeeks: 1,
    maxWeeks: 2,
  },
  {
    id: 'institutional',
    titlePt: 'Site Institucional',
    titleEn: 'Corporate Website',
    subtitlePt: 'Presença digital completa para fortalecer marca, autoridade e serviços.',
    subtitleEn: 'Complete multi-page presence to build brand authority and showcase services.',
    minPrice: 2900,
    maxPrice: 4400,
    minWeeks: 2,
    maxWeeks: 4,
  },
  {
    id: 'catalog',
    titlePt: 'Catálogo / Portal B2B',
    titleEn: 'B2B Catalog / Portal',
    subtitlePt: 'Vitrine técnica estruturada para apresentação comercial e orçamentos.',
    subtitleEn: 'Structured technical showcase designed for B2B sales and quote requests.',
    minPrice: 4400,
    maxPrice: 6800,
    minWeeks: 3,
    maxWeeks: 5,
  },
  {
    id: 'ecommerce',
    titlePt: 'Loja Virtual / E-commerce',
    titleEn: 'E-commerce Store',
    subtitlePt: 'Operação online com catálogo de produtos, checkout e gestão comercial.',
    subtitleEn: 'Online storefront with product catalog, checkout, and order management.',
    minPrice: 5400,
    maxPrice: 8500,
    minWeeks: 4,
    maxWeeks: 6,
  },
]

export const PROJECT_ADDONS: ProjectAddonOption[] = [
  {
    id: 'leads',
    labelPt: 'Captação de Leads & Formulários',
    labelEn: 'Lead Capture & Smart Forms',
    addPrice: 350,
    addWeeks: 0,
  },
  {
    id: 'multilingual',
    labelPt: 'Sistema Bilíngue (PT/EN)',
    labelEn: 'Bilingual System (PT/EN)',
    addPrice: 750,
    addWeeks: 1,
  },
  {
    id: 'seo',
    labelPt: 'SEO Técnico & Performance',
    labelEn: 'Technical SEO & Speed Optimization',
    addPrice: 450,
    addWeeks: 0,
  },
  {
    id: 'whatsapp',
    labelPt: 'Integração Direta WhatsApp',
    labelEn: 'Direct WhatsApp Integration',
    addPrice: 250,
    addWeeks: 0,
  },
]

export const PROJECT_CALCULATOR_COPY: Record<
  Locale,
  {
    eyebrow: string
    titlePrefix: string
    titleHighlight: string
    description: string
    stepTypeLabel: string
    stepAddonsLabel: string
    summaryTitle: string
    investmentLabel: string
    timelineLabel: string
    weeksUnit: (min: number, max: number) => string
    disclaimer: string
    ctaBook: string
    ctaWhatsapp: string
    whatsappMessage: (
      projectTitle: string,
      addons: string[],
      priceRange: string,
      timelineRange: string
    ) => string
  }
> = {
  pt: {
    eyebrow: 'Planejamento Transparente',
    titlePrefix: 'Calculadora de Investimento & ',
    titleHighlight: 'Prazo de Projeto',
    description:
      'Selecione o formato ideal para o momento da sua empresa e combine os recursos desejados para visualizar uma estimativa imediata de investimento e entrega.',
    stepTypeLabel: '1. Escolha o Tipo de Projeto',
    stepAddonsLabel: '2. Funcionalidades Adicionais',
    summaryTitle: 'Estimativa do Projeto',
    investmentLabel: 'Investimento estimado',
    timelineLabel: 'Prazo médio de entrega',
    weeksUnit: (min, max) => `${min} a ${max} semanas`,
    disclaimer: '*Valores e prazos estimados. Consulte para uma proposta comercial personalizada.',
    ctaBook: 'Agendar Reunião sobre esta Estimativa',
    ctaWhatsapp: 'Enviar Resumo no WhatsApp',
    whatsappMessage: (projectTitle, addons, priceRange, timelineRange) =>
      `Olá, Quality Arts! Simulei um projeto na Calculadora do site:\n\n• *Tipo:* ${projectTitle}\n• *Adicionais:* ${
        addons.length > 0 ? addons.join(', ') : 'Nenhum adicional selecionado'
      }\n• *Investimento estimado:* ${priceRange}\n• *Prazo estimado:* ${timelineRange}\n\nGostaria de conversar sobre uma proposta!`,
  },
  en: {
    eyebrow: 'Transparent Planning',
    titlePrefix: 'Project Investment & ',
    titleHighlight: 'Timeline Calculator',
    description:
      'Select the right format for your company and toggle the features you need to get an immediate estimate of investment and delivery timeline.',
    stepTypeLabel: '1. Choose Project Type',
    stepAddonsLabel: '2. Additional Features',
    summaryTitle: 'Project Estimate',
    investmentLabel: 'Estimated investment',
    timelineLabel: 'Estimated delivery timeline',
    weeksUnit: (min, max) => `${min} – ${max} weeks`,
    disclaimer: '*Estimated ranges only. Book a call for a tailored commercial proposal.',
    ctaBook: 'Book a Call About This Estimate',
    ctaWhatsapp: 'Send Summary on WhatsApp',
    whatsappMessage: (projectTitle, addons, priceRange, timelineRange) =>
      `Hi, Quality Arts! I just used the Project Calculator on your website:\n\n• *Project Type:* ${projectTitle}\n• *Add-ons:* ${
        addons.length > 0 ? addons.join(', ') : 'None selected'
      }\n• *Estimated Investment:* ${priceRange}\n• *Estimated Timeline:* ${timelineRange}\n\nI would like to discuss a proposal!`,
  },
}