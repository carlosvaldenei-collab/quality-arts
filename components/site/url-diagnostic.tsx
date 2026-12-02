'use client'

import { useState, type FormEvent } from 'react'
import { AlertTriangle, CalendarCheck, CheckCircle2, Globe, Search, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/site-data'
import { diagnoseDomainClient, URL_DIAGNOSTIC_COPY, type DiagnosticResult } from '@/lib/url-diagnostic-i18n'
import { useLanguage } from './language-provider'
import { selectMeeting } from './solution-simulator'
import { Reveal, SectionHeading } from './reveal'
import { WhatsAppIcon } from './whatsapp-icon'

const SAMPLE_DOMAINS = ['qualityarts.com.br', 'valoraconecta.com.br', 'bluestarconsulting.com.br']

export function UrlDiagnostic() {
  const { locale } = useLanguage()
  const copy = URL_DIAGNOSTIC_COPY[locale]

  const [urlInput, setUrlInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<DiagnosticResult | null>(null)

  function runAudit(targetUrl: string) {
    const diagnostic = diagnoseDomainClient(targetUrl)
    if (!diagnostic) {
      setError(copy.errorInvalid)
      setResult(null)
      return
    }
    setError(null)
    setResult(diagnostic)
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    runAudit(urlInput)
  }

  const scoreTone = !result
    ? ''
    : result.score >= 85
      ? 'text-emerald-600 border-emerald-500 bg-emerald-50'
      : result.score >= 60
        ? 'text-amber-700 border-amber-500 bg-amber-50'
        : 'text-red-700 border-red-500 bg-red-50'

  const statusHeadline = !result
    ? ''
    : result.score >= 85
      ? copy.statusHigh
      : result.score >= 60
        ? copy.statusMedium
        : copy.statusLow

  const failedItems = result
    ? result.checks.filter((c) => !c.passed).map((c) => (locale === 'pt' ? c.detailPt : c.detailEn))
    : []

  return (
    <section id="diagnostico" className="relative overflow-hidden bg-mesh-light py-20 md:py-28">
      <div className="pointer-events-none absolute -top-24 right-10 size-80 rounded-full bg-electric/15 blur-3xl" />
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={
            <>
              {copy.titlePrefix}
              <span className="text-gradient-brand">{copy.titleHighlight}</span>
            </>
          }
          description={copy.description}
        />

        <Reveal delay={100} className="mt-10">
          <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_30px_60px_-35px_rgb(0_74_143/0.45)] md:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Globe
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder={copy.inputPlaceholder}
                  aria-label={copy.inputAria}
                  className="h-14 w-full rounded-2xl border border-input bg-mist/60 pr-4 pl-12 text-base text-ink outline-none transition placeholder:text-muted-foreground/60 focus:border-electric focus:bg-white focus:ring-4 focus:ring-electric/15"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-2xl bg-brand-gradient px-7 font-bold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                <Search className="size-5" aria-hidden="true" />
                {copy.analyzeButton}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>{copy.examplesLabel}</span>
              {SAMPLE_DOMAINS.map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => {
                    setUrlInput(domain)
                    runAudit(domain)
                  }}
                  className="rounded-full bg-mist px-3 py-1 font-semibold text-royal transition hover:bg-electric/15"
                >
                  {domain}
                </button>
              ))}
            </div>

            {error ? (
              <p role="alert" className="mt-6 rounded-2xl bg-red-50 px-4 py-3.5 text-sm font-medium text-red-700">
                {error}
              </p>
            ) : null}

            {result ? (
              <div
                key={`${result.hostname}-${locale}`}
                className="mt-8 border-t border-border pt-8 animate-in fade-in slide-in-from-bottom-3 duration-500"
              >
                <div className="flex flex-col justify-between gap-6 rounded-2xl bg-mist/70 p-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        'grid size-20 shrink-0 place-items-center rounded-full border-4 font-heading text-2xl font-extrabold',
                        scoreTone,
                      )}
                    >
                      {result.score}
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-electric">
                        {copy.scoreLabel} • {result.hostname}
                      </span>
                      <h3 className="mt-1 text-xl font-extrabold text-ink">{statusHeadline}</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-royal shadow-2xs">
                          <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
                          {copy.protocolBadge(result.protocol)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {result.checks.map((check) => {
                    const label = locale === 'pt' ? check.detailPt : check.detailEn
                    return (
                      <li
                        key={check.id}
                        className={cn(
                          'flex items-start gap-3 rounded-2xl border p-4 text-sm',
                          check.passed
                            ? 'border-emerald-200/80 bg-emerald-50/40 text-ink'
                            : 'border-amber-200/90 bg-amber-50/50 text-ink',
                        )}
                      >
                        {check.passed ? (
                          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden="true" />
                        )}
                        <span className="font-medium leading-snug">{label}</span>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => selectMeeting('novo-site')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 font-bold text-ink shadow-[0_14px_30px_-14px_rgb(245_158_11/0.9)] transition hover:-translate-y-0.5"
                  >
                    <CalendarCheck className="size-5" aria-hidden="true" />
                    {copy.ctaBook}
                  </button>
                  <a
                    href={whatsappLink(copy.whatsappReport(result.hostname, result.score, failedItems))}
                    target="_blank"
                    suppressHydrationWarning
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
                  >
                    <WhatsAppIcon className="size-5 shrink-0" />
                    {copy.ctaWhatsapp}
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}