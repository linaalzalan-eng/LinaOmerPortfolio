import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { SOCIALS } from '../data/content'
import Button from './ui/Button'
import BrandIcon from './ui/BrandIcon'
import { container } from './ui/Section'

const heroSocials = SOCIALS.filter((s) => s.icon === 'github' || s.icon === 'linkedin')

export default function Hero() {
  const { t } = useLanguage()
  const h = t.hero

  return (
    <section id="hero" className="relative isolate pt-28 pb-20 sm:pt-32 lg:flex lg:min-h-svh lg:items-center lg:pt-24 lg:pb-16">
      <div
        aria-hidden="true"
        className="bg-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      <div className={`${container} grid items-center gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-7">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {h.status}
          </p>

          <h1 className="mt-7 animate-rise [--delay:80ms]">
            <span className="block text-lg text-muted">{h.greeting}</span>
            <span className="mt-2 block font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.95] tracking-tight text-balance rtl:text-[clamp(2.6rem,8vw,5.25rem)] rtl:leading-[1.15]">
              {h.name}
            </span>
          </h1>

          <p className="mt-6 flex animate-rise items-center gap-3 text-xl font-medium text-primary [--delay:160ms] sm:text-2xl">
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            {h.role}
          </p>

          <p className="mt-6 max-w-xl animate-rise text-base leading-relaxed text-muted [--delay:240ms] sm:text-lg rtl:leading-loose">
            {h.description}
          </p>

          <div className="mt-10 flex animate-rise flex-wrap items-center gap-3 [--delay:320ms]">
            <Button href="#work">
              {h.ctaWork}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </Button>
            <Button href="#contact" variant="outline">
              {h.ctaContact}
            </Button>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
            <div className="flex gap-1">
              {heroSocials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} ${t.a11y.newTab}`}
                  className="grid size-12 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <BrandIcon name={s.icon} className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="animate-rise [--delay:200ms] lg:col-span-5">
          <div data-profile-frame className="group relative mx-auto h-[378px] w-[225px] overflow-visible md:w-[270px] lg:ms-auto lg:me-0 lg:w-[315px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[162px_162px_21.6px_21.6px] border border-primary/45"
            />
            <div className="relative z-10 h-full w-full overflow-hidden rounded-[162px_162px_21.6px_21.6px] shadow-lg shadow-ink/10">
              <img
                data-profile-image
                src="/lina-hero.webp"
                alt={h.photoAlt}
                width="768"
                height="768"
                fetchpriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[50%_10%] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
