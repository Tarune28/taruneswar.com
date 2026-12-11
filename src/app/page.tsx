import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CommandMenu } from "@/components/command-menu";
import { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { GlobeIcon, GraduationCap, MailIcon, PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESUME_DATA } from "@/data/resume-data";
import { OG_IMAGE, SITE_URL } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";
import { AwardCard } from "@/components/award-card";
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

export default function Page() {
  return (
    <main className="container relative mx-auto scroll-my-12 overflow-auto p-4 print:p-12 md:p-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <section className="mx-auto w-full max-w-2xl space-y-8 bg-white print:space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex-1 space-y-2">
            <h1 className="text-3xl font-bold">{RESUME_DATA.name}</h1>
            <p className="max-w-md text-pretty font-mono text-base text-muted-foreground">
              {RESUME_DATA.about}
            </p>
            <p className="max-w-md items-center text-pretty font-mono text-sm text-muted-foreground">
              <a
                className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline"
                // href={RESUME_DATA.locationLink}
                target="_blank"
              >
                <GlobeIcon className="size-3" />
                {RESUME_DATA.location}
              </a>
            </p>
            <div className="flex gap-x-1 pt-1 font-mono text-sm text-muted-foreground print:hidden">
              {RESUME_DATA.contact.email ? (
                <Button
                  className="size-10"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={`mailto:${RESUME_DATA.contact.email}`}>
                    <MailIcon className="size-5" />
                  </a>
                </Button>
              ) : null}
              {/* {RESUME_DATA.contact.tel ? (
                <Button
                  className="size-10"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={`tel:${RESUME_DATA.contact.tel}`}>
                    <PhoneIcon className="size-5" />
                  </a>
                </Button>
              ) : null} */}
              {RESUME_DATA.contact.social.map((social) => (
                <Button
                  key={social.name}
                  className="size-10"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={social.url} target="_blank">
                    <social.icon className="size-5" />
                  </a>
                </Button>
              ))}
              {/* {RESUME_DATA.contact.tutoring ? (
                <Button
                  key={RESUME_DATA.contact.tutoring.name}
                  className="size-10"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={RESUME_DATA.contact.tutoring.url}>
                    <GraduationCap className="size-5" />
                  </a>
                </Button>
              ) : null} */}
            </div>
            <div className="hidden flex-col gap-x-1 font-mono text-sm text-muted-foreground print:flex">
              {RESUME_DATA.contact.email ? (
                <a href={`mailto:${RESUME_DATA.contact.email}`}>
                  <span className="underline">{RESUME_DATA.contact.email}</span>
                </a>
              ) : null}
              {/* {RESUME_DATA.contact.tel ? (
                <a href={`tel:${RESUME_DATA.contact.tel}`}>
                  <span className="underline">{RESUME_DATA.contact.tel}</span>
                </a>
              ) : null} */}
            </div>
          </div>

          <Avatar className="size-40">
            <AvatarImage alt={RESUME_DATA.name} src={RESUME_DATA.avatarUrl} />
            <AvatarFallback>{RESUME_DATA.initials}</AvatarFallback>
          </Avatar>
        </div>
        <Section>
          <h2 className="text-xl font-bold">About</h2>
          <p className="text-pretty font-mono text-sm text-muted-foreground">
            {RESUME_DATA.summary}
          </p>
        </Section>

        <Section>
          <h2 className="text-xl font-bold">Education</h2>
          {RESUME_DATA.education.map((education) => {
            return (
              <Card key={education.school} className="">
                <div className="splitscreen">
                  <div className="right">
                    <CardHeader>
                      {/* create image of washu png logo in images folder */}
                      {/* <img src={education
                  .image} alt="WashU Logo" /> */}

                      <div className="flex items-center justify-between gap-x-2 text-base">
                        <h3 className="font-semibold leading-none">
                          {education.school}
                        </h3>
                        <div className="text-sm tabular-nums text-gray-500">
                          {education.end}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="mt-2">
                      {education.degree}
                    </CardContent>
                    {education.gpa != null ? (
                      <CardContent className="mt-2 text-xs">
                        GPA: {education.gpa} / 4.0
                      </CardContent>
                    ) : null}
                    <CardContent className="mt-2 text-xs">
                      Relevant coursework: {education.coursework}
                    </CardContent>
                  </div>
                  {/* <div className="left">
                    <img src={education.image.src} alt="WashU Logo" />
                  </div> */}
                </div>
              </Card>
            );
          })}
        </Section>

        <Section>
          <h2 className="text-xl font-bold">Work Experience</h2>
          {RESUME_DATA.work.map((work) => {
            return (
              <Card key={work.company}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-x-2 text-base">
                    <h3 className="inline-flex items-center justify-center gap-x-1 font-semibold leading-none">
                      <a className="hover:underline" href={work.link}>
                        {work.company}
                      </a>

                      <span className="inline-flex gap-x-1">
                        {work.badges.map((badge) => (
                          <Badge
                            variant="secondary"
                            className="align-middle text-xs"
                            key={badge}
                          >
                            {badge}
                          </Badge>
                        ))}
                      </span>
                    </h3>
                    <div className="text-sm tabular-nums text-gray-500">
                      {work.start} - {work.end}
                    </div>
                  </div>

                  <h4 className="font-mono text-sm leading-none">
                    {work.title}
                  </h4>
                </CardHeader>
                <CardContent className="mt-2 text-xs">
                  {work.description}
                </CardContent>
              </Card>
            );
          })}
        </Section>

        <Section>
          <h2 className="text-xl font-bold">Additional Experience</h2>
          {RESUME_DATA.additional.map((work) => {
            return (
              <Card key={work.company}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-x-2 text-base">
                    <h3 className="inline-flex items-center justify-center gap-x-1 font-semibold leading-none">
                      <a className="hover:underline" href={work.link}>
                        {work.company}
                      </a>

                      <span className="inline-flex gap-x-1">
                        {work.badges.map((badge) => (
                          <Badge
                            variant="secondary"
                            className="align-middle text-xs"
                            key={badge}
                          >
                            {badge}
                          </Badge>
                        ))}
                      </span>
                    </h3>
                    <div className="text-sm tabular-nums text-gray-500">
                      {work.start} - {work.end}
                    </div>
                  </div>

                  <h4 className="font-mono text-sm leading-none">
                    {work.title}
                  </h4>
                </CardHeader>
                <CardContent className="mt-2 text-xs">
                  {work.description}
                </CardContent>
              </Card>
            );
          })}
        </Section>

        <Section className=" croll-mb-16">
          <h2 className="text-xl font-bold">Projects</h2>
          <p className="inline-flex items-center gap-2 font-mono text-xs text-gray-500">
            Gear-labels indicate production-grade applications for clients.
          </p>
          <div className="-mx-3 grid grid-cols-1 gap-3 print:grid-cols-3 print:gap-2 md:grid-cols-2 lg:grid-cols-3">
            {RESUME_DATA.projects.map((project) => {
              return (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  tags={project.techStack}
                  link={"link" in project ? project.link.href : undefined}
                  isProject={true}
                  production={project.production ? project.production : false}
                />
              );
            })}
          </div>
        </Section>

        <Section className="scroll-mb-16">
          <h2 className="text-xl font-bold">Recent Honors & Awards</h2>
          <div className="-mx-3 grid grid-cols-1 gap-3 print:grid-cols-3 print:gap-2 md:grid-cols-2 lg:grid-cols-3">
            {RESUME_DATA.honors.map((paper) => {
              return (
                <AwardCard
                  key={paper.title}
                  title={paper.title}
                  description={paper.description}
                  link={"link" in paper ? paper.link.href : undefined}
                  isProject={true}
                />
              );
            })}
          </div>
        </Section>

        <Section className="scroll-mb-16">
          <h2 className="text-xl font-bold">Certificates</h2>
          <div className="-mx-3 grid grid-cols-1 gap-3 print:grid-cols-3 print:gap-2 md:grid-cols-2 lg:grid-cols-3">
            {RESUME_DATA.certificates.map((certificate) => {
              return (
                <ProjectCard
                  key={certificate.title}
                  title={certificate.title}
                  description={certificate.description}
                  tags={certificate.awardee}
                  isProject={true}
                />
              );
            })}
          </div>
        </Section>

        <Section>
          <h2 className="text-xl font-bold">Skills</h2>
          <div className="space-y-3 print:space-y-2">
            {RESUME_DATA.skills.map((group) => (
              <div key={group.category} className="space-y-1.5">
                <h3 className="font-mono text-sm text-muted-foreground">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1">
                  {group.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* <CommandMenu
        links={[
          {
            url: RESUME_DATA.personalWebsiteUrl,
            title: "Personal Website",
          },
          ...RESUME_DATA.contact.social.map((socialMediaLink) => ({
            url: socialMediaLink.url,
            title: socialMediaLink.name,
          })),
        ]}
      /> */}
    </main>
  );
}
