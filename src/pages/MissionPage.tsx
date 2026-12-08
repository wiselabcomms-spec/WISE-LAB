import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Lightbulb,
  Rocket,
  Store,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Nav } from '@/components/Nav'
import { Footer } from '@/sections/Footer'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { useDocumentMeta } from '@/lib/useDocumentMeta'
import { breadcrumbSchema } from '@/lib/structuredData'

const MotionLink = motion(Link)

const MANDATE_STATS = [
  { value: '20+', unit: 'Startups / Year', label: 'Graduating through 6-month cohorts' },
  { value: '~100', unit: 'Startup Pipeline', label: 'Women-led graduates over 5 years' },
  { value: '200+', unit: 'Trained / Year', label: 'Entrepreneurs & MSMEs annually' },
  { value: '1,000+', unit: 'Nationwide Goal', label: 'Women empowered across Pakistan' },
] as const

const GOALS = [
  {
    num: '01',
    tag: 'Cohort Incubation',
    text: 'Incubate women-led technology startups through structured six-month cohorts.',
    accent: '#C0523B',
  },
  {
    num: '02',
    tag: 'Annual Graduation',
    text: 'Support at least 20 startups to successfully graduate each year, subject to the approved cohort and programme structure.',
    accent: '#2C7A70',
  },
  {
    num: '03',
    tag: 'Five-Year Pipeline',
    text: 'Build a five-year pipeline of approximately 100 women-led startup graduates.',
    accent: '#4A2E3D',
  },
  {
    num: '04',
    tag: 'Nationwide MSME Training',
    text: 'Train 1,000 women entrepreneurs and micro-enterprises nationwide, with a target of approximately 200 participants annually.',
    accent: '#C0523B',
  },
  {
    num: '05',
    tag: 'Ecosystem Linkages',
    text: 'Connect participants with experienced mentors, investors, corporations, financial institutions, government bodies, universities, and ecosystem partners.',
    accent: '#2C7A70',
  },
  {
    num: '06',
    tag: 'Finance & Growth Pathways',
    text: 'Create direct pathways to finance, markets, digital adoption, partnerships, and business growth.',
    accent: '#4A2E3D',
  },
  {
    num: '07',
    tag: 'Visibility & Investment Readiness',
    text: 'Increase the visibility and investment readiness of women-led enterprises through investor summits, demo days, showcases, and strategic networking platforms.',
    accent: '#C0523B',
  },
] as const

const DELIVERY_PILLARS = [
  {
    icon: Lightbulb,
    title: 'Business & Technology Enablement',
    description:
      'Structured business development, product validation, financial literacy, and digital tools that equip ventures to operate and scale competitively.',
    color: '#C0523B',
    bg: '#FDF0EC',
  },
  {
    icon: Users,
    title: 'Mentorship & Ecosystem Access',
    description:
      'Hands-on guidance from experienced founders, sector experts, universities, corporations, financial institutions, and government partners.',
    color: '#4A2E3D',
    bg: '#F3EDF0',
  },
  {
    icon: TrendingUp,
    title: 'Investment Readiness & Finance',
    description:
      'Preparing women founders for growth capital through pitch readiness, financial modelling, demo days, investor summits, and banking linkages.',
    color: '#2C7A70',
    bg: '#E8F5F4',
  },
  {
    icon: Globe,
    title: 'Access-to-Market Opportunities',
    description:
      'Opening doors to corporate supply chains, digital commerce, exhibitions, showcases, and strategic partnerships that drive stronger revenues.',
    color: '#C0523B',
    bg: '#FDF0EC',
  },
] as const

const FLIGHTPATHS = [
  {
    eyebrow: 'Track One · Tech & Innovation',
    title: 'Incubation',
    description:
      'Six-month structured incubation for women-led, technology-enabled startups building toward traction, scale, and investment readiness.',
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
      'Practical capacity-building bootcamps reaching 1,000 women running micro, small, and home-based businesses across urban and rural Pakistan.',
    cta: 'Explore Micro-Entrepreneurship',
    href: '/micro-entrepreneurship',
    color: '#E8823C',
    iconBg: 'rgba(232, 130, 60, 0.14)',
    Icon: Store,
  },
] as const

export function MissionPage() {
  useDocumentMeta({
    title: 'Our Mission',
    description:
      "WISE Lab's mission: empowering women entrepreneurs, startups, and MSMEs with incubation, training, mentorship, and market access.",
    path: '/mission',
    structuredData: breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Mission', path: '/mission' },
    ]),
  })

  return (
    <>
      <div className="sticky top-0 z-50">
        <Nav />
      </div>

      <main className="relative min-h-screen overflow-x-clip bg-white">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF2EE] via-[#FDF8F6] to-white pb-16 pt-4 md:pb-24 md:pt-6">
          <div className="grain" />
          {/* subtle atmospheric radial glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full bg-[#E38470]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-8 h-[360px] w-[360px] rounded-full bg-[#4A2E3D]/8 blur-3xl"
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
                  <span
                    className="eyebrow inline-flex items-center gap-1.5"
                    style={{ color: '#C0523B' }}
                  >
                    <Target className="h-3.5 w-3.5" />
                    Our Mission
                  </span>
                </Reveal>

                <Reveal delay={0.12}>
                  <h1 className="mt-3 font-display text-[clamp(2.4rem,5.2vw,4.25rem)] font-bold leading-[1.03] text-black">
                    Empowering Women
                    <br />
                    to <span className="text-[#C0523B]">Build &amp; Scale</span>
                  </h1>
                </Reveal>

                <Reveal delay={0.18}>
                  <p className="mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-plum/80 md:text-[18px]">
                    WISE Lab&apos;s mission is to identify, incubate, train, and empower women
                    entrepreneurs through structured business development, technology enablement,
                    mentorship, investment readiness, and access-to-market opportunities.
                  </p>
                </Reveal>

                <Reveal delay={0.24}>
                  <div className="mt-8">
                    <Link
                      to="/vision"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C0523B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#C0523B]/25 transition-all hover:-translate-y-0.5 hover:bg-[#a94430]"
                    >
                      Explore Our Vision
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              {/* Hero Manifesto Card */}
              <div className="lg:col-span-5">
                <Reveal delay={0.16}>
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2B1722] via-[#3A212E] to-[#4A2E3D] p-8 text-white shadow-card-hover md:p-10">
                    <div className="grain" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-white/10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#E38470]/25 blur-2xl"
                    />

                    <div className="relative">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7B2A3]">
                        The WISE Way
                      </p>

                      <blockquote className="mt-5 font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-medium italic leading-[1.22] text-white">
                        &ldquo;Nurture the idea.
                        <br />
                        Expand the room.
                        <br />
                        Launch the enterprise.&rdquo;
                      </blockquote>

                      <p className="mt-4 text-sm leading-relaxed text-white/75">
                        Helping women move beyond participation toward measurable growth, stronger
                        revenues, sustainable employment, and lasting economic impact.
                      </p>

                      <div className="mt-8 border-t border-white/15 pt-5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#F7C5BA] sm:gap-2 sm:text-xs">
                          <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 sm:px-3">
                            Nurture
                          </span>
                          <ArrowRight className="h-3 w-3 shrink-0 text-white/50 sm:h-3.5 sm:w-3.5" />
                          <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1 sm:px-3">
                            Expand
                          </span>
                          <ArrowRight className="h-3 w-3 shrink-0 text-white/50 sm:h-3.5 sm:w-3.5" />
                          <span className="whitespace-nowrap rounded-full bg-[#2C7A70]/45 px-2.5 py-1 text-[#B6ECE6] sm:px-3">
                            Launch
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

        {/* ── MANDATE METRICS STRIP ────────────────────────────────────── */}
        <section className="border-y border-plum/8 bg-white py-12">
          <div className="container-wise">
            <RevealGroup className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {MANDATE_STATS.map((stat) => (
                <RevealItem key={stat.unit}>
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-plum/8 bg-[#FAF6F2] px-4 py-6 text-center transition-shadow duration-300 hover:shadow-card">
                    <span className="font-display text-[1.9rem] font-bold leading-none text-[#C0523B] md:text-[2.15rem]">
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

        {/* ── FIVE-YEAR MANDATE GOALS ──────────────────────────────────── */}
        <section className="bg-white py-16 md:py-24">
          <div className="container-wise">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Sticky narrative column */}
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <Reveal>
                  <p className="eyebrow" style={{ color: '#C0523B' }}>
                    Five-Year Mandate
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-black md:text-4xl">
                    Across Its Five-Year Mandate, WISE Lab Will:
                  </h2>
                </Reveal>

                <Reveal delay={0.08}>
                  <p className="mt-5 text-pretty text-[16px] leading-relaxed text-plum/80">
                    WISE Lab is designed to help women move beyond participation towards measurable
                    enterprise growth, stronger revenues, sustainable employment, and long-term
                    economic impact.
                  </p>
                </Reveal>

                <Reveal delay={0.14}>
                  <div className="mt-7 rounded-2xl border-l-4 border-[#C0523B] bg-[#FAF6F2] p-6">
                    <p className="font-display text-lg font-medium italic leading-snug text-black">
                      &ldquo;Every target combines structured capability building with direct
                      pathways to finance, mentorship, and real market demand.&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-plum/55">
                      Measurable Enterprise Growth
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* 7 Commitment cards */}
              <div className="lg:col-span-7">
                <RevealGroup className="space-y-4">
                  {GOALS.map((goal) => (
                    <RevealItem key={goal.num}>
                      <div className="group relative overflow-hidden rounded-3xl border border-plum/8 bg-[#FAFAFA] p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-card-hover md:p-7">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-1 transition-all duration-300 group-hover:w-1.5"
                          style={{ background: goal.accent }}
                        />
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
                            style={{ background: goal.accent }}
                          >
                            {goal.num}
                          </span>
                          <div className="min-w-0 flex-1">
                            <span
                              className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                              style={{ color: goal.accent }}
                            >
                              {goal.tag}
                            </span>
                            <p className="mt-1.5 text-[16px] leading-relaxed text-plum/85">
                              {goal.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </div>
          </div>
        </section>

        {/* ── HOW WE DELIVER ───────────────────────────────────────────── */}
        <section className="bg-[#FAF6F2] py-16 md:py-24">
          <div className="container-wise">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow" style={{ color: '#C0523B' }}>
                  How We Deliver
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-black md:text-4xl">
                  Built for Measurable Impact
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-plum/75">
                  Our mission comes to life through four integrated pillars connecting women founders
                  and micro-entrepreneurs to capabilities, capital, and customers.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2">
              {DELIVERY_PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <RevealItem key={pillar.title}>
                    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-plum/8 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover md:p-8">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                        style={{ background: pillar.color }}
                      />
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                        style={{ background: pillar.bg }}
                      >
                        <Icon className="h-6 w-6" style={{ color: pillar.color }} strokeWidth={1.7} />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-black">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-plum/70">
                        {pillar.description}
                      </p>
                    </div>
                  </RevealItem>
                )
              })}
            </RevealGroup>
          </div>
        </section>

        {/* ── TWO CONNECTED FLIGHTPATHS ────────────────────────────────── */}
        <section className="bg-white py-16 md:py-24">
          <div className="container-wise">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="eyebrow" style={{ color: '#C0523B' }}>
                    Mission in Action
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-black md:text-4xl">
                    Two Tracks Driving National Impact
                  </h2>
                </div>
                <p className="max-w-md text-[15px] leading-relaxed text-plum/70">
                  Whether launching a tech-enabled startup or strengthening a micro-enterprise, each
                  track delivers structured growth.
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
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2B1722] via-[#3A212E] to-[#4A2E3D] px-7 py-12 text-white shadow-card-hover md:px-14 md:py-16">
                <div className="grain" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#E38470]/20 blur-3xl"
                />

                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                  <div className="max-w-lg">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7B2A3]">
                      See the Full Picture
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
                      Measurable growth. Lasting impact.
                    </h2>
                    <p className="mt-4 text-[16px] leading-relaxed text-white/80">
                      Read the five-year vision behind our mandate, or join the mentors and partners
                      powering WISE Lab across Pakistan.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                    <Link
                      to="/vision"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#2B1722] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#FDF2EE]"
                    >
                      Read Our Vision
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
