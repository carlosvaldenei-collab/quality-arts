import type { Locale } from '@/components/site/language-provider'

export const PROMO_BANNER_COPY: Record<
  Locale,
  {
    title: string
    line1: string
    line2: string
    ctaText: string
    closeLabel: string
    whatsappMessage: string
  }
> = {
  pt: {
    title: 'OFERTA IMPERDÍVEL!',
    line1: 'Não perca! 20% OFF em projetos novos.',
    line2: 'Válido esta semana.',
    ctaText: 'QUERO MEU DESCONTO',
    closeLabel: 'Fechar janela de promoção',
    whatsappMessage:
      'Olá, Quality Arts! Vi a oferta no site (20% OFF em projetos novos válido esta semana) e quero garantir meu desconto!',
  },
  en: {
    title: 'UNMISSABLE OFFER!',
    line1: "Don't miss out! 20% OFF new projects.",
    line2: 'Valid this week.',
    ctaText: 'CLAIM MY DISCOUNT',
    closeLabel: 'Close promotion modal',
    whatsappMessage:
      'Hi, Quality Arts! I saw the promo offer on your website (20% OFF new projects valid this week) and would like to claim my discount!',
  },
}