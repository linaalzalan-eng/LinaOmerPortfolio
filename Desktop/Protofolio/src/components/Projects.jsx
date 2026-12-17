import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { PROJECTS } from '../data/content'
import BrandIcon from './ui/BrandIcon'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import { Section, SectionHeading } from './ui/Section'

function ProjectCard({ project, index, description, imageAlt, t }) {
  return (
    <Reveal
      as="article"
      delay={(index % 3) * 70}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_18px_40px_-28px_rgb(0_0_0/0.3)]"
    >
      <div className="h-[180px] overflow-hidden bg-surface-2">
        <img
          src={project.image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-accent ltr:tracking-[0.12em] ltr:uppercase">{t.kinds[project.kind]}</p>
        <h3 className="font-display text-xl leading-tight text-balance rtl:font-sans">
          <bdi>{project.title}</bdi>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted rtl:leading-7">
          {description}
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line/80 px-2 py-0.5 text-[11px] leading-4 text-muted">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-1.5 gap-y-0.5 border-t border-line/70 pt-2.5">
          {project.github && (
            <Button
              href={project.github}
              external
              variant="ghost"
              className="!min-h-8 !px-1.5 !text-xs text-muted hover:text-primary"
            >
              <BrandIcon name="github" className="size-4" />
              {t.source}
              <span className="sr-only">— {project.title}</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Button>
          )}
          {project.demo && (
            <Button
              href={project.demo}
              external
              variant="ghost"
              className="!min-h-8 !px-1.5 !text-xs text-primary hover:text-primary-hover"
            >
              {t.demo}
              <span className="sr-only">— {project.title}</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Button>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const p = t.projects

  return (
    <Section id="work" wide>
      <SectionHeading index="03" eyebrow={p.eyebrow} title={p.title} />
      <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            description={p.items[project.id]}
            imageAlt={p.imageAlts[project.id]}
            t={p}
          />
        ))}
      </div>
    </Section>
  )
}
