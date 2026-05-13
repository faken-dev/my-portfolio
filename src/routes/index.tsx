import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

const CV_URL = "/HuynhCongTuong-JavaDeveloper-cv.pdf";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Huynh Cong Tuong - Backend Developer Portfolio" },
      {
        name: "description",
        content:
          "Backend Developer portfolio for Huynh Cong Tuong, focused on Java, Spring Boot, REST APIs, PostgreSQL, and AWS.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap",
      },
    ],
  }),
});

const projects = [
  {
    id: "01",
    name: "Ecommerce Backend",
    stack: "Java / Spring Boot / PostgreSQL / DDD",
    year: "2026",
    url: "https://github.com/faken-dev/ecommerce-backend",
    desc: "Backend project focused on clean domain structure, REST APIs, persistence, and maintainable service boundaries.",
  },
  {
    id: "02",
    name: "AWS Cost Optimization Automation",
    stack: "AWS Lambda / Step Functions / EventBridge",
    year: "2025",
    url: "https://fcj-workshop-zerohcts-projects.vercel.app/",
    desc: "FCJ workshop project automating cloud cost workflows with IAM, CloudWatch, EC2, S3, RDS, and VPC services.",
  },
  {
    id: "03",
    name: "3D Interactive Portfolio",
    stack: "React / Three.js / React Three Fiber",
    year: "2026",
    url: "https://github.com/faken-dev",
    desc: "Personal portfolio experiment using a 3D room interface and clickable objects for project discovery.",
  },
];

const skills = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "PostgreSQL",
  "MySQL",
  "MSSQL",
  "AWS",
  "Python",
  "JavaScript",
  "NestJS",
  "Git",
  "Vite",
];

const navItems = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const rotatingStats = [
  {
    label: "Backend focus",
    items: ["Java", "Spring Boot", "REST APIs", "PostgreSQL"],
  },
  {
    label: "Cloud trainee focus",
    items: ["AWS", "Lambda", "EventBridge", "CloudWatch"],
  },
];

const timeline = [
  {
    year: "2026",
    title: "Software Engineering",
    detail: "HUTECH graduate track, GPA 3.48.",
  },
  {
    year: "2026",
    title: "Ecommerce Backend",
    detail: "Java Spring Boot backend project in progress.",
  },
  {
    year: "2025",
    title: "AWS FCJ Program",
    detail: "Cloud Engineer Trainee, cost optimization automation.",
  },
  {
    year: "2025",
    title: "Backend Focus",
    detail: "Java, REST APIs, databases, and cloud services.",
  },
];

function RotatingStat({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <div className="rotating-stat text-4xl font-bold tracking-tight text-primary">
        <div className="rotating-stat-track">
          {[...items, items[0]].map((item, index) => (
            <span key={`${item}-${index}`} className="rotating-stat-item">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-1 font-display text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Index() {
  const [activeSection, setActiveSection] = useState("work");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => navObserver.observe(section));

    return () => navObserver.disconnect();
  }, []);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.15,
      },
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-display text-sm font-bold uppercase tracking-[0.22em]">
            faken<span className="text-primary">/dev</span>
          </a>
          <nav className="hidden items-center gap-7 font-display text-xs uppercase tracking-[0.18em] text-muted-foreground md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "page" : undefined}
                className="nav-link transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={CV_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 border border-primary bg-primary px-3 font-display text-xs uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
          >
            CV
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden border-b border-border">
        <div className="grid-bg absolute inset-0 opacity-45" />
        <div className="noise absolute inset-0" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl content-between gap-12 px-5 py-16 md:py-20">
          <div className="flex flex-wrap items-center gap-3 font-display text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">Available for backend roles</span>
            <span className="h-px w-10 bg-border" />
            <span>Ho Chi Minh City, Vietnam</span>
          </div>

          <div className="max-w-4xl">
            <p className="mb-5 font-display text-xs uppercase tracking-[0.28em] text-primary">
              Huynh Cong Tuong
            </p>
            <h1 className="text-5xl font-extrabold leading-[0.98] tracking-tight md:text-7xl lg:text-8xl">
              Backend developer
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              I focus on Java, Spring Boot, REST APIs, PostgreSQL, and AWS. I care about clear
              domain structure, secure data flow, and backend services that stay maintainable as
              they grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex h-11 items-center gap-2 bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                View projects
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 border border-border bg-background px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                Contact me
              </a>
            </div>
          </div>

          <div className="grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
            <div>
              <div className="text-4xl font-bold tracking-tight text-primary">3.48</div>
              <div className="mt-1 font-display text-xs uppercase tracking-[0.18em] text-muted-foreground">
                GPA at HUTECH
              </div>
            </div>
            {rotatingStats.map((stat) => (
              <RotatingStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-b border-border bg-surface py-4">
        <div className="ticker flex w-max gap-10 font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
          {[...Array(2)].map((_, group) => (
            <div key={group} className="flex shrink-0 gap-10">
              {["Java", "Spring Boot", "REST APIs", "PostgreSQL", "AWS", "Clean Architecture"].map(
                (item) => (
                  <span key={`${group}-${item}`} className="text-foreground odd:text-primary">
                    {item}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="reveal mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="mb-10 flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.28em] text-primary">
              / 01 Selected work
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">Projects.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">My Project</p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="reveal group grid gap-4 px-1 py-7 transition-colors hover:bg-surface md:grid-cols-12 md:items-center"
            >
              <div className="font-display text-xs text-muted-foreground md:col-span-1">
                /{project.id}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-primary">
                  {project.name}
                </h3>
              </div>
              <p className="text-sm leading-6 text-muted-foreground md:col-span-4">
                {project.desc}
              </p>
              <div className="font-display text-xs uppercase tracking-[0.14em] text-muted-foreground md:col-span-2">
                {project.stack}
              </div>
              <div className="flex items-center gap-2 font-display text-xs text-muted-foreground transition-colors group-hover:text-primary md:col-span-1 md:justify-end">
                {project.year}
                <ArrowUpRight className="size-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="stack" className="reveal border-y border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <p className="font-display text-xs uppercase tracking-[0.28em] text-primary">
              / 02 Technical stack
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Tools I use to build services.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              The stack is centered on backend development, databases, and deployment fundamentals.
            </p>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2 md:col-span-7 md:grid-cols-3">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="reveal bg-surface p-5 transition-colors hover:bg-surface-elevated"
              >
                <div className="font-display text-xs text-primary">
                  /{String(index + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 text-lg font-bold">{skill}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="reveal mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-12 md:py-28"
      >
        <div className="font-display text-xs uppercase tracking-[0.28em] text-primary md:col-span-3">
          / 03 About
        </div>
        <div className="space-y-7 md:col-span-9">
          <p className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Software Engineer @ Backend & Architecture
          </p>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground">
            My current direction is backend engineering: designing API boundaries, connecting
            reliable databases, and deploying services with practical cloud knowledge.
          </p>
          <div className="grid gap-4 border-t border-border pt-7 sm:grid-cols-2">
            {timeline.map((item) => (
              <div
                key={`${item.year}-${item.title}`}
                className="reveal border-l-2 border-primary pl-4"
              >
                <div className="font-display text-xs uppercase tracking-[0.18em] text-primary">
                  {item.year}
                </div>
                <div className="mt-2 font-bold">{item.title}</div>
                <div className="mt-1 text-sm leading-6 text-muted-foreground">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="reveal bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.28em] opacity-70">
            / 04 Contact
          </p>
          <h2 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[0.98] tracking-tight md:text-7xl">
            Let&apos;s build reliable backend systems.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "tuonghutnh@gmail.com",
                href: "mailto:tuonghutnh@gmail.com",
              },
              { icon: Phone, label: "Phone", value: "079 767 6936", href: "tel:+84797676936" },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "linkedin.com/in/tuong-huynh-aba1a8275",
                href: "https://linkedin.com/in/tuong-huynh-aba1a8275",
              },
              {
                icon: Github,
                label: "GitHub",
                value: "github.com/faken-dev",
                href: "https://github.com/faken-dev",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-start gap-4 border-t border-primary-foreground/30 py-5 transition-opacity hover:opacity-75"
              >
                <item.icon className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-display text-xs uppercase tracking-[0.18em] opacity-70">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-lg font-semibold">{item.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 font-display text-xs uppercase tracking-[0.16em] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>© 2026 Huynh Cong Tuong.</div>
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5 text-primary" />
            Vietnam
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-50 grid size-11 place-items-center border border-primary bg-background text-primary shadow-[0_0_30px_rgba(201,242,83,0.12)] transition-all duration-300 hover:bg-primary hover:text-primary-foreground ${
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="size-5" />
      </button>
    </main>
  );
}
