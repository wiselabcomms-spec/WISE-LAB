import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Handshake, Landmark } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface PartnerItem {
  name: string
  role: string
  logo: string
  description: string
  logoClass: string
  url: string
  domainLabel: string
}

const PARTNERS: PartnerItem[] = [
  {
    name: 'JazzWorld',
    role: 'Consortium Lead',
    logo: '/partners/jazz.webp',
    description:
      'Pakistan’s leading digital connectivity company, bringing technological expertise, nationwide reach, and enterprise innovation to the WISE Lab consortium.',
    logoClass: 'h-[128px] md:h-[140px] w-auto object-contain',
    url: 'https://jazzworld.com.pk/#home',
    domainLabel: 'jazzworld.com.pk',
  },
  {
    name: 'Mobilink Bank',
    role: 'Co-Lead Partner',
    logo: '/partners/mobilink-mmbl.webp',
    description:
      'Pakistan’s leading digital microfinance bank, advancing financial inclusion, digital banking, and growth opportunities for women entrepreneurs and MSMEs.',
    logoClass: 'h-[96px] md:h-[118px] w-auto object-contain',
    url: 'https://mobilinkbank.com',
    domainLabel: 'mobilinkbank.com',
  },
  {
    name: 'Change Mechanics',
    role: 'Managing Partner',
    logo: '/partners/change-mechanics.webp',
    description:
      'An innovation and ecosystem-development organization bringing programme design, entrepreneurship support, and implementation expertise to WISE Lab.',
    // wide horizontal lockup with heavy internal padding — needs the full
    // box height to read at the same optical size as the stacked marks
    logoClass: 'h-[76px] md:h-[92px] w-auto object-contain',
    url: 'https://changemechanics.pk/',
    domainLabel: 'changemechanics.pk',
  },
]

const FUNDERS: PartnerItem[] = [
  {
    name: 'Ministry of IT & Telecommunication (MoITT)',
    role: 'Initiated by',
    logo: '/partners/moitt.webp',
    description:
      'The Government of Pakistan’s lead ministry for shaping national technology policy, accelerating digital transformation, and enabling inclusive economic development.',
    // lead funder — reads larger than Ignite, whose chunky wordmark would
    // otherwise dominate the pair at equal box sizes
    logoClass: 'max-h-full max-w-[800px] scale-[1.1] md:scale-[1.18]',
    url: 'https://moitt.gov.pk/',
    domainLabel: 'moitt.gov.pk',
  },
  {
    name: 'Ignite – National Technology Fund',
    role: 'Funded by',
    logo: '/partners/ignite.webp',
    description:
      'The government-backed funding and innovation agency supporting technology startups, entrepreneurship, research, and incubation ecosystems across Pakistan.',
    logoClass: 'max-h-[82%] max-w-[280px]',
    url: 'https://ignite.org.pk/',
    domainLabel: 'ignite.org.pk',
  },
]

const ALLIANCE_PILLARS = [
  {
    title: 'Public Mandate',
    subtitle: 'National policy & innovation funding',
    Icon: Landmark,
    iconWrap: 'bg-teal/10 text-[#1F5E56]',
  },
  {
    title: 'Connectivity & Finance',
    subtitle: 'Enterprise tech & inclusive banking',
    Icon: Handshake,
    iconWrap: 'bg-coral/15 text-[#B54B36]',
  },
  {
    title: 'Ecosystem Delivery',
    subtitle: 'Venture design & founder incubation',
    Icon: Compass,
    iconWrap: 'bg-plum/10 text-plum',
  },
] as const

interface PartnerCardProps {
  partner: PartnerItem
  variant: 'funder' | 'partner'
}

/** Shared card layout for both funding institutions and consortium partners. */
function PartnerCard({ partner, variant }: PartnerCardProps) {
  const badgeClass =
    variant === 'funder'
      ? 'bg-teal/10 text-[#1F5E56] ring-1 ring-teal/15'
      : 'bg-coral/15 text-[#B54B36] ring-1 ring-coral/20'

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col rounded-3xl border border-plum/[0.08] bg-[#FAF9F7] p-5 shadow-card transition-all duration-300 hover:border-plum/20 hover:bg-white hover:shadow-card-hover md:p-7"
    >
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${partner.name} website`}
        className="flex h-40 w-full items-center justify-center rounded-2xl border border-black/[0.05] bg-white p-5 transition-colors duration-300 group-hover:border-plum/10 md:h-44"
      >
        <img
          src={partner.logo}
          alt={`${partner.name} logo`}
          className={cn(
            'object-contain transition-transform duration-300 group-hover:scale-[1.03]',
            partner.logoClass
          )}
          loading="lazy"
        />
      </a>

      <div className="flex flex-1 flex-col items-center pt-6 text-center">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]',
            badgeClass
          )}
        >
          {partner.role}
        </span>

        <h3 className="mt-3.5 font-display text-xl font-bold leading-snug text-plum">
          {partner.name}
        </h3>

        <p className="mt-3 text-[15px] leading-relaxed text-plum/75 text-center text-balance">
          {partner.description}
        </p>

        <div className="mt-auto w-full pt-6">
          <div className="flex items-center justify-center border-t border-plum/[0.08] pt-4">
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-plum/65 transition-colors hover:text-plum"
            >
              <span>{partner.domainLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

interface SectionHeadingProps {
  title: string
  subtitle: string
}

function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-plum md:text-[28px]">
          {title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-plum/65 md:text-[15px]">
          {subtitle}
        </p>
      </div>
      <div className="hidden h-px flex-1 bg-plum/10 md:mb-2 md:ml-8 md:block" />
    </div>
  )
}

export function PowerCircle() {
  return (
    <section id="our-partners" className="relative overflow-hidden bg-white pb-24 md:pb-32">
      {/* Warm editorial header band */}
      <div className="relative bg-gradient-to-b from-[#FAF6F2] via-[#FDFBF9] to-white pt-6 pb-12 md:pt-10 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-coral/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -left-20 h-64 w-64 rounded-full bg-teal/10 blur-3xl"
        />

        <div className="container-wise relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <span className="eyebrow inline-flex items-center gap-1.5" style={{ color: '#2C7A70' }}>
                <Handshake className="h-3.5 w-3.5" />
                Our Partners
              </span>
              <h1 className="mt-2 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.03] text-plum">
                The ecosystem behind her enterprise
              </h1>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-pretty text-base leading-relaxed text-plum/75 md:text-[17px]">
                A premier alliance committed to women-led innovation, access, enterprise, and inclusive growth, because when the right rooms open, women-led businesses don&apos;t just enter them. They transform them.
              </p>
            </Reveal>
          </div>

          <RevealGroup
            className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
            stagger={0.06}
          >
            {ALLIANCE_PILLARS.map(({ title, subtitle, Icon, iconWrap }) => (
              <RevealItem key={title}>
                <div className="flex items-center gap-3.5 rounded-2xl border border-plum/[0.08] bg-white/85 px-5 py-4 shadow-sm backdrop-blur-sm">
                  <span
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                      iconWrap
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-plum">{title}</div>
                    <div className="text-xs leading-snug text-plum/65">{subtitle}</div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>

      <div className="container-wise relative">
        {/* Government / Funding Organizations */}
        <Reveal delay={0.1}>
          <div className="mt-4">
            <SectionHeading
              title="Government & Funding Organizations"
              subtitle="Public-sector leadership and national innovation funding powering the WISE Lab mandate."
            />
          </div>
        </Reveal>

        <RevealGroup
          className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6"
          stagger={0.06}
        >
          {FUNDERS.map((p) => (
            <RevealItem key={p.name} className="h-full">
              <PartnerCard partner={p} variant="funder" />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Consortium Partners */}
        <Reveal delay={0.1}>
          <div className="mt-16 md:mt-20">
            <SectionHeading
              title="Consortium Partners"
              subtitle="Industry and ecosystem leaders delivering connectivity, digital finance, and programme execution."
            />
          </div>
        </Reveal>

        <RevealGroup
          className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
          stagger={0.06}
        >
          {PARTNERS.map((p) => (
            <RevealItem key={p.name} className="h-full">
              <PartnerCard partner={p} variant="partner" />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Closing quote */}
        <Reveal delay={0.1}>
          <div className="relative mt-16 overflow-hidden rounded-3xl bg-plum px-8 py-10 text-center text-white shadow-card md:mt-20 md:px-12 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-coral/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-teal/20 blur-3xl"
            />

            <p className="relative mx-auto max-w-2xl font-display text-[clamp(1.4rem,2.7vw,2.15rem)] font-medium italic leading-snug text-beige">
              &ldquo;She always had the wings; now she has the space to fly.&rdquo;
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
