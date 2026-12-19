import React, { useEffect, useState } from "react";
import cv from "./assets/MD_Sultan_Parvez.pdf";
import "./portfolio.css";

const github = "https://github.com/sultanparvez";
const linkedin = "https://www.linkedin.com/in/sultanparvez/";
const sections = ["Research", "Projects", "Experience", "Education", "Writing", "Contact"];
const paths = {
  about: "about",
  portfolios: "projects",
  resume: "experience",
  blogs: "writing",
  contact: "contact",
  research: "research",
  lab: "lab",
};

// Clifford rotations keep this initial state on the six cardinal axes.
const gates = {
  H: ([x, y, z]) => [z, -y, x],
  X: ([x, y, z]) => [x, -y, -z],
  Y: ([x, y, z]) => [-x, y, -z],
  Z: ([x, y, z]) => [-x, -y, z],
  S: ([x, y, z]) => [-y, x, z],
};
const hints = {
  H: "Hadamard",
  X: "Pauli X",
  Y: "Pauli Y",
  Z: "Pauli Z",
  S: "Phase",
};
function Qubit() {
  const [v, setV] = useState([1, 0, 0]);
  const [note, setNote] = useState("Try H to turn |+⟩ into |0⟩.");
  const [x, y, z] = v;
  const state = z
    ? z > 0
      ? "0"
      : "1"
    : x
      ? x > 0
        ? "+"
        : "−"
      : y > 0
        ? "+i"
        : "−i";
  const p = (1 + z) / 2;
  const u = 121 * x + 75 * y,
    w = 29 * x - 47 * y - 131 * z;
  function measure() {
    const zero = Math.random() < p;
    setV([0, 0, zero ? 1 : -1]);
    setNote("Measured " + (zero ? "0" : "1") + " in the Z basis.");
  }
  return (
    <section id="lab" aria-label="Interactive Bloch sphere">
      <div className="labtop mono">
        <span>Single qubit</span>
        <strong aria-live="polite">|{state}⟩</strong>
      </div>
      <svg
        viewBox="-205 -165 410 330"
        role="img"
        aria-label={"Bloch vector for |" + state + "⟩"}
      >
        <defs>
          <radialGradient id="glass" cx=".28" cy=".23" r=".83">
            <stop stopColor="white" stopOpacity=".5" />
            <stop offset="1" stopColor="#5185a6" stopOpacity=".22" />
          </radialGradient>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth=".75">
          <circle r="142" fill="url(#glass)" opacity=".8" />
          <g opacity=".23">
            {Array.from({ length: 18 }, (_, i) => {
              const a = (i * Math.PI) / 18;
              return (
                <circle
                  key={i}
                  r="142"
                  transform={
                    "matrix(" +
                    [Math.cos(a), 0.39 * Math.sin(a), 0, 0.92, 0, 0].join(" ") +
                    ")"
                  }
                />
              );
            })}
            {Array.from({ length: 17 }, (_, i) => {
              const t = ((i + 1) * Math.PI) / 18;
              return (
                <ellipse
                  key={i}
                  cy={131 * Math.cos(t)}
                  rx={142 * Math.sin(t)}
                  ry={55 * Math.sin(t)}
                />
              );
            })}
          </g>
          <ellipse rx="142" ry="55" />
          <path
            strokeDasharray="4 4"
            d="M0 -153V153M-154 -37L154 37M-100 63L100 -63"
          />
        </g>
        <g fill="currentColor" fontFamily="monospace" fontSize="13">
          <text x="7" y="-149">
            z
          </text>
          <text x="159" y="43">
            x
          </text>
          <text x="104" y="-66">
            y
          </text>
        </g>
        <path d={"M0 0 L" + u + " " + w} stroke="var(--hot)" strokeWidth="3" />
        <circle r="4" fill="currentColor" />
        <circle cx={u} cy={w} r="14" fill="var(--hot)" opacity=".22" />
        <circle cx={u} cy={w} r="7" fill="var(--hot)" />
      </svg>
      <div className="mono probs">
        <span>P(0) {100 * p}%</span>
        <span>P(1) {100 * (1 - p)}%</span>
      </div>
      <div className="controls">
        {Object.keys(gates).map((k) => (
          <button
            key={k}
            title={hints[k]}
            onClick={() => {
              setV(gates[k](v));
              setNote(hints[k] + " applied.");
            }}
          >
            {k}
          </button>
        ))}
        <button onClick={measure}>Measure</button>
        <button
          onClick={() => {
            setV([1, 0, 0]);
            setNote("Reset to |+⟩.");
          }}
        >
          Reset
        </button>
      </div>
      <small role="status">{note}</small>
    </section>
  );
}

const courseProjects = [
  {
    course: "ATPL · University of Copenhagen",
    title: "HZX: Quantum circuit optimization with ZX-calculus",
    description:
      "Our team extended the HQC framework in Haskell with HZX, a prototype that converts Clifford circuits into ZX diagrams, simplifies them using a small set of rewrite rules and extracts equivalent circuits.",
    url: "https://github.com/jens270996/atpl25-pub",
  },
  {
    detail:
      "To guide each agent’s search, our heuristic combines estimated walking distances with the number of pushes or pulls needed to move boxes to their goals. It computes box distances by running breadth-first search backwards from each goal. When each box has a unique matching goal, dynamic programming compares delivery orders to estimate the least remaining cost.",
    course: "AI & MAS · Technical University of Denmark",
    title: "Multi-agent planning with conflict-based search",
    description:
      "The teaching team provided the server, the Hospital domain and the starter code. I developed most of our team’s extensions to the Python search client, which uses conflict-based search to coordinate agents.",
  },
  {
    course: "NLP · University of Copenhagen",
    title: "Reliable multilingual question answering",
    description:
      "Our team studied how models answer Arabic, Korean and Telugu questions using English passages. I implemented an XLM-R token classifier to extract answers and tested it with the questions removed. In that validation run, answer-token micro-F1 fell from 41.44 to 4.14.",
  },
];

const work = [
  [
    "Accident prevention model",
    "A Raspberry Pi project exploring how computer vision can warn a driver of danger.",
    "Accident-Prevention-Model",
  ],
  [
    "Checkout automation",
    "An end-to-end Cypress test suite that checks cart changes, shipping details and checkout.",
    "UI-Automation-Cypress-POM",
  ],
  [
    "Souvenirs",
    "A web app for sharing memories, with separate UI and API test suites.",
    "souvenir-memoir",
  ],
];
const archive = [
  [
    "Automation",
    "UI Automation - Selenium Pytest",
    "UI-Automation-Selenium-Pytest",
  ],
  ["Automation", "UI Automation - Selenium", "UI-Automation-Selenium"],
  [
    "Automation",
    "UI Automation - Cucumber Framework",
    "UI-Automation-Cypress-Advanced",
  ],
  [
    "Automation",
    "UI Automation - Selenium Python",
    "UI-Automation-Selenium-Python",
  ],
  ["React", "Ice Breaking", "ice-breaking"],
  ["MERN", "Restaurant Reviews", "restaurant-reviews"],
  ["MERN", "Task Tracker", "Task-Tracker"],
  ["Android Development", "Prayer Time Notification", "PrayerTimeNotification"],
  ["Django", "Personal Portfolio", "personal_portfolio"],
  ["IOT", "Weather Station", "Weather-Station"],
  ["Automation", "API Automation testing", "souvenir-memoirs-api-testing"],
  ["Automation", "E-commerce Automation", "e_commerce_automation"],
  ["Automation", "Souvenirs UI Automation", "souvenir-memoir-ui-automation"],
  ["Automation", "Task Tracker Automation", "Test-Tracker-Automation"],
  [
    "Automation",
    "UI Automation - Robot Framework",
    "UI-Automation-Robot-framework",
  ],
];
function App() {
  const [dark, toggle] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });
  const [open, menu] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* Storage is optional. */
    }
  }, [dark]);
  useEffect(() => {
    const target =
      window.location.hash.slice(1) ||
      paths[window.location.pathname.split("/")[1]];
    if (target) document.getElementById(target)?.scrollIntoView();
  }, []);
  return (
    <>
      <header id="top">
        <a href="#top" className="brand" aria-label="Sultan Parvez home">
          <i />
          SP
        </a>
        <nav className={open ? "show" : ""}>
          {sections.map((s) => (
            <a key={s} onClick={() => menu(false)} href={"#" + s.toLowerCase()}>
              {s}
            </a>
          ))}
        </nav>
        <button
          className="theme"
          aria-label="Toggle dark mode"
          aria-pressed={dark}
          onClick={() => toggle(!dark)}
        >
          {dark ? "☼" : "◐"}
        </button>
        <button
          className="menu"
          aria-expanded={open}
          onClick={() => menu(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <main>
        <div className="hero">
          <div id="about">
            <div className="mono location">Copenhagen, Denmark</div>
            <h1>Sultan Parvez</h1>
            <h2>
              Quantum computing &amp;
              <br />
              software engineering
            </h2>
            <p>
              I'm an MSc student in Quantum Information Science at the
              University of Copenhagen. After four years in software quality
              engineering, I'm exploring how to write and test programs that
              combine classical and quantum computation.
            </p>
            <div className="actions">
              <a className="primary" href="#research">
                Explore my work ↓
              </a>
              <a href={cv}>View CV ↗︎</a>
              <a href={github}>GitHub ↗︎</a>
            </div>
          </div>
          <Qubit />
        </div>
        <section id="research" className="block">
          <h2>Research</h2>
          <div>
            <article>
              <div className="mono">
                Upcoming project · University of Copenhagen
              </div>
              <h3>Hybrid quantum programming</h3>
              <p>
                How should a program decide what to do after measuring a qubit?
                I plan to explore this question by building a small interpreter
                in Haskell that connects measurement outcomes to classical
                control flow.
              </p>
            </article>
            <article>
              <div className="mono">Upcoming MSc thesis · University of Copenhagen</div>
              <h3>Semantic-Preserving Optimization of Hybrid Classical–Quantum Programming</h3>
            </article>
            <article>
              <div className="mono">BSc thesis · BRAC University</div>
              <h3>Reinforcement learning in finance</h3>
              <p>
                My team explored how a reinforcement learning agent could learn
                trading decisions in a simulated stock market.
              </p>
            </article>
          </div>
        </section>
        <section id="projects" className="block">
          <h2>Projects</h2>
          <div>
            {courseProjects.map(({ course, title, description, detail, url }) => (
              <article key={course}>
                <div className="mono">{course}</div>
                <h3>{url ? <a href={url}>{title} ↗︎</a> : title}</h3>
                <p>{description}</p>
                {detail && <p>{detail}</p>}
              </article>
            ))}
            {work.map(([name, description, repo]) => (
              <article key={repo}>
                <h3>
                  <a href={github + "/" + repo}>{name} ↗︎</a>
                </h3>
                <p>{description}</p>
              </article>
            ))}
            <details>
              <summary>More projects</summary>
              {archive.map(([category, name, repo]) => (
                <p key={repo}>
                  <a href={github + "/" + repo}>{name} ↗︎</a> · {category}
                </p>
              ))}
            </details>
            <a href={github + "?tab=repositories"}>Browse all repositories ↗︎</a>
          </div>
        </section>
        <section id="experience" className="block">
          <h2>Experience</h2>
          <div>
            <article>
              <div className="mono">Feb 2021 – Aug 2025 · Dhaka, Bangladesh</div>
              <h3>Dynamic Solution Innovators (DSi)</h3>
              <p>
                As a software quality assurance engineer and QA coach, I built
                automated UI and API tests, integrated them into CI/CD pipelines
                and mentored colleagues in test design and automation. I worked with
                Cypress, Selenium, Appium and Robot Framework.
              </p>
            </article>
            <article>
              <div className="mono">Oct 2024 – Aug 2025 · DSi client · Remote</div>
              <h3>Black Duck · QA Automation Engineer</h3>
              <p>
                I developed and maintained end-to-end
                and API tests for enterprise software. I worked with DevOps teams
                on pipeline integration.
              </p>
            </article>
            <article>
              <div className="mono">Aug 2023 – Sep 2024 · DSi client · Remote</div>
              <h3>Synopsys · QA Automation Engineer</h3>
              <p>
                I expanded automated test coverage
                for compliance software, identified defects and verified fixes
                across build, test and deployment environments.
              </p>
            </article>
            <a href={cv}>Full CV ↗︎</a>
          </div>
        </section>
        <section id="education" className="block">
          <h2>Education</h2>
          <div>
            <article>
              <div className="mono">
                Sep 2025 – Present · University of Copenhagen
              </div>
              <h3>MSc in Quantum Information Science</h3>
              <p>
                Quantum algorithms, quantum information theory, functional
                programming in Haskell and natural language processing.
              </p>
            </article>
            <article>
              <div className="mono">Jan 2016 – Oct 2020 · BRAC University</div>
              <h3>BSc in Computer Science and Engineering</h3>
            </article>
          </div>
        </section>
        <section id="writing" className="block">
          <h2>Writing</h2>
          <div>
            <article>
              <h3>
                <a href="https://dev.to/sultanparvez/getting-started-with-cypress-4p05">
                  Getting started with Cypress ↗︎
                </a>
              </h3>
            </article>
            <article>
              <h3>
                <a href="https://dev.to/sultanparvez/selector-strategies-3bce">
                  Selector strategies ↗︎
                </a>
              </h3>
            </article>
          </div>
        </section>
      </main>
      <footer id="contact" className="block">
        <h2>Contact</h2>
        <div>
          <h3>
            <a href="mailto:sultanparvez77.sp@gmail.com">
              sultanparvez77.sp@gmail.com
            </a>
          </h3>
          <div className="actions">
            <a href={linkedin}>LinkedIn ↗︎</a>
            <a href={github}>GitHub ↗︎</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
export default App;
