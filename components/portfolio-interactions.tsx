"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const sections = [
  { id: "intro", label: "Intro" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
]

export function SectionNavigation() {
  const [activeSection, setActiveSection] = useState("intro")

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null)

    let activeObserver: IntersectionObserver | undefined
    let revealObserver: IntersectionObserver | undefined

    if ("IntersectionObserver" in window) {
      activeObserver = new IntersectionObserver(
        (entries) => {
          const visibleEntry = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]

          if (visibleEntry) setActiveSection(visibleEntry.target.id)
        },
        { rootMargin: "-28% 0px -58% 0px", threshold: 0 },
      )
      targets.forEach((target) => activeObserver?.observe(target))

      const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]")
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible")
              revealObserver?.unobserve(entry.target)
            }
          })
        },
        { rootMargin: "0px 0px -36px 0px", threshold: 0.08 },
      )
      document.documentElement.classList.add("has-reveal-observer")
      revealTargets.forEach((target) => revealObserver?.observe(target))
    } else {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((target) => {
        target.classList.add("is-visible")
      })
    }

    return () => {
      activeObserver?.disconnect()
      revealObserver?.disconnect()
      document.documentElement.classList.remove("has-reveal-observer")
    }
  }, [])

  const renderLinks = (variant: "rail" | "mobile") => (
    <ul className={`section-navigation__list section-navigation__list--${variant}`}>
      {sections.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-label={variant === "rail" ? `Go to ${label}` : undefined}
            aria-current={activeSection === id ? "location" : undefined}
            className={`section-navigation__link ${activeSection === id ? "is-active" : ""}`}
          >
            {variant === "rail" ? (
              <span className="section-navigation__indicator" aria-hidden="true" />
            ) : (
              label
            )}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <nav className="section-navigation section-navigation--rail" aria-label="Page sections">
        {renderLinks("rail")}
      </nav>
      <nav className="section-navigation section-navigation--mobile" aria-label="Page sections">
        {renderLinks("mobile")}
      </nav>
    </>
  )
}

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("Copy email")
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    },
    [],
  )

  const copyEmail = async () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    try {
      await navigator.clipboard.writeText(email)
      setMessage("Email copied")
    } catch {
      setMessage("Copy unavailable")
    }

    timeoutRef.current = setTimeout(() => setMessage("Copy email"), 2200)
  }

  return (
    <button
      className="copy-email"
      type="button"
      onClick={copyEmail}
      aria-label={message === "Email copied" ? "Email address copied" : "Copy email address"}
    >
      {message === "Email copied" ? (
        <Check aria-hidden="true" size={15} />
      ) : (
        <Copy aria-hidden="true" size={15} />
      )}
      <span aria-live="polite">{message}</span>
    </button>
  )
}
