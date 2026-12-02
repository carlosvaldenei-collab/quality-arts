import type { Locale } from '@/components/site/language-provider'

export const PROMO_BANNER_COPY: Record<
  Locale,
  {
    badge: string
    text: string
    ctaText: string
    whatsappLabel: string
    closeLabel: string
    whatsappMessage: string
  }
> = {
  pt: {
    badge: 'Promoção',
    text: 'Ganhe 20% OFF na integração WhatsApp em novos projetos!',
    ctaText: 'Fale Agora!',
    whatsappLabel: 'WhatsApp',
    closeLabel: 'Fechar aviso de promoção',
    whatsappMessage:
      'Olá, Quality Arts! Vi a promoção no topo do site (20% OFF na integração WhatsApp em novos projetos) e gostaria de saber mais.',
  },
  en: {
    badge: 'Promo',
    text: 'Get 20% OFF WhatsApp integration on new web projects!',
    ctaText: 'Claim Offer!',
    whatsappLabel: 'WhatsApp',
    closeLabel: 'Close promotion banner',
    whatsappMessage:
      'Hi, Quality Arts! I saw the promo banner on your website (20% OFF WhatsApp integration on new projects) and would like more details.',
  },
}