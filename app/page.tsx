import Image from "next/image"
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react"
import { GitHubActivity } from "@/components/github-activity"
import { CopyEmailButton, SectionNavigation } from "@/components/portfolio-interactions"
import {
  contactLinks,
  education,
  emailAddress,
  experience,
  focusGroups,
  now,
  projects,
  recognition,
  resumePath,
} from "@/lib/portfolio-data"
import type { Project, ProjectVisual } from "@/lib/portfolio-data"

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-label">
      <span className="section-label__number">{number}</span>
      <span>{children}</span>
    </div>
  )
}

function ProjectPreview({ project }: { project: Project }) {
  const paired = project.visuals.length > 1

  return (
    <div className={`project-preview ${paired ? "project-preview--paired" : ""}`}>
      <div className="project-preview__grid">
        {project.visuals.map((visual: ProjectVisual) => {
          const isSvg = visual.src.endsWith(".svg")

          return (
            <figure className="project-preview__item" key={visual.src}>
              <div
                className={`project-preview__frame ${paired ? "project-preview__frame--square" : ""}`}
                style={visual.aspectRatio ? { aspectRatio: visual.aspectRatio } : undefined}
              >
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  fill
                  sizes={
                    paired
                      ? "(max-width: 720px) 44vw, 22vw"
                      : "(max-width: 720px) 100vw, (max-width: 1279px) 90vw, 30rem"
                  }
                  className="project-preview__image"
                  unoptimized={isSvg}
                />
              </div>
              <figcaption className="project-preview__caption">
                <span>{visual.caption}</span>
                {visual.fullSizeLabel && (
                  <a
                    href={visual.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${visual.fullSizeLabel} for ${project.title} (opens in a new tab)`}
                  >
                    {visual.fullSizeLabel} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>
          )
        })}
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" data-reveal>
      <div className="project-card__main">
        <div className="project-card__copy">
          <div className="project-card__index-row">
            <span className="project-card__number">{project.number}</span>
            <span className="project-card__discipline">{project.discipline}</span>
          </div>

          <div className="project-card__heading">
            <h3>{project.title}</h3>
            <p className="project-card__status">{project.status}</p>
          </div>

          <p className="project-card__summary">{project.summary}</p>

          <ul className="project-highlights" aria-label={`${project.title} highlights`}>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          {project.metrics && (
            <dl className={`project-metrics ${project.metrics.length > 2 ? "project-metrics--four" : ""}`}>
              {project.metrics.map((metric) => (
                <div className="project-metric" key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                  <p>{metric.context}</p>
                </div>
              ))}
            </dl>
          )}

          <p className="project-limitation">{project.limitation}</p>

          <ul className="technology-list" aria-label={`${project.title} technologies`}>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          <div className="project-links">
            <a href={project.repository} target="_blank" rel="noopener noreferrer">
              Source code <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                Live dashboard <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          <details className="project-details">
            <summary>
              Technical notes <ArrowDownRight size={15} aria-hidden="true" />
            </summary>
            <div className="project-details__body">
              {project.caseStudy.map((item) => (
                <div className="project-details__item" key={item.heading}>
                  <h4>{item.heading}</h4>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </details>
        </div>

        <ProjectPreview project={project} />
      </div>
    </article>
  )
}

export default function Home() {
  const year = new Date().getFullYear()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SectionNavigation />

      <main className="site-shell" id="main">
        <header className="hero" id="intro" aria-labelledby="hero-title" data-reveal>
          <div className="hero-grid">
            <div className="hero-copy-block">
              <p className="eyebrow">01 — INTRO · COMPUTER SCIENCE · AI / SOFTWARE</p>
              <h1 id="hero-title">
                Kaushik
                <span>Kumar</span>
              </h1>
              <p className="hero-positioning">Building practical AI systems, from models to usable products.</p>
              <p className="hero-description">
                I’m a Computer Science student interested in Machine Learning, Deep Learning, Generative AI, and
                Software Engineering. I enjoy turning technical ideas into useful applications—from model
                experimentation to backend systems and deployment.
              </p>

              <div className="hero-meta">
                <span>Chennai, India</span>
              </div>

              <div className="hero-actions">
                <a className="button-link button-link--primary" href="#projects">
                  View Selected Work <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className="button-link" href={resumePath} download="Kaushik-Kumar-Resume.pdf">
                  Download Resume <ArrowDownRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className="hero-aside" aria-label="Education and technical focus">
              <div className="hero-aside__block">
                <p className="eyebrow">CURRENTLY</p>
                <h2>{education.institution}</h2>
                <p>{education.degree}</p>
                <p className="hero-aside__muted">
                  {education.location} <span aria-hidden="true">·</span> {education.period}
                </p>
                <p className="hero-aside__muted">{education.cgpa}</p>
              </div>

              <div className="hero-aside__block">
                <p className="eyebrow">FOCUS</p>
                <div className="focus-groups">
                  {focusGroups.map((group) => (
                    <div className="focus-group" key={group.label}>
                      <h3>{group.label}</h3>
                      <p>{group.skills.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
          <a className="hero-scroll" href="#experience" aria-label="Scroll to experience">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDownRight size={15} aria-hidden="true" />
          </a>
        </header>

        <section className="experience-section section-block" id="experience" aria-labelledby="experience-title">
          <div className="section-heading" data-reveal>
            <SectionLabel number="02">EXPERIENCE</SectionLabel>
            <h2 id="experience-title">Research, built for real constraints.</h2>
          </div>

          <article className="experience-entry" data-reveal>
            <div className="experience-entry__aside">
              <p className="eyebrow">{experience.period}</p>
              <h3>{experience.company}</h3>
              <p>{experience.role}</p>
            </div>

            <div className="experience-entry__content">
              <p className="experience-entry__intro">{experience.introduction}</p>
              <ul className="contribution-list">
                {experience.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
              <ul className="technology-list" aria-label="Samsung internship focus">
                {experience.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        <aside className="now-strip" aria-labelledby="now-title" data-reveal>
          <div className="now-strip__heading">
            <p className="eyebrow">NOW</p>
            <h2 id="now-title">A small snapshot.</h2>
          </div>
          <dl className="now-list">
            <div>
              <dt>Current</dt>
              <dd>{now.current}</dd>
            </div>
            <div>
              <dt>Building</dt>
              <dd>{now.building}</dd>
            </div>
            <div>
              <dt>Exploring</dt>
              <dd>{now.exploring}</dd>
            </div>
          </dl>
        </aside>

        <section className="projects-section section-block" id="projects" aria-labelledby="projects-title">
          <div className="section-heading" data-reveal>
            <SectionLabel number="03">SELECTED WORK</SectionLabel>
            <div className="section-heading__title-row">
              <h2 id="projects-title">Systems with a point of view.</h2>
              <p>Models, infrastructure, and the product surface around them.</p>
            </div>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.number} />
            ))}
          </div>
          <GitHubActivity />
        </section>

        <section className="recognition-section section-block" id="recognition" aria-labelledby="recognition-title">
          <div className="section-heading" data-reveal>
            <SectionLabel number="04">RECOGNITION</SectionLabel>
            <h2 id="recognition-title">A few meaningful milestones.</h2>
          </div>

          <ol className="recognition-list">
            {recognition.map((item, index) => (
              <li className="recognition-item" key={item.title} data-reveal>
                <span className="recognition-item__number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.distinction}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact-section section-block" id="contact" aria-labelledby="contact-title">
          <div className="section-heading" data-reveal>
            <SectionLabel number="05">CONTACT</SectionLabel>
            <h2 id="contact-title">Let’s build something useful.</h2>
            <p className="contact-intro">
              Interested in AI/ML, Applied AI, backend, and software engineering opportunities.
            </p>
          </div>

          <div className="contact-grid" data-reveal>
            <div className="contact-email-block">
              <p className="eyebrow">EMAIL</p>
              <a className="contact-email" href={`mailto:${emailAddress}`}>
                {emailAddress} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <CopyEmailButton email={emailAddress} />
            </div>

            <div className="contact-links-block">
              <p className="eyebrow">ELSEWHERE</p>
              <ul className="contact-links">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <span>{link.label}</span>
                      <span className="contact-links__value">{link.value}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={resumePath} download="Kaushik-Kumar-Resume.pdf">
                    <span>Resume</span>
                    <span className="contact-links__value">PDF download</span>
                    <ArrowDownRight size={15} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <p>© {year} Kaushik Kumar</p>
          <a href="#intro">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </footer>
      </main>
    </>
  )
}
