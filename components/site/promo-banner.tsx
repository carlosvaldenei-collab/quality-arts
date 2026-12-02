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
      id="promo-banner"
      role="region"
      aria-label={copy.badge}
      className="peer fixed inset-x-0 top-0 z-50 flex h-10 items-center bg-royal text-white shadow-sm"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center justify-center gap-2 truncate">
          <Gift className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
          <span className="truncate font-medium">{copy.text}</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-semibold underline decoration-white/80 underline-offset-4 transition hover:text-amber-200"
          >
            {copy.ctaText}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white transition hover:bg-white/25 sm:inline-flex"
          >
            <WhatsAppIcon className="h-3 w-3 text-emerald-300" />
            {copy.whatsappLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={copy.closeLabel}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white/80 transition hover:bg-white/15 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}