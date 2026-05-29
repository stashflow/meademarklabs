import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CarFront,
  ClipboardCheck,
  Dot,
  Gauge,
  Mail,
  NotebookPen,
  Send,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'framer-motion'

import { FeatureIcon } from './components/feature-icon'
import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { Card, CardContent } from './components/ui/card'
import { Input } from './components/ui/input'
import { Textarea } from './components/ui/textarea'

type Feature = {
  title: string
  body: string
  image: string
}

const navLinks = [
  ['Product', '#product'],
  ['Workflow', '#workflow'],
  ['Status', '#development-status'],
  ['Contact', '#early-access'],
]

const problems = [
  {
    kicker: 'Time drain',
    title: 'Listing work spreads across too many tabs.',
    body: 'Titles, bullets, marketplace copy, website descriptions, and condition notes all need to line up before a vehicle is ready to publish.',
    icon: ClipboardCheck,
  },
  {
    kicker: 'Voice control',
    title: 'Vehicle copy should sound like a dealer wrote it.',
    body: 'The output needs to be specific, restrained, and inventory-focused. No inflated claims, no awkward hype, no copy your team has to completely rewrite.',
    icon: Sparkles,
  },
  {
    kicker: 'Lot speed',
    title: 'Fresh inventory loses value while copy waits.',
    body: 'A vehicle cannot generate real interest until it is described clearly and posted where buyers are looking.',
    icon: Gauge,
  },
]

const features: Feature[] = [
  {
    title: 'VIN-based generation',
    body: 'Start from the vehicle identifier, then layer in mileage, condition notes, and selected selling points.',
    image: '/icon-system/generated/vin-generation.png',
  },
  {
    title: 'Marketplace copy',
    body: 'Draft concise Facebook Marketplace content with the right details up front.',
    image: '/icon-system/generated/marketplace-listing.png',
  },
  {
    title: 'Website description',
    body: 'Create polished inventory-page copy that reads cleanly without sounding overproduced.',
    image: '/icon-system/generated/website-listing.png',
  },
  {
    title: 'Search-ready title',
    body: 'Turn year, make, model, trim, and key features into a usable listing headline.',
    image: '/icon-system/generated/seo-title.png',
  },
  {
    title: 'Feature bullets',
    body: 'Pull the strongest equipment highlights into quick-scan bullets for buyers.',
    image: '/icon-system/generated/feature-extraction.png',
  },
  {
    title: 'Dealer-tone rewrite',
    body: 'Keep copy direct, practical, and sales-ready without losing the human review step.',
    image: '/icon-system/generated/dealer-rewrite.png',
  },
  {
    title: 'Workflow formatting',
    body: 'Organize notes into separate output blocks for the places your team already publishes.',
    image: '/icon-system/generated/workflow.png',
  },
  {
    title: 'Human review built in',
    body: 'Make staff review part of the workflow before anything reaches a live listing.',
    image: '/icon-system/generated/human-review.png',
  },
]

const trustPoints = [
  'No manufactured traction claims',
  'Human review remains part of publishing',
  'Product status is stated clearly',
  'Built around real dealership workflows',
  'Focused on saving time, not replacing staff',
]

const fadeIn = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0D10] text-white">
      <Navbar />
      <HeroSection />
      <StatusBanner />
      <ProblemSection />
      <ProductSection />
      <WorkflowSection />
      <TrustSection />
      <EarlyAccessSection />
      <Footer />
    </main>
  )
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#0B0D10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
        <a href="#top" className="group flex min-w-0 items-center">
          <img
            src="/meademark-labs-logo.png"
            alt="MeadeMark Labs"
            className="h-9 w-auto max-w-[190px] object-contain sm:h-11 sm:max-w-[245px]"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <Button asChild size="sm" className="hidden sm:inline-flex">
          <a href="#early-access">
            Join Early Access
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section id="top" className="relative border-b border-white/8">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:84px_84px] opacity-30" />
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(220,38,38,.16),transparent)]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex flex-col justify-center"
        >
          <Badge className="mb-7">
            <span className="size-2 rounded-full bg-red-500" />
            Private build underway
          </Badge>
          <h1 className="font-display max-w-4xl text-5xl font-black uppercase leading-[.95] tracking-wide text-white md:text-6xl lg:text-7xl">
            Listing software for faster inventory turns.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
            MeadeMark Labs is building ListingFlow AI for independent dealers:
            enter the VIN, mileage, condition notes, and selling points, then review
            clean copy blocks built for the places you already list vehicles.
          </p>
          <div className="mt-8 grid gap-3 border-l border-red-500/40 pl-5 text-sm leading-6 text-zinc-400">
            <p>Early-stage product. Built with dealer feedback first.</p>
            <p>No fake traction, no autopilot publishing, no inflated promises.</p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#early-access">
                Join Early Access
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#product">View What We&apos;re Building</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="relative"
        >
          <ProductPreviewMockup />
        </motion.div>
      </div>
    </section>
  )
}

function ProductPreviewMockup() {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute -inset-4 rounded-[2rem] bg-red-600/8 blur-3xl" />
      <div className="relative overflow-hidden rounded-lg border border-white/12 bg-[#11141A] p-3 shadow-[0_28px_90px_rgba(0,0,0,.52)]">
        <div className="mb-3 flex items-center justify-between gap-4 px-2 pt-1">
          <div>
            <p className="font-display text-xs font-black uppercase tracking-[0.28em] text-zinc-500">
              ListingFlow AI
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Preview interface</p>
          </div>
          <Badge>
            <span className="size-2 rounded-full bg-red-500" />
            Product preview
          </Badge>
        </div>
        <img
          src="/dashboard-preview.png"
          alt="ListingFlow AI dashboard preview showing VIN input, generated title, feature highlights, Facebook listing preview, website description preview, and a currently developing status badge."
          className="w-full rounded-md object-contain"
        />
      </div>
    </div>
  )
}

function StatusBanner() {
  return (
    <section id="development-status" className="border-b border-white/8 bg-[#10151F]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <BadgeCheck className="size-5 text-red-500" aria-hidden="true" />
          <h2 className="font-display text-lg font-black uppercase tracking-wide text-white">
            Currently in development
          </h2>
        </div>
        <p className="max-w-4xl text-sm leading-6 text-zinc-300">
          ListingFlow AI is not publicly launched. The first version is being shaped
          with dealer feedback so it solves listing work that actually slows down the
          lot.
        </p>
      </div>
    </section>
  )
}

function ProblemSection() {
  return (
    <Section id="why-it-matters" eyebrow="Why it matters">
      <SectionHeader title="Vehicle listings should not hold up the sales floor." />
      <div className="grid gap-4 md:grid-cols-3">
        {problems.map(({ kicker, title, body, icon: Icon }, index) => (
          <AnimatedCard key={title} delay={index * 0.08}>
            <CardContent className="relative min-h-[310px] overflow-hidden p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-red-600" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xs font-black uppercase tracking-[0.24em] text-red-500">
                    {kicker}
                  </p>
                  <h3 className="mt-5 text-2xl font-semibold leading-8 text-white">
                    {title}
                  </h3>
                </div>
                <div className="flex size-12 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#0D1015]">
                  <Icon className="size-5 text-red-500" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-8 text-sm leading-7 text-zinc-400">{body}</p>
              <div className="absolute bottom-5 left-6 right-6 h-px bg-gradient-to-r from-red-500/60 via-white/10 to-transparent" />
            </CardContent>
          </AnimatedCard>
        ))}
      </div>
    </Section>
  )
}

function ProductSection() {
  return (
    <Section id="product" eyebrow="Product">
      <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-start">
        <SectionHeader
          title="Introducing ListingFlow AI"
          body="The first MeadeMark product is a listing workflow for vehicle copy. It is being designed to turn structured vehicle details into review-ready content your team can use across marketplace and website listings."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeIn}
              transition={{ duration: 0.45, delay: index * 0.04, ease: 'easeOut' }}
              className="group relative min-h-48 overflow-hidden rounded-lg border border-white/10 bg-[#171A20] p-5 transition hover:border-red-500/30 hover:bg-[#1B2029]"
            >
              <div className="font-display absolute right-4 top-4 text-xs font-black tracking-[0.18em] text-zinc-600">
                0{index + 1}
              </div>
              <FeatureIcon src={feature.image} label={feature.title} />
              <h3 className="mt-7 text-lg font-semibold leading-6 text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{feature.body}</p>
              <div className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-red-500/45 to-transparent opacity-0 transition group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function WorkflowSection() {
  const steps = [
    'Enter the VIN, mileage, condition notes, and selling points.',
    'Review listing blocks written in a practical dealer tone.',
    'Copy the approved content into your existing listing platforms.',
  ]

  return (
    <Section id="workflow" eyebrow="Workflow">
      <SectionHeader title="From vehicle details to publish-ready copy blocks." />
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <AnimatedCard key={step} delay={index * 0.08}>
            <CardContent className="relative p-6">
              <div className="mb-8 flex items-center gap-4">
                <span className="font-display flex size-12 items-center justify-center rounded-md bg-red-600 text-lg font-black text-white">
                  {index + 1}
                </span>
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Step
                </span>
              </div>
              <h3 className="text-xl font-semibold leading-8 text-white">{step}</h3>
            </CardContent>
          </AnimatedCard>
        ))}
      </div>
      <div className="mt-6 rounded-lg border border-white/10 bg-white/[.035] p-5 text-sm leading-6 text-zinc-300">
        Final listings should always be reviewed by dealership staff before publishing.
      </div>
    </Section>
  )
}

function TrustSection() {
  return (
    <Section eyebrow="Principles">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <SectionHeader
          title="Built for dealer control, not autopilot publishing."
          body="The product direction is simple: speed up the repetitive parts of listing work while keeping final judgment with the people who know the vehicle."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {trustPoints.map((point) => (
            <div
              key={point}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#171A20] p-4"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-red-500/25 bg-red-500/10">
                <Dot className="size-7 text-red-500" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold leading-6 text-zinc-100">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function EarlyAccessSection() {
  return (
    <section id="early-access" className="border-y border-white/8 bg-[#111827]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <Badge className="mb-6">
            <Mail className="size-3.5" aria-hidden="true" />
            Early access
          </Badge>
          <h2 className="font-display text-4xl font-black uppercase leading-tight tracking-wide text-white md:text-5xl">
            Help shape the first version.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300">
            We are speaking with independent dealers, small lots, and automotive
            sellers who want cleaner listing workflows without adding another bulky
            system.
          </p>
        </div>

        <Card className="bg-[#171A20]">
          <CardContent className="p-5 md:p-7">
            <form className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Name" icon={User}>
                  <Input placeholder="Your name" autoComplete="name" />
                </FormField>
                <FormField label="Dealership / Company" icon={Building2}>
                  <Input placeholder="Company name" autoComplete="organization" />
                </FormField>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Email" icon={Mail}>
                  <Input placeholder="you@dealership.com" type="email" autoComplete="email" />
                </FormField>
                <FormField label="Monthly vehicle volume" icon={CarFront}>
                  <Input placeholder="Example: 25 vehicles" />
                </FormField>
              </div>
              <FormField label="Biggest listing challenge" icon={NotebookPen}>
                <Textarea placeholder="Tell us where listing work slows down." />
              </FormField>
              <Button type="button" size="lg" className="mt-2 w-full sm:w-fit">
                Request Early Access
                <Send aria-hidden="true" />
              </Button>
              <p className="text-xs leading-6 text-zinc-500">
                No spam and no fake urgency. We&apos;ll only reach out about the
                ListingFlow AI build process.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function FormField({
  label,
  icon: Icon,
  children,
}: {
  label: string
  icon: LucideIcon
  children: React.ReactNode
}) {
  return (
    <label className="grid gap-2">
      <span className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
        <Icon className="size-4 text-red-500" aria-hidden="true" />
        {label}
      </span>
      {children}
    </label>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0B0D10]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <img
            src="/meademark-labs-logo.png"
            alt="MeadeMark Labs"
            className="h-12 w-auto max-w-[300px] object-contain"
          />
          <p className="mt-2 text-sm text-zinc-500">
            Dealership software for cleaner inventory workflows.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-zinc-400">
          <a href="#product" className="transition hover:text-white">
            Product
          </a>
          <a href="#early-access" className="transition hover:text-white">
            Contact
          </a>
          <a href="#early-access" className="transition hover:text-white">
            Early Access
          </a>
        </div>
      </div>
    </footer>
  )
}

function Section({
  id,
  eyebrow,
  children,
}: {
  id?: string
  eyebrow: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="border-b border-white/8 bg-[#0B0D10]">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <p className="font-display mb-4 text-sm font-black uppercase tracking-[0.28em] text-red-500">
          {eyebrow}
        </p>
        {children}
      </div>
    </section>
  )
}

function SectionHeader({ title, body }: { title: string; body?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeIn}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-10 max-w-3xl"
    >
      <h2 className="font-display text-3xl font-black uppercase leading-tight tracking-wide text-white md:text-5xl">
        {title}
      </h2>
      {body ? <p className="mt-5 text-base leading-8 text-zinc-300">{body}</p> : null}
    </motion.div>
  )
}

function AnimatedCard({
  delay,
  children,
}: {
  delay: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeIn}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      <Card className="h-full">{children}</Card>
    </motion.div>
  )
}

export default App
