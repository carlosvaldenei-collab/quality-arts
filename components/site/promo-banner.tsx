'use client'

import { useEffect, useState } from 'react'
import { Gift, X } from 'lucide-react'
import { useLanguage } from '@/components/site/language-provider'
import { WhatsAppIcon } from '@/components/site/whatsapp-icon'
import { PROMO_BANNER_COPY } from '@/lib/promo-banner-i18n'

const WHATSAPP_NUMBER = '5535999503338'
const STORAGE_KEY = 'qa_promo_banner_dismissed_v1'

export function PromoBanner() {
  const { locale } = useLanguage()
  const copy = PROMO_BANNER_COPY[locale]
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') {
        setVisible(false)
      }
    } catch {
      // ignora restrições de storage
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignora restrições de storage
    }
  }

  if (!visible) return null

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    copy.whatsappMessage
  )}`

  return (
    <div
      role="region"
      aria-label={copy.badge}
      className="relative z-50 bg-royal text-white border-b border-white/15"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 text-xs sm:px-6 sm:text-sm lg:px-8">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Gift className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>{copy.text}</span>
          </span>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-white/80 underline-offset-4 transition hover:text-amber-200"
          >
            {copy.ctaText}
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white transition hover:bg-white/25 sm:inline-flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-300" />
            {copy.whatsappLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={copy.closeLabel}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white/80 transition hover:bg-white/15 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}