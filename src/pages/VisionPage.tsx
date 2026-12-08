import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Globe,
  Lightbulb,
  Network,
  Rocket,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Nav } from '@/components/Nav'
import { Footer } from '@/sections/Footer'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { useDocumentMeta } from '@/lib/useDocumentMeta'
import { breadcrumbSchema } from '@/lib/structuredData'

const MotionLink = motion(Link)

const HORIZON_STATS = [
  { value: '5 Years', unit: 'Programme Mandate', label: 'Nationally connected founder pipeline' },
  { value: '100+', unit: 'Startup Graduates', label: 'Women-led tech ventures over 5 years' },
  { value: '1,000+', unit: 'Entrepreneurs', label: 'MSMEs trained across Pakistan' },
  { value: 'All', unit: 'Regions', label: 'Urban, rural & underserved communities' },
] as const

const PATHWAY_SHIFTS = [
  {
    num: '01',
    from: 'Ideas',
    to: 'Enterprise',
    title: 'From Ideas to Enterprise',
    description:
      'Transforming early concepts and home-based ambition into structured business models, digital adoption, and sustainable, revenue-generating ventures.',
    accent: '#2C7A70',
  },
  {
    num: '02',
    from: 'Local Markets',
    to: 'National Visibility',
    title: 'From Local Markets to National Visibility',
    description:
      'Moving women-led businesses beyond neighbourhood boundaries into corporate value chains, e-commerce platforms, and national showcases.',
    accent: '#E38470',
  },
  {
    num: '03',
    from: 'Early Traction',
    to: 'Investment',
    title: 'From Early Traction to Investment',
    description:
      'Closing the capital and readiness gap through investor preparation, demo days, financial linkages, and strategic ecosystem partnerships.',
    accent: '#4A2E3D',
  },
] as const

const FIVE_ENABLERS = [
  {
    icon: Lightbulb,
    title: 'Skills & Digital Enablement',
    description:
      'Practical business development, product validation, financial literacy, and digital tools tailored to move founders from early ideation to execution.',
    color: '#2C7A70',
    bg: '#E8F5F4',
    span: 'md:col-span-3',
  },
  {
    icon: Network,
    title: 'Networks & Ecosystem Access',
    description:
      'Direct access to experienced founders, sector mentors, universities, corporations, financial institutions, and government partners across Pakistan.',
    color: '#E38470',
    bg: '#FDF0EC',
    span: 'md:col-span-3',
  },
  {
    icon: TrendingUp,
    title: 'Capital Readiness',
    description:
      'Investor-ready pitch decks, financial modelling, banking access, and curated demo days connecting founders with angels, VCs, and grant pathways.',
    color: '#2C7A70',
    bg: '#E8F5F4',
    span: 'md:col-span-2',
  },
  {
    icon: Sparkles,
    title: 'Confidence & Leadership',
    description:
      'An exclusive room built around women founders where early ideas are taken seriously, leadership is nurtured, and ambition has space to grow.',
    color: '#4A2E3D',
    bg: '#F3EDF0',
    span: 'md:col-span-2',
  },
  {
    icon: Globe,
    title: 'Market Access',
    description:
      'B2B introductions, corporate procurement links, digital commerce enablement, and national platforms that turn local traction into lasting growth.',
    color: '#E38470',
    bg: '#FDF0EC',
    span: 'md:col-span-2',
  },
] as const

const FLIGHTPATHS = [
  {
    eyebrow: 'Track One · Tech & Innovation',
    title: 'Incubation',
    description:
      'A structured six-month cohort for women-led, technology-enabled startups ready to validate, launch, and scale toward investment readiness.',
    cta: 'Explore Incubation',
    href: '/incubation',
    color: '#2E7D7B',
    iconBg: 'rgba(46, 125, 123, 0.12)',
    Icon: Rocket,
  },
  {
    eyebrow: 'Track Two · Nationwide MSMEs',
    title: 'Micro-Entrepreneurship',
    description:
      'Practical bootcamps empowering women running micro, small, and home-based businesses across urban, rural, and remote regions of Pakistan.',
    cta: 'Explore Micro-Entrepreneurship',
    href: '/micro-entrepreneurship',
    color: '#E8823C',
    iconBg: 'rgba(232, 130, 60, 0.14)',
    Icon: Store,
  },
] as const

export function VisionPage() {
  useDocumentMeta({
    title: 'Our Vision',
    description:
      "WISE Lab's vision: Pakistan's leading platform exclusively for women-led innovation and enterprise.",
    path: '/vision',
    structuredData: breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Vision', path: '/vision' },
    ]),
  })

  return (
    <>
      <div className="sticky top-0 z-50">
        <Nav />
      </div>

      <main className="relative min-h-screen overflow-x-clip bg-white">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF5F3] via-[#F5FAF9] to-white pb-16 pt-4 md:pb-24 md:pt-6">
          <div className="grain" />
          {/* subtle atmospheric radial glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full bg-[#2C7A70]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-8 h-[360px] w-[360px] rounded-full bg-[#E38470]/12 blur-3xl"
          />

          <div className="container-wise relative">
            <Reveal>
              <Link
                to="/"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-plum/65 transition-colors hover:text-plum"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                Back to WISE Lab
              </Link>
            </Reveal>

            <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
              {/* Hero copy */}
              <div className="lg:col-span-7">
                <Reveal delay={0.06}>
                  <span className="eyebrow inline-flex items-center gap-1.5" style={{ color: '#2C7A70' }}>
                    <Eye className="h-3.5 w-3.5" />
                    Our Vision
                  </span>
                </Reveal>

                <Reveal delay={0.12}>
                  <h1 className="mt-3 font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-bold leading-[1.03] text-black">
                    A Future Where She
                    <br />
                    Enters the Room{' '}
                    <span className="text-[#2C7A70]">&amp; Builds It</span>
                  </h1>
                </Reveal>

                <Reveal delay={0.18}>
                  <p className="mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-plum/80 md:text-[18px]">
                    To build Pakistan&apos;s leading platform for women-led innovation and
                    enterprise where ambitious ideas gain the skills, networks, capital,
                    confidence, and market access needed to become sustainable businesses.
                  </p>
                </Reveal>

                <Reveal delay={0.24}>
                  <div className="mt-8">
                    <Link
                      to="/mission"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2C7A70] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2C7A70]/25 transition-all hover:-translate-y-0.5 hover:bg-[#226159]"
                    >
                      Explore Our Mission
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              {/* Hero Manifesto Card */}
              <div className="lg:col-span-5">
                <Reveal delay={0.16}>
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b2320] via-[#103633] to-[#154a47] p-8 text-white shadow-card-hover md:p-10">
                    <div className="grain" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-white/10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#2e7d7b]/30 blur-2xl"
                    />

                    <div className="relative">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8CD3CE]">
                        The Core Conviction
                      </p>

                      <blockquote className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-medium italic leading-[1.2] text-white">
                        &ldquo;Her idea was never small.
                        <br />
                        The room was.&rdquo;
                      </blockquote>

                      <p className="mt-4 text-sm leading-relaxed text-white/75">
                        She always had the wings. WISE Lab builds the room, the resources, and the
                        national stage so she has the space to fly.
                      </p>

                      <div className="mt-8 border-t border-white/15 pt-5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#9EE0DB] sm:gap-2 sm:text-xs">
                          <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 sm:px-3">
                            Ideas
                          </span>
                          <ArrowRight className="h-3 w-3 shrink-0 text-white/50 sm:h-3.5 sm:w-3.5" />
                          <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 sm:px-3">
                            Right Room
                          </span>
                          <ArrowRight className="h-3 w-3 shrink-0 text-white/50 sm:h-3.5 sm:w-3.5" />
                          <span className="whitespace-nowrap rounded-full bg-[#E38470]/25 px-2.5 py-1 text-[#FFD4C9] sm:px-3">
                            Enterprise
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5-YEAR HORIZON STRIP ─────────────────────────────────────── */}
        <section className="border-y border-plum/8 bg-white py-12">
          <div className="container-wise">
            <RevealGroup className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {HORIZON_STATS.map((stat) => (
                <RevealItem key={stat.unit}>
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-plum/8 bg-[#FAF6F2] px-4 py-6 text-center transition-shadow duration-300 hover:shadow-card">
                    <span className="font-display text-[1.9rem] font-bold leading-none text-[#2C7A70] md:text-[2.15rem]">
                      {stat.value}
                    </span>
                    <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-plum/60">
                      {stat.unit}
                    </span>
                    <span className="mt-1.5 text-[13px] leading-snug text-plum/75">
                      {stat.label}
                    </span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* ── BEYOND TRAINING / THREE SHIFTS ───────────────────────────── */}
        <section className="bg-white py-16 md:py-24">
          <div className="container-wise">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Sticky narrative column */}
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <Reveal>
                  <p className="eyebrow" style={{ color: '#2C7A70' }}>
                    Beyond Training
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-black md:text-4xl">
                    Building the Right Rooms. Opening the Right Doors.
                  </h2>
                </Reveal>

                <Reveal delay={0.08}>
                  <p className="mt-5 text-pretty text-[16px] leading-relaxed text-plum/80">
                    Over its five-year programme period, WISE Lab aims to create a nationally
                    connected pipeline of women founders, technology startups, and
                    micro-entrepreneurs who are equipped to participate meaningfully in
                    Pakistan&apos;s digital and economic future.
                  </p>
                </Reveal>

                <Reveal delay={0.14}>
                  <div className="mt-7 rounded-2xl border-l-4 border-[#E38470] bg-[#FAF6F2] p-6">
                    <p className="font-display text-lg font-medium italic leading-snug text-black">
                      &ldquo;A future where she doesn&apos;t wait for opportunity &mdash; she
                      enters the room &amp; builds it.&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-plum/55">
                      WISE Lab Philosophy
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Three pathway shifts */}
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="mb-6 text-[16px] leading-relaxed text-plum/75">
                    Our vision goes beyond training women to start businesses. It is about
                    creating enduring structural pathways across three critical transitions:
                  </p>
                </Reveal>

                <RevealGroup className="space-y-5">
                  {PATHWAY_SHIFTS.map((item) => (
                    <RevealItem key={item.num}>
                      <div className="group relative overflow-hidden rounded-3xl border border-plum/8 bg-[#FAFAFA] p-7 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-card-hover md:p-8">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-1 transition-all duration-300 group-hover:w-1.5"
                          style={{ background: item.accent }}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span
                            className="font-display text-sm font-bold tracking-wider"
                            style={{ color: item.accent }}
                          >
                            PATHWAY {item.num}
                          </span>
                          <div className="inline-flex items-center gap-2 rounded-full border border-plum/10 bg-white px-3.5 py-1 text-xs font-semibold text-plum/75">
                            <span>{item.from}</span>
                            <ArrowRight className="h-3 w-3 text-plum/45" />
                            <span style={{ color: item.accent }}>{item.to}</span>
                          </div>
                        </div>
                        <h3 className="mt-3.5 font-display text-xl font-bold text-black md:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-plum/75">
                          {item.description}
                        </p>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </div>
          </div>
        </section>

        {/* ── FIVE ENABLERS BENTO GRID ─────────────────────────────────── */}
        <section className="bg-[#FAF6F2] py-16 md:py-24">
          <div className="container-wise">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow" style={{ color: '#2C7A70' }}>
                  What Ambitious Ideas Gain
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-black md:text-4xl">
                  Five Pillars of Sustainable Enterprise
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-plum/75">
                  Every component of WISE Lab is built around the five core enablers women
                  founders need to grow lasting, competitive businesses.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-5 md:grid-cols-6">
              {FIVE_ENABLERS.map((enabler) => {
                const Icon = enabler.icon
                return (
                  <RevealItem key={enabler.title} className={enabler.span}>
                    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-plum/8 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover md:p-8">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                        style={{ background: enabler.color }}
                      />
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                        style={{ background: enabler.bg }}
                      >
                        <Icon className="h-6 w-6" style={{ color: enabler.color }} strokeWidth={1.7} />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-black">
                        {enabler.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-plum/70">
                        {enabler.description}
                      </p>
                    </div>
                  </RevealItem>
                )
              })}
            </RevealGroup>
          </div>
        </section>

        {/* ── TWO FLIGHTPATHS, ONE VISION ──────────────────────────────── */}
        <section className="bg-white py-16 md:py-24">
          <div className="container-wise">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="eyebrow" style={{ color: '#2C7A70' }}>
                    Vision in Practice
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-black md:text-4xl">
                    One Vision. Two Connected Flightpaths.
                  </h2>
                </div>
                <p className="max-w-md text-[15px] leading-relaxed text-plum/70">
                  From high-growth technology ventures to grassroots micro-enterprises, our two
                  tracks turn national vision into measurable outcomes.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2">
              {FLIGHTPATHS.map((track) => (
                <RevealItem key={track.title}>
                  <MotionLink
                    to={track.href}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-[#FAFAFA] p-8 shadow-card transition-shadow duration-300 hover:bg-white hover:shadow-card-hover md:p-9"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: track.color }}
                    />
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{ background: track.iconBg, color: track.color }}
                      >
                        <track.Icon className="h-6 w-6" strokeWidth={1.6} />
                      </span>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: track.color }}
                      >
                        {track.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold text-black">
                      {track.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-plum/70">
                      {track.description}
                    </p>

                    <div
                      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-0.5"
                      style={{ color: track.color }}
                    >
                      <span>{track.cta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </MotionLink>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* ── BOTTOM EDITORIAL CTA ─────────────────────────────────────── */}
        <section className="bg-white pb-20 md:pb-28">
          <div className="container-wise">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b2320] via-[#103633] to-[#154a47] px-7 py-12 text-white shadow-card-hover md:px-14 md:py-16">
                <div className="grain" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#E38470]/15 blur-3xl"
                />

                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                  <div className="max-w-lg">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8CD3CE]">
                      Continue the Journey
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
                      Her idea. Her enterprise.
                    </h2>
                    <p className="mt-4 text-[16px] leading-relaxed text-white/80">
                      Explore how our five-year mission translates this vision into cohorts,
                      mentorship, and ecosystem partnerships across Pakistan.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                    <Link
                      to="/mission"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0b2320] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#EAF5F3]"
                    >
                      Read Our Mission
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/our-partners"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                    >
                      Our Partners
                    </Link>
                    <Link
                      to="/become-a-mentor"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
                    >
                      Become a Mentor
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
