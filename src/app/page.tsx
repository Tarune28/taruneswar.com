import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Metadata } from "next";
import type React from "react";
import { ArrowUpRight, MailIcon, MapPin } from "lucide-react";
import { RESUME_DATA } from "@/data/resume-data";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

const HOME_DESCRIPTION =
  "Tarun Eswar is a computer science and mathematics student at Washington University in St. Louis and an incoming software engineer at MongoDB, with internship experience at Rivian, Stoke Space, and Fresenius Medical Care.";

export const metadata: Metadata = {
  title: {
    absolute: `${RESUME_DATA.name} | Software Engineer & CS + Math at WashU`,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title: `${RESUME_DATA.name} | Software Engineer & CS + Math at WashU`,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary",
    title: `${RESUME_DATA.name} | Software Engineer & CS + Math at WashU`,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: RESUME_DATA.name,
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  jobTitle: "Software Engineer",
  description: HOME_DESCRIPTION,
  email: `mailto:${RESUME_DATA.contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Boston",
    addressRegion: "Massachusetts",
    addressCountry: "US",
  },
  alumniOf: RESUME_DATA.education.map((edu) => ({
    "@type": "CollegeOrUniversity",
    name: edu.school,
  })),
  knowsAbout: RESUME_DATA.skills.flatMap((group) => group.skills),
  sameAs: RESUME_DATA.contact.social
    .map((social) => social.url)
    .filter((url) => url.startsWith("http")),
};

type Entry = {
  company: string;
  link?: string;
  badges: readonly string[];
  title: string;
  start: string;
  end: string;
  description: string;
};

const dateRange = (start: string, end: string) =>
  `${start} – ${end.charAt(0).toUpperCase()}${end.slice(1)}`;

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags
        .filter((tag) => !tag.trim().startsWith("+"))
        .map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-secondary px-2.5 py-0.5 text-[12.5px] leading-5 text-foreground/70"
          >
            {tag}
          </li>
        ))}
    </ul>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-[1.65rem] font-normal leading-tight tracking-[-0.01em] text-foreground">
      {children}
    </h2>
  );
}

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-baseline gap-1 decoration-ink/50 hover:underline ${className ?? ""}`}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-3.5 translate-y-px self-center text-muted-foreground transition-transform duration-300 ease-out group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-ink"
      />
    </a>
  );
}

function ProductionLabel() {
  return (
    <span className="text-sm text-muted-foreground">
      <span aria-hidden className="mr-2">·</span>In production
    </span>
  );
}

function Timeline({ entries }: { entries: readonly Entry[] }) {
  return (
    <ol className="space-y-7">
      {entries.map((entry) => (
        <li
          key={`${entry.company}-${entry.start}`}
          className="grid gap-1 sm:grid-cols-[9.75rem_1fr] sm:gap-6"
        >
          <p className="pt-[3px] whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">
            {dateRange(entry.start, entry.end)}
          </p>
          <div className="space-y-1">
            <h3 className="text-[15px] font-semibold leading-snug">
              {entry.link ? (
                <ExternalLink href={entry.link}>{entry.company}</ExternalLink>
              ) : (
                entry.company
              )}
            </h3>
            <p className="text-[15px] leading-snug text-foreground/85">
              {entry.title}
              {entry.badges.length > 0 ? (
                <span className="text-muted-foreground">
                  {" "}
                  · {entry.badges.join(", ")}
                </span>
              ) : null}
            </p>
            <p className="max-w-[62ch] pt-1 text-[15px] leading-relaxed text-muted-foreground">
              {entry.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Page() {

  return (
    <main className="relative px-5 py-14 print:p-12 sm:px-8 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="mx-auto w-full max-w-[44rem] space-y-16 print:space-y-8 md:space-y-20">
        <header className="reveal flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-4">
            <h1 className="font-serif text-4xl font-normal leading-[1.02] tracking-[-0.025em] text-balance md:text-5xl">
              {RESUME_DATA.name}
            </h1>
            <p className="text-lg text-foreground/80">{RESUME_DATA.about}</p>
            <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin aria-hidden className="size-3.5" />
              {RESUME_DATA.location}
            </p>
            <nav
              aria-label="Contact"
              className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm print:hidden"
            >
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="inline-flex items-center gap-1.5 text-foreground/80 decoration-ink/50 transition-colors hover:text-foreground hover:underline"
              >
                <MailIcon aria-hidden className="size-4" />
                Email
              </a>
              {RESUME_DATA.contact.social.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground/80 decoration-ink/50 transition-colors hover:text-foreground hover:underline"
                >
                  <social.icon aria-hidden className="size-4" />
                  {social.name}
                </a>
              ))}
            </nav>
            <p className="hidden font-mono text-sm print:block">
              {RESUME_DATA.contact.email} · taruneswar.com
            </p>
          </div>

          <Avatar className="size-28 shrink-0 rounded-md ring-1 ring-foreground/10 md:size-36">
            <AvatarImage alt={RESUME_DATA.name} src={RESUME_DATA.avatarUrl} />
            <AvatarFallback className="rounded-md">
              {RESUME_DATA.initials}
            </AvatarFallback>
          </Avatar>
        </header>

        <section className="reveal-late space-y-4">
          <SectionHeading>About</SectionHeading>
          <p className="max-w-[60ch] text-pretty font-serif text-[18px] leading-[1.6] text-foreground/90">
            {RESUME_DATA.summary}
          </p>
        </section>

        <section className="space-y-6">
          <SectionHeading>Education</SectionHeading>
          {RESUME_DATA.education.map((education) => (
            <div
              key={education.school}
              className="grid gap-1 sm:grid-cols-[9.75rem_1fr] sm:gap-6"
            >
              <p className="pt-[3px] whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">
                Expected {education.end}
              </p>
              <div className="space-y-1">
                <h3 className="text-[15px] font-semibold leading-snug">
                  {education.school}
                </h3>
                <p className="text-[15px] leading-snug text-foreground/85">
                  {education.degree}
                  <span className="text-muted-foreground">
                    {" "}
                    · GPA {education.gpa}
                  </span>
                </p>
                <p className="max-w-[62ch] pt-1 text-[15px] leading-relaxed text-muted-foreground">
                  <span className="text-foreground/70">Coursework: </span>
                  {education.coursework}
                </p>
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-6">
          <SectionHeading>Experience</SectionHeading>
          <Timeline entries={RESUME_DATA.work} />
        </section>

        <section className="space-y-6">
          <SectionHeading>Teaching &amp; other work</SectionHeading>
          <Timeline entries={RESUME_DATA.additional} />
        </section>

        <section className="space-y-6">
          <SectionHeading>Projects</SectionHeading>

          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {RESUME_DATA.projects.map((project) => (
              <li key={project.title} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-[15px] font-semibold leading-snug">
                    <ExternalLink href={project.link.href}>
                      {project.title}
                    </ExternalLink>
                  </h3>
                  {project.production ? <ProductionLabel /> : null}
                </div>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="pt-1.5">
                  <Tags tags={project.techStack} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <SectionHeading>Honors &amp; awards</SectionHeading>
          <ul className="space-y-6">
            {RESUME_DATA.honors.map((honor) => (
              <li key={honor.title} className="space-y-1">
                <h3 className="text-[15px] font-semibold leading-snug">
                  <ExternalLink href={honor.link.href}>{honor.title}</ExternalLink>
                </h3>
                <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
                  {honor.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <SectionHeading>Certificates</SectionHeading>
          <ul className="space-y-3">
            {RESUME_DATA.certificates.map((certificate) => (
              <li
                key={certificate.title}
                className="grid gap-0.5 sm:grid-cols-[1fr_auto] sm:gap-6"
              >
                <span className="text-[15px]">{certificate.title}</span>
                <span className="text-sm text-muted-foreground">
                  {certificate.awardee.join(", ")}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <SectionHeading>Skills</SectionHeading>
          <dl className="space-y-5">
            {RESUME_DATA.skills.map((group) => (
              <div
                key={group.category}
                className="grid gap-1 sm:grid-cols-[9.75rem_1fr] sm:gap-6"
              >
                <dt className="pt-[3px] text-sm text-muted-foreground">
                  {group.category}
                </dt>
                <dd>
                  <Tags tags={group.skills} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t pt-6 text-sm text-muted-foreground print:hidden">
          <span>© {new Date().getFullYear()} {RESUME_DATA.name}</span>
          <a
            href={`mailto:${RESUME_DATA.contact.email}`}
            className="decoration-ink/50 transition-colors hover:text-foreground hover:underline"
          >
            {RESUME_DATA.contact.email}
          </a>
        </footer>
      </div>
    </main>
  );
}
