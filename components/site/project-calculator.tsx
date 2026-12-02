'use client'

import { useState } from 'react'
import {
  Briefcase,
  Calendar,
  Check,
  Globe,
  Layers,
  LayoutTemplate,
  ShoppingBag,
} from 'lucide-react'
import { useLanguage } from '@/components/site/language-provider'
import { WhatsAppIcon } from '@/components/site/whatsapp-icon'
import {
  PROJECT_ADDONS,
  PROJECT_CALCULATOR_COPY,
  PROJECT_TYPES,
  type AddonId,
  type ProjectTypeId,
} from '@/lib/project-calculator-i18n'
import { cn } from '@/lib/utils'

const WHATSAPP_NUMBER = '5535999503338' // Substitua pelo WhatsApp oficial da Quality Arts caso difira do footer.tsx
const TYPE_ICONS: Record<ProjectTypeId, typeof LayoutTemplate> = {
  landing: LayoutTemplate,
  institutional: Globe,
  catalog: Layers,
  ecommerce: ShoppingBag,
}

function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}

export function ProjectCalculator() {
  const { locale } = useLanguage()
  const copy = PROJECT_CALCULATOR_COPY[locale]

  const [selectedType, setSelectedType] = useState<ProjectTypeId>('institutional')
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>(['leads', 'whatsapp'])

  const toggleAddon = (id: AddonId) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const activeType =
    PROJECT_TYPES.find((item) => item.id === selectedType) ?? PROJECT_TYPES[1]
  const activeAddonsList = PROJECT_ADDONS.filter((addon) =>
    selectedAddons.includes(addon.id)
  )

  const addonsTotal = activeAddonsList.reduce((sum, item) => sum + item.addPrice, 0)
  const addonsWeeks = activeAddonsList.reduce((sum, item) => sum + item.addWeeks, 0)

  const minPrice = activeType.minPrice + addonsTotal
  const maxPrice = activeType.maxPrice + addonsTotal
  const minWeeks = activeType.minWeeks + addonsWeeks
  const maxWeeks = activeType.maxWeeks + addonsWeeks

  const priceRangeText = `${formatBRL(minPrice)} – ${formatBRL(maxPrice)}`
  const timelineRangeText = copy.weeksUnit(minWeeks, maxWeeks)

  const projectTitle = locale === 'pt' ? activeType.titlePt : activeType.titleEn
  const addonLabels = activeAddonsList.map((a) =>
    locale === 'pt' ? a.labelPt : a.labelEn
  )

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    copy.whatsappMessage(projectTitle, addonLabels, priceRangeText, timelineRangeText)
  )}`

  return (
    <section
      id="calculator"
      className="relative border-t border-slate-200/80 bg-slate-50/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-royal/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-royal">
            <Briefcase className="h-3.5 w-3.5" />
            {copy.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {copy.titlePrefix}
            <span className="text-royal">{copy.titleHighlight}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {copy.description}
          </p>
        </div>

        {/* Grid principal */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Coluna esquerda: seleção de tipo e adicionais */}
          <div className="space-y-8 lg:col-span-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                {copy.stepTypeLabel}
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {PROJECT_TYPES.map((item) => {
                  const Icon = TYPE_ICONS[item.id]
                  const isSelected = item.id === selectedType
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedType(item.id)}
                      className={cn(
                        'group flex flex-col items-start rounded-2xl border p-5 text-left transition-all',
                        isSelected
                          ? 'border-royal bg-white shadow-md ring-2 ring-royal/15'
                          : 'border-slate-200 bg-white/80 hover:border-royal/40 hover:bg-white'
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
                            isSelected
                              ? 'bg-royal text-white'
                              : 'bg-slate-100 text-slate-600 group-hover:bg-royal/10 group-hover:text-royal'
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={cn(
                            'flex h-5 w-5 items-center justify-center rounded-full border transition-colors',
                            isSelected
                              ? 'border-royal bg-royal text-white'
                              : 'border-slate-300 bg-transparent'
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </div>

                      <span className="mt-4 text-base font-bold text-ink">
                        {locale === 'pt' ? item.titlePt : item.titleEn}
                      </span>
                      <span className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {locale === 'pt' ? item.subtitlePt : item.subtitleEn}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Funcionalidades Adicionais */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                {copy.stepAddonsLabel}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PROJECT_ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id)
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        'flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all',
                        active
                          ? 'border-royal/50 bg-royal/5 text-ink shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      )}
                    >
                      <span className="text-sm font-medium">
                        {locale === 'pt' ? addon.labelPt : addon.labelEn}
                      </span>
                      <span
                        className={cn(
                          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
                          active ? 'bg-royal' : 'bg-slate-200'
                        )}
                      >
                        <span
                          className={cn(
                            'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
                            active ? 'translate-x-6' : 'translate-x-1'
                          )}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Coluna direita: card de resumo */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-wider text-royal">
              {copy.summaryTitle}
            </p>
            <h3 className="mt-1 text-xl font-bold text-ink">{projectTitle}</h3>

            <div className="mt-6 space-y-5 border-y border-slate-100 py-5">
              <div>
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {copy.investmentLabel}
                </span>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {priceRangeText}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {copy.timelineLabel}
                </span>
                <p className="mt-1 text-lg font-bold text-emerald-700">
                  {timelineRangeText}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href="#booking"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-royal/90"
              >
                <Calendar className="h-4 w-4" />
                {copy.ctaBook}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {copy.ctaWhatsapp}
              </a>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              {copy.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}