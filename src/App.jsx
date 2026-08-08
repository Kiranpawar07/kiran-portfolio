import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  ServerCog,
  Sun,
  X,
} from "lucide-react";

const skillGroups = [
  {
    title: "Backend",
    icon: ServerCog,
    skills: ["PHP", "Laravel", "CodeIgniter", "Node.js (Basic)", "Express.js (Basic)"],
  },
  {
    title: "Frontend",
    icon: Code2,
    skills: ["React.js", "JavaScript ES6", "jQuery", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "MongoDB (Basic)", "Query Optimization", "Database Relationships"],
  },
  {
    title: "Tools",
    icon: Layers3,
    skills: ["Git", "GitHub", "Postman", "VS Code", "Agile Scrum", "SDLC"],
  },
];

const laravelSkills = [
  "Laravel MVC",
  "REST API Development",
  "Eloquent ORM",
  "Resource Controllers",
  "Request Validation",
  "Authentication",
  "RBAC",
  "Database Relationships",
  "Query Optimization",
  "Eager Loading",
  "Pagination",
  "Migrations",
  "Seeders",
  "Performance Optimization",
  "Production Support",
];

const projects = [
  {
    number: "01",
    category: "Enterprise Government Project",
    title: "NSFAS Student Accommodation System",
    description:
      "Large-scale South African government platform for student accommodation applications, approvals, compliance verification, payments and communication.",
    stack: ["Laravel", "PHP", "MySQL", "REST API", "RBAC", "Optimization"],
    highlights: [
      "Developed scalable Laravel backend modules",
      "Built REST APIs for frontend and third-party integrations",
      "Resolved N+1 query issues using eager loading",
      "Improved performance with pagination and optimized SQL",
      "Implemented validation and role-based access",
      "Supported production issues and ongoing enhancements",
    ],
    featured: true,
  },
  {
    number: "02",
    category: "React Project",
    title: "Employee Management System",
    description:
      "A responsive employee management application with complete CRUD functionality, search, validation and clean UI.",
    stack: ["React", "JavaScript", "CRUD", "Local Storage", "Responsive UI"],
    highlights: ["Add, update and delete employees", "Reusable forms", "Search and filtering", "Mobile-friendly design"],
  },
  {
    number: "03",
    category: "React Project",
    title: "Admin Dashboard",
    description:
      "A modern admin interface featuring KPI cards, analytics components, recent activity and responsive navigation.",
    stack: ["React", "Charts", "Dashboard UI", "Responsive"],
    highlights: ["KPI cards", "Charts-ready structure", "Recent user table", "Responsive sidebar"],
  },
  {
    number: "04",
    category: "React Project",
    title: "Login Authentication",
    description:
      "Login and registration UI with form validation, session handling and JWT-ready frontend architecture.",
    stack: ["React", "Authentication UI", "JWT Ready", "Validation"],
    highlights: ["Login and registration forms", "Protected route-ready flow", "Validation", "Logout workflow"],
  },
];

const journey = [
  ["React.js", "Building reusable components, forms and responsive interfaces"],
  ["Node.js", "Learning server-side JavaScript and API fundamentals"],
  ["Express.js", "Practicing routes, middleware and REST API development"],
  ["MongoDB", "Learning document databases and CRUD operations"],
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-copy">{text}</p>}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app">
      <div className="background-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">KP</span>
          <div>
            <strong>Kiran Pawar</strong>
            <small>Laravel Backend Developer</small>
          </div>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Experience", "Learning", "Education", "Contact"].map((item) => (
            <a href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Toggle theme">
            {theme === "light" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="resume-btn" href="/Pawar_Kiran_Madhukar_Resume.pdf" download>
            Resume <ArrowDownToLine size={16} />
          </a>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="status"><span /> Open to Laravel backend opportunities</div>
            <p className="eyebrow">Laravel Backend Developer · PHP Developer</p>
            <h1>
              Building scalable enterprise
              <span> web applications.</span>
            </h1>
            <p className="hero-copy">
              I am <strong>Kiran Madhukar Pawar</strong>, a Laravel Backend Developer with
              <strong> 5+ years of experience</strong> in PHP, Laravel, MySQL, REST APIs and backend optimization.
              I have worked on a large-scale government application and I am also expanding my full stack skills through React.js, Node.js and MongoDB.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="/Pawar_Kiran_Madhukar_Resume.pdf" download>
                Download Resume <ArrowDownToLine size={18} />
              </a>
              <a className="secondary-btn" href="#projects">
                View Projects <ArrowRight size={18} />
              </a>
              <a className="text-btn" href="#contact">Contact Me</a>
            </div>

            <div className="contact-row">
              <a href="mailto:pawark485@gmail.com"><Mail size={15} /> pawark485@gmail.com</a>
              <a href="tel:+917020471054"><Phone size={15} /> +91 7020471054</a>
              <a href="https://linkedin.com/in/kiran-pawar-8b5401184" target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            className="code-window glass"
            initial={{ opacity: 0, scale: 0.94, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            <div className="window-bar">
              <div><i /><i /><i /></div>
              <span>DeveloperProfile.php</span>
            </div>
            <pre>{`<?php

class DeveloperProfile
{
    public string $name = "Kiran Pawar";
    public string $role = "Laravel Backend Developer";
    public string $experience = "5+ Years";

    public array $coreSkills = [
        "Laravel MVC",
        "REST APIs",
        "MySQL Optimization",
        "Eloquent ORM",
        "RBAC",
        "Production Support"
    ];

    public array $learning = [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB"
    ];
}`}</pre>
          </motion.div>
        </section>

        <section className="stats container">
          <div><strong>5+</strong><span>Years Experience</span></div>
          <div><strong>1</strong><span>Government Project</span></div>
          <div><strong>3</strong><span>React Projects</span></div>
          <div><strong>5+</strong><span>Years Laravel</span></div>
        </section>

        <section id="about" className="section container">
          <SectionHeading
            eyebrow="01 · About Me"
            title="Backend experience with a modern full stack learning path."
            text="My core strength is Laravel backend development, while React and Node.js demonstrate my continuous learning and ability to grow into modern full stack roles."
          />

          <div className="about-grid">
            <article className="about-card glass">
              <h3>Professional Summary</h3>
              <p>
                Backend Developer with 5+ years of experience in designing, developing and maintaining enterprise web applications using Laravel, PHP and MySQL.
              </p>
              <p>
                Experienced in scalable REST APIs, secure backend systems, Eloquent ORM, query optimization, authentication and production support for a major government platform.
              </p>
            </article>

            <article className="highlights-card glass">
              {[
                "5+ Years of Experience",
                "Laravel & PHP",
                "MySQL & REST APIs",
                "Government Project — NSFAS South Africa",
                "Performance Optimization",
                "Currently Learning React.js & Node.js",
              ].map((item) => <div key={item}>✓ {item}</div>)}
            </article>
          </div>
        </section>

        <section id="skills" className="section container">
          <SectionHeading
            eyebrow="02 · Technical Skills"
            title="Strong Laravel backend expertise with growing frontend skills."
          />

          <div className="skill-grid">
            {skillGroups.map(({ title, icon: Icon, skills }, index) => (
              <motion.article
                className="skill-card glass"
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="skill-title"><Icon size={21} /><h3>{title}</h3></div>
                <div className="tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            ))}
          </div>

          <article className="laravel-expertise glass">
            <div>
              <p className="eyebrow">Laravel Expertise</p>
              <h3>Production-ready backend development skills.</h3>
            </div>
            <div className="tags large">
              {laravelSkills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </article>
        </section>

        <section id="projects" className="section container">
          <SectionHeading
            eyebrow="03 · Featured Projects"
            title="Enterprise Laravel experience and practical React projects."
          />

          <div className="projects-list">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card glass ${project.featured ? "featured" : ""}`}
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <ul>
                  {project.highlights.map((item) => <li key={item}>✓ {item}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section container">
          <SectionHeading
            eyebrow="04 · Experience"
            title="Professional experience across Laravel and PHP development."
          />

          <div className="timeline">
            <article>
              <div className="timeline-meta">
                <span>June 2021 — Present</span>
                <small>Bangalore</small>
              </div>
             <div className="timeline-card glass">
                <p className="eyebrow">Mayura Consultancy Services · June 2021 – Present</p>

                <h3>Full Stack Web Developer</h3>

                <strong>Primary Role: Laravel Backend Developer</strong>

                <h4>NSFAS Student Accommodation Management System</h4>

                <p className="project-meta">
                  South Africa Government Project · Client: National Student Financial Aid Scheme (NSFAS)
                </p>

                <p>
                  Working on a large-scale government application that digitizes student
                  accommodation management for students, accommodation providers, and
                  educational institutions.
                </p>

                <h4>My Contributions</h4>

                <ul>
                  <li>
                    Developed and maintained backend modules using Laravel and PHP.
                  </li>
                  <li>
                    Developed RESTful APIs for frontend and third-party integrations.
                  </li>
                  <li>
                    Optimized MySQL queries and resolved N+1 query issues using Eloquent
                    eager loading.
                  </li>
                  <li>
                    Implemented CRUD modules, validation, RBAC, pagination, and database
                    relationships.
                  </li>
                  <li>
                    Fixed production issues and supported ongoing application maintenance.
                  </li>
                  <li>
                    Tested APIs using Postman and managed source code using Git.
                  </li>
                  <li>
                    Collaborated with Business Analysts, QA Engineers, and frontend
                    developers.
                  </li>
                </ul>

                <h4>Key Impact</h4>

                <p>
                  Improved backend performance and scalability through SQL query
                  optimization, eager loading, pagination, and legacy code refactoring.
                </p>

                <div className="tags">
                  {[
                    "PHP",
                    "Laravel",
                    "MySQL",
                    "REST APIs",
                    "Eloquent ORM",
                    "RBAC",
                    "JavaScript",
                    "jQuery",
                    "HTML5",
                    "CSS3",
                    "Bootstrap",
                    "Git",
                    "Postman"
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>

            <article>
              <div className="timeline-meta">
                <span>June 2020 — May 2021</span>
                <small>Nashik</small>
              </div>
              <div className="timeline-card glass">
                <p className="eyebrow">Seed Infotech</p>
                <h3>Full Stack Web Developer</h3>
                <p>
                  Developed PHP and CodeIgniter modules, CRUD functionality, validations, MySQL queries and responsive frontend features.
                </p>
                <div className="tags">
                  {["PHP", "CodeIgniter", "MySQL", "JavaScript", "jQuery", "Bootstrap"].map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="learning" className="section container">
          <SectionHeading
            eyebrow="05 · Learning Journey"
            title="Expanding from backend development into modern full stack technologies."
          />

          <div className="learning-grid">
            {journey.map(([title, text], index) => (
              <motion.article
                className="learning-card glass"
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="section container">
          <SectionHeading eyebrow="06 · Education" title="Academic foundation and professional certification." />
          <div className="education-grid">
            <article className="education-card glass">
              <GraduationCap size={24} />
              <span>2016 — 2019</span>
              <h3>Bachelor of Engineering</h3>
              <p>Information Technology</p>
              <small>Savitribai Phule Pune University</small>
            </article>
            <article className="education-card glass">
              <GraduationCap size={24} />
              <span>2012 — 2015</span>
              <h3>Diploma in Computer Engineering</h3>
              <p>MSBTE</p>
            </article>
            <article className="education-card glass">
              <BriefcaseBusiness size={24} />
              <span>Certification</span>
              <h3>Full Stack Web Development</h3>
              <p>Seed Infotech</p>
              <small>PHP · Laravel · CodeIgniter · JavaScript · Bootstrap</small>
            </article>
          </div>
        </section>

        <section id="contact" className="section container">
          <div className="contact-card glass">
            <div>
              <p className="eyebrow">07 · Contact</p>
              <h2>Let’s build reliable and scalable applications.</h2>
              <p>
                Open to Laravel Backend Developer, PHP Developer and suitable Full Stack opportunities.
              </p>
            </div>

            <div className="contact-actions">
              <a className="primary-btn" href="mailto:pawark485@gmail.com">
                Send Email <ArrowRight size={18} />
              </a>
              <a href="tel:+917020471054"><Phone size={17} /> +91 7020471054</a>
              <a href="mailto:pawark485@gmail.com"><Mail size={17} /> pawark485@gmail.com</a>
              <a href="https://www.linkedin.com/in/kiran-pawar-8b5401184" target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn Profile
              </a>
              <a href="https://github.com/Kiranpawar07/learning-projects" target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="container">
        <span>© 2026 Kiran Madhukar Pawar</span>
        <span>Laravel Backend Developer · Pune, India</span>
      </footer>
    </div>
  );
}

export default App;
