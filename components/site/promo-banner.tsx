'use client'

import { useEffect, useState } from 'react'
import { Gift, X } from 'lucide-react'
import { useLanguage } from '@/components/site/language-provider'
import { PROMO_BANNER_COPY } from '@/lib/promo-banner-i18n'

const WHATSAPP_NUMBER = '5535999503338'
const STORAGE_KEY = 'qa_promo_modal_dismissed_v1'

export function PromoBanner() {
  const { locale } = useLanguage()
  const copy = PROMO_BANNER_COPY[locale]
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== '1') {
        const timer = setTimeout(() => setVisible(true), 600)
        return () => clearTimeout(timer)
      }
    } catch {
      setVisible(true)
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
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
      onClick={handleDismiss}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px] animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-white px-7 py-9 text-center shadow-2xl sm:px-10 sm:py-10"
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={copy.closeLabel}
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto flex h-16 w-16 items-center justify-center text-ink">
          <Gift className="h-14 w-14 stroke-[1.6]" aria-hidden="true" />
        </div>

        <h2
          id="promo-modal-title"
          className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-[26px]"
        >
          {copy.title}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {copy.line1}
          <br />
          {copy.line2}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleDismiss}
          className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-royal px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-royal/90"
        >
          {copy.ctaText}
        </a>
      </div>
    </div>
  )
}