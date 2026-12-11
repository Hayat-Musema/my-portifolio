import { existsSync } from "node:fs";
import path from "node:path";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  ExternalLink,
  GitBranch,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    name: "Marvel Photo Studio",
    category: "PHOTOGRAPHY WEBSITE",
    description:
      "A company portfolio website created for a photography business to showcase its photography work. It features a beautiful UI that visually aligns with the photography field.",
    technologies: [],
    image: "/Images/Projects/Marvel-studio-img.jpg",
    imageAlt: "Screenshot of the Marvel Photo Studio photography portfolio website",
    demoUrl: "https://marvel-photo-studio.netlify.app/",
    githubUrl: "https://github.com/Hayat-Musema/Marvel-Photo-Studio-web",
  },
  {
    name: "AASTU-Gebeya",
    category: "CAMPUS E-COMMERCE",
    description:
      "A campus-focused marketplace designed to make buying and selling products among AASTU students seamless and accessible. The project is currently under development, with some functionality and improvements still remaining.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/Images/Projects/AASTU-Gebeya-img.png",
    imageAlt: "Screenshot of the AASTU-Gebeya campus marketplace",
    githubUrl: "https://github.com/Hayat-Musema/AASTU-Gebeya",
  },
  {
    name: "HH Consultancy & Engineering Company Portfolio",
    category: "COMPANY PORTFOLIO",
    description:
      "A simple company portfolio website created to showcase the company's previous projects and work to potential customers. It includes images from the company's past projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/Images/Projects/HH-consulting-company-portifolio-img.png",
    imageAlt: "Screenshot of the HH Consultancy and Engineering company portfolio",
    demoUrl: "https://hh-consulting-architect-and-engineers.netlify.app/",
    githubUrl: "https://github.com/Hayat-Musema/HH-consulting-company-portifolio",
  },
  {
    name: "PizzaVerse",
    category: "PIZZA ORDERING WEBSITE",
    description:
      "A simple pizza-ordering website that showcases the available pizza options through a minimal, visually appealing interface.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "/Images/Projects/Pizza-verse-IMG.jpg",
    imageAlt: "Screenshot of the PizzaVerse pizza-ordering website",
    githubUrl:
      "https://github.com/Hayat-Musema/OIBSIP/tree/main/Web%20Development%20and%20Design-Level3-PizzaDeliveryApp",
  },
];

const skillGroups = [
  { label: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { label: "Languages", items: ["JavaScript", "Python", "Java", "C++", "PHP"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
];

export default function Home() {
  const resumeAvailable = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

  return (
    <>
      <Navbar />
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Available for internships</p>
            <h1>Hayat Musema</h1>
            <p className="hero-role">Frontend-heavy full-stack developer</p>
            <p className="hero-intro">
              Software Engineering student at AASTU. I build thoughtful, functional web
              experiences and keep growing through hands-on projects and collaboration.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              {resumeAvailable ? (
                <a className="button button-quiet" href="/resume.pdf" download="Hayat-Musema-CV.pdf">
                  Get my CV <ArrowDownToLine size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="button button-quiet button-disabled" aria-disabled="true" title="Add your CV at public/resume.pdf">
                  CV not added <ArrowDownToLine size={14} aria-hidden="true" />
                </span>
              )}
            </div>
          </div>

          <div className="code-card" aria-label="A short introduction to my work">
            <div className="code-card-top">
              <span className="window-dots"><i /><i /><i /></span>
              <span>about / hayat.js</span>
              <Braces size={13} aria-hidden="true" />
            </div>
            <div className="code-lines">
              <p><span className="code-muted">01</span> <span className="code-pink">const</span> hayat = {"{"}</p>
              <p><span className="code-muted">02</span> &nbsp; role: <span className="code-green">&quot;developer&quot;</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; focus: <span className="code-green">&quot;frontend + full-stack&quot;</span>,</p>
              <p><span className="code-muted">04</span> &nbsp; learning: <span className="code-green">&quot;every day&quot;</span>,</p>
              <p><span className="code-muted">05</span> &nbsp; based: <span className="code-green">&quot;Addis Ababa, Ethiopia&quot;</span></p>
              <p><span className="code-muted">06</span> {"}"}</p>
            </div>
            <p className="code-caption"><MapPin size={11} aria-hidden="true" /> building with curiosity</p>
          </div>
        </section>

        <div className="section-rule">
          <span>01 / selected work</span>
          <a href="#projects">Projects <ArrowUpRight size={11} aria-hidden="true" /></a>
          <a href="#about">About <ArrowUpRight size={11} aria-hidden="true" /></a>
          <a href="#contact">Let&apos;s talk <ArrowUpRight size={11} aria-hidden="true" /></a>
        </div>

        <section className="projects-section section-shell" id="projects">
          <div className="section-heading">
            <p className="eyebrow">01 / selected work</p>
            <h2>Selected work</h2>
            <p>Thoughtful projects built to solve real problems. A little about the idea, the tools, and the work behind each one.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-shell skills-inner">
            <div className="skills-heading">
              <p className="eyebrow">02 / tools I use</p>
              <h2>My toolkit</h2>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-row" key={group.label}>
                  <h3>{group.label}</h3>
                  <div className="tag-list">
                    {group.items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="learning-section section-shell" id="about">
          <div className="learning-copy">
            <p className="eyebrow">03 / my path</p>
            <h2>Learning by building.</h2>
            <p>
              I&apos;m a Software Engineering student at Addis Ababa Science and Technology
              University, curious about how good ideas become useful software.
            </p>
            <p>
              I enjoy learning through practical projects, trying new approaches, and
              getting thoughtful feedback. I&apos;m looking forward to contributing, learning
              from a team, and growing into a stronger developer.
            </p>
            <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
          <aside className="education-card">
            <p className="card-kicker"><Sparkles size={12} aria-hidden="true" /> CURRENTLY STUDYING</p>
            <h3>Software Engineering</h3>
            <p>Addis Ababa Science and Technology University (AASTU)</p>
            <span className="education-meta">Curious mind · practical projects</span>
          </aside>
        </section>

        <section className="approach-section section-shell" id="approach">
          <div className="section-heading">
            <p className="eyebrow">04 / what I value</p>
            <h2>How I build</h2>
            <p>A few things that guide my work, collaboration, and personal growth.</p>
          </div>
          <div className="approach-grid">
            <article className="approach-card">
              <span className="card-kicker">01 / FRONTEND</span>
              <h3>Thoughtful interfaces</h3>
              <p>I care about clear, friendly experiences that feel simple to use.</p>
            </article>
            <article className="approach-card">
              <span className="card-kicker">02 / FULL-STACK</span>
              <h3>Learning end to end</h3>
              <p>I enjoy connecting useful interfaces with practical backend foundations.</p>
            </article>
            <article className="approach-card">
              <span className="card-kicker">03 / ENGINEERING</span>
              <h3>Curiosity in practice</h3>
              <p>I experiment, ask questions, welcome feedback, and keep improving.</p>
            </article>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow">05 / get in touch</p>
              <h2>Let&apos;s build something useful.</h2>
              <p>
                I&apos;m interested in software development internships and opportunities to
                contribute, learn, and grow with a team.
              </p>
              <div className="social-links" aria-label="Contact and profile links">
                <a href="mailto:hayat11.mf@gmail.com"><Mail size={13} aria-hidden="true" /> Email</a>
                <a href="https://github.com/Hayat-Musema" target="_blank" rel="noopener noreferrer"><GitBranch size={13} aria-hidden="true" /> GitHub</a>
                <a href="https://www.linkedin.com/in/hayat-musema" target="_blank" rel="noopener noreferrer"><BriefcaseBusiness size={13} aria-hidden="true" /> LinkedIn</a>
                {resumeAvailable ? (
                  <a href="/resume.pdf" download="Hayat-Musema-CV.pdf"><ArrowDownToLine size={13} aria-hidden="true" /> CV</a>
                ) : (
                  <span className="unavailable-link" title="Add your CV at public/resume.pdf"><ArrowDownToLine size={13} aria-hidden="true" /> CV <span className="link-note">not added</span></span>
                )}
              </div>
            </div>
            <div className="contact-form-wrap" id="contact-form">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <a className="footer-brand" href="#home"><span className="status-dot" /> Hayat Musema</a>
        <a className="footer-top" href="#home">Back to top <ExternalLink size={11} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
