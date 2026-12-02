import type { Locale } from '@/components/site/language-provider'

export interface DiagnosticCheckItem {
  id: 'https' | 'domain' | 'tld' | 'subdomain' | 'length' | 'path'
  passed: boolean
  detailPt: string
  detailEn: string
  weight: number
}

export interface DiagnosticResult {
  url: string
  hostname: string
  protocol: string
  score: number
  checks: DiagnosticCheckItem[]
}

const MULTI_PART_TLDS = [
  '.com.br',
  '.org.br',
  '.gov.br',
  '.net.br',
  '.edu.br',
  '.co.uk',
  '.com.au',
]

export const URL_DIAGNOSTIC_COPY: Record<
  Locale,
  {
    eyebrow: string
    titlePrefix: string
    titleHighlight: string
    description: string
    inputPlaceholder: string
    inputAria: string
    analyzeButton: string
    examplesLabel: string
    errorInvalid: string
    scoreLabel: string
    statusHigh: string
    statusMedium: string
    statusLow: string
    protocolBadge: (proto: string) => string
    ctaBook: string
    ctaWhatsapp: string
    whatsappReport: (hostname: string, score: number, issues: string[]) => string
  }
> = {
  pt: {
    eyebrow: 'Ferramenta Gratuita ao Vivo',
    titlePrefix: 'Diagnóstico Instantâneo do ',
    titleHighlight: 'Seu Site',
    description:
      'Digite o endereço do site da sua empresa e veja na hora uma análise rápida de estrutura, domínio, HTTPS e pontos de atenção para evoluir na web.',
    inputPlaceholder: 'Ex.: suaempresa.com.br',
    inputAria: 'Endereço do site para diagnóstico',
    analyzeButton: 'Analisar Agora',
    examplesLabel: 'Testar exemplo:',
    errorInvalid: 'Digite um domínio válido (ex.: suaempresa.com.br).',
    scoreLabel: 'Índice Estrutural',
    statusHigh: 'Boa base de endereço e estrutura',
    statusMedium: 'Base funcional, com espaço para otimização',
    statusLow: 'Atenção: pontos que merecem revisão técnica',
    protocolBadge: (proto) => `Protocolo: ${proto.replace(':', '').toUpperCase()}`,
    ctaBook: 'Agendar Reunião sobre este Diagnóstico',
    ctaWhatsapp: 'Enviar Resultado no WhatsApp',
    whatsappReport: (hostname, score, issues) =>
      `Olá, Quality Arts! Fiz o Diagnóstico Instantâneo do site *${hostname}* (Pontuação: ${score}/100).${
        issues.length > 0 ? `\n\nPontos observados:\n- ${issues.join('\n- ')}` : ''
      }\n\nGostaria de conversar sobre melhorias!`,
  },
  en: {
    eyebrow: 'Free Live Tool',
    titlePrefix: 'Instant Technical ',
    titleHighlight: 'Website Audit',
    description:
      'Enter your company domain to get an immediate structural check covering domain format, HTTPS readiness, and key areas to improve your web presence.',
    inputPlaceholder: 'e.g. yourcompany.com',
    inputAria: 'Website URL to diagnose',
    analyzeButton: 'Run Audit',
    examplesLabel: 'Try an example:',
    errorInvalid: 'Please enter a valid domain (e.g. yourcompany.com).',
    scoreLabel: 'Structural Score',
    statusHigh: 'Solid domain and URL structure',
    statusMedium: 'Functional setup with room for optimization',
    statusLow: 'Attention: areas worth technical review',
    protocolBadge: (proto) => `Protocol: ${proto.replace(':', '').toUpperCase()}`,
    ctaBook: 'Book a Call About This Audit',
    ctaWhatsapp: 'Send Report on WhatsApp',
    whatsappReport: (hostname, score, issues) =>
      `Hi, Quality Arts! I just ran the Instant Website Audit for *${hostname}* (Score: ${score}/100).${
        issues.length > 0 ? `\n\nItems flagged:\n- ${issues.join('\n- ')}` : ''
      }\n\nI would like to discuss how to improve it!`,
  },
}

export function diagnoseDomainClient(rawInput: string): DiagnosticResult | null {
  const trimmed = rawInput.trim()
  if (!trimmed) return null

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  let parsed: URL
  try {
    parsed = new URL(withProtocol)
  } catch {
    return null
  }

  const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '')
  if (!hostname || !hostname.includes('.') || hostname.startsWith('.') || hostname.endsWith('.')) {
    return null
  }

  const parts = hostname.split('.')
  const matchedMultiTld = MULTI_PART_TLDS.find((suffix) => hostname.endsWith(suffix))
  const rootPartsCount = matchedMultiTld ? matchedMultiTld.split('.').length : 2
  const tldLabel = matchedMultiTld
    ? matchedMultiTld.replace(/^\./, '')
    : (parts[parts.length - 1] ?? '')
  const hasValidTld =
    tldLabel.length >= 2 &&
    tldLabel
      .split('.')
      .every((seg) => seg.length >= 2 && /^[a-z]+$/.test(seg))
  const isHttps = parsed.protocol === 'https:'
  const hasSubdomain = parts.length > rootPartsCount
  const isConciseDomain = hostname.length <= 24
  const hasCleanPath = parsed.pathname === '/' || parsed.pathname.length <= 30

  const checks: DiagnosticCheckItem[] = [
    {
      id: 'https',
      passed: isHttps,
      weight: 30,
      detailPt: isHttps
        ? 'Endereço configurado para HTTPS seguro'
        : 'Endereço sem HTTPS (recomendado usar HTTPS)',
      detailEn: isHttps
        ? 'Address configured for secure HTTPS'
        : 'Address without HTTPS (HTTPS recommended)',
    },
    {
      id: 'domain',
      passed: hasValidTld && parts.every((p) => p.length > 0),
      weight: 25,
      detailPt: 'Domínio formatado corretamente para resolução DNS',
      detailEn: 'Domain properly formatted for DNS resolution',
    },
    {
      id: 'tld',
      passed: hasValidTld,
      weight: 15,
      detailPt: `Extensão de domínio (.${tldLabel}) reconhecida`,
      detailEn: `Domain extension (.${tldLabel}) recognized`,
    },
    {
      id: 'length',
      passed: isConciseDomain,
      weight: 10,
      detailPt: isConciseDomain
        ? 'Nome de domínio direto e fácil de memorizar'
        : 'Domínio extenso — pode dificultar digitação',
      detailEn: isConciseDomain
        ? 'Concise, easy-to-remember domain name'
        : 'Long domain — may be harder to type',
    },
    {
      id: 'subdomain',
      passed: !hasSubdomain,
      weight: 10,
      detailPt: !hasSubdomain
        ? 'Domínio raiz limpo para marca principal'
        : 'Subdomínio detectado (verifique o destino principal)',
      detailEn: !hasSubdomain
        ? 'Clean root domain for primary brand'
        : 'Subdomain detected (verify primary destination)',
    },
    {
      id: 'path',
      passed: hasCleanPath,
      weight: 10,
      detailPt: hasCleanPath
        ? 'Caminho inicial enxuto e amigável'
        : 'Caminho inicial longo na URL informada',
      detailEn: hasCleanPath
        ? 'Clean, concise entry path'
        : 'Long entry path in provided URL',
    },
  ]

  const score = checks.reduce((sum, item) => sum + (item.passed ? item.weight : 0), 0)

  return {
    url: parsed.toString(),
    hostname,
    protocol: parsed.protocol,
    score,
    checks,
  }
}