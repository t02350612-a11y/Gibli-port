import { useState, useEffect } from "react";

const techStack = [
  { icon: "📊", name: "Power BI", color: "#f7b801" },
  { icon: "🔷", name: "DAX", color: "#ffc000" },
  { icon: "🟦", name: "SQL", color: "#336791" },
  { icon: "📈", name: "Excel", color: "#217346" },
  { icon: "🌍", name: "Trade Intel", color: "#4a7c59" },
  { icon: "📑", name: "Star Schema", color: "#8fbc8f" },
  { icon: "🎯", name: "KPI Models", color: "#b8d4e8" },
  { icon: "🔄", name: "Automation", color: "#d4c5e2" },
  { icon: "💼", name: "Pharma", color: "#e8c9a0" },
  { icon: "🗺️", name: "CIS Markets", color: "#f2c4ce" },
  { icon: "📊", name: "Dashboard Design", color: "#c5e0c5" },
  { icon: "🔢", name: "CAGR Modelling", color: "#b8d4e8" },
  { icon: "📉", name: "Pivot Tables", color: "#8fbc8f" },
  { icon: "🛠️", name: "XLOOKUP", color: "#e8c9a0" },
  { icon: "💾", name: "CRM Data", color: "#d4c5e2" },
  { icon: "🎨", name: "Chart.js", color: "#f0e6d3" },
];

const experiences = [
  {
    role: "BD Executive — Data & Analytics Focus",
    company: "West Coast Pharmaceutical",
    period: "AUG 2025 – APR 2026",
    points: [
      "Built Power BI dashboards and DAX-based KPI models analysing trade data, sales performance, and regional market trends",
      "EDA on 3 years of import/export records across 4 countries; identified CAGR trends for CIS market entry",
      "Automated manual Excel reporting — 40% reduction in reporting effort",
      "Led by senior management for data-driven strategic decisions across global markets",
    ],
  },
  {
    role: "MBA — International Business",
    company: "Silver Oak University, Ahmedabad",
    period: "2024 – 2026",
    points: [
      "Deep exposure to cross-market data analysis and BI reporting",
      "Strong focus on quantitative methods and international business strategy",
      "Achieved CGPA 8.8 with expertise in global markets and financial analysis",
      "Advanced Excel modelling and business intelligence practices",
    ],
  },
  {
    role: "BBA — Finance",
    company: "Khyati School of Business Administration",
    period: "2021 – 2024",
    points: [
      "Finance specialisation providing strong foundations in financial analysis",
      "Business operations and quantitative methods",
      "Strong analytical foundation for data-driven decision making",
    ],
  },
];

const projects = [
  {
    title: "Advance Pharma — Sales Analytics",
    desc: "End-to-end pharmaceutical sales intelligence — product-wise revenue, regional performance, and sales rep KPIs.",
    tags: ["Power BI", "DAX", "Star Schema"],
    emoji: "📊",
    color: "#8fbc8f",
  },
  {
    title: "International Trade Intelligence",
    desc: "3-year import/export analysis across CIS & Eastern European markets. Adopted by senior management.",
    tags: ["Power BI", "DAX", "Excel", "CIS Markets"],
    emoji: "🌍",
    color: "#b8d4e8",
  },
  {
    title: "Sales Performance Automation",
    desc: "Converted manual Excel reporting into live Power BI dashboard — 40% reduction in reporting time.",
    tags: ["Power BI", "Excel", "KPI Automation"],
    emoji: "⚡",
    color: "#e8c9a0",
  },
  {
    title: "Varanasi CRM Analytics",
    desc: "Web-based CRM dashboard for doctor-wise prescription analytics and chemist channel performance. 839+ records.",
    tags: ["HTML", "CSS", "Chart.js", "CRM Data"],
    emoji: "💊",
    color: "#d4c5e2",
  },
];

/* ─── FLOATING PARTICLE ────────────────────────── */
function Particle({ style }) {
  return (
    <div style={{
      position: "absolute",
      width: style.size,
      height: style.size,
      borderRadius: "50%",
      background: style.color,
      opacity: 0,
      animation: `floatUp ${style.duration}s ease-in-out ${style.delay}s infinite`,
      left: style.left,
      bottom: "0",
      pointerEvents: "none",
    }} />
  );
}

/* ─── FLOATING 3D KEY ────────────────────────────────── */
function Key3D({ tech, style, pressed }) {
  return (
    <div style={{
      position: "absolute",
      ...style,
      transition: "transform 0.15s ease, box-shadow 0.15s ease",
      transform: pressed
        ? `${style.transform || ""} translateY(4px) rotateX(5deg)`
        : `${style.transform || ""} translateY(0px)`,
      cursor: "default",
      userSelect: "none",
    }}>
      <div style={{
        width: "52px",
        height: "52px",
        borderRadius: "10px",
        background: pressed
          ? `linear-gradient(145deg, ${tech.color}40, ${tech.color}20)`
          : `linear-gradient(145deg, ${tech.color}30, ${tech.color}15)`,
        border: `1.5px solid ${tech.color}50`,
        boxShadow: pressed
          ? `0 2px 0 ${tech.color}40, inset 0 1px 0 rgba(255,255,255,0.2)`
          : `0 6px 0 ${tech.color}25, 0 8px 20px ${tech.color}15, inset 0 1px 0 rgba(255,255,255,0.2)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "2px",
        backdropFilter: "blur(4px)",
      }}>
        <span style={{ fontSize: "18px", lineHeight: 1 }}>{tech.icon}</span>
        <span style={{
          fontSize: "7px",
          color: "#4a7c59",
          fontFamily: "'Lora', serif",
          fontWeight: 600,
          letterSpacing: "0.05em",
          opacity: 0.85,
        }}>{tech.name.split(" ")[0]}</span>
      </div>
    </div>
  );
}

/* ─── FLOATING KEYBOARD ─────────────────────────────── */
function FloatingKeyboard({ pressedKey }) {
  const layout = [
    { tech: techStack[0],  top: "10%",  left: "15%", transform: "rotate(-8deg)" },
    { tech: techStack[1],  top: "5%",   left: "35%", transform: "rotate(3deg)" },
    { tech: techStack[2],  top: "15%",  left: "55%", transform: "rotate(-5deg)" },
    { tech: techStack[3],  top: "8%",   left: "72%", transform: "rotate(7deg)" },
    { tech: techStack[4],  top: "32%",  left: "8%",  transform: "rotate(5deg)" },
    { tech: techStack[5],  top: "28%",  left: "28%", transform: "rotate(-3deg)" },
    { tech: techStack[6],  top: "35%",  left: "48%", transform: "rotate(6deg)" },
    { tech: techStack[7],  top: "25%",  left: "65%", transform: "rotate(-4deg)" },
    { tech: techStack[8],  top: "22%",  left: "82%", transform: "rotate(8deg)" },
    { tech: techStack[9],  top: "55%",  left: "12%", transform: "rotate(-6deg)" },
    { tech: techStack[10], top: "50%",  left: "32%", transform: "rotate(4deg)" },
    { tech: techStack[11], top: "58%",  left: "52%", transform: "rotate(-7deg)" },
    { tech: techStack[12], top: "48%",  left: "70%", transform: "rotate(3deg)" },
    { tech: techStack[13], top: "72%",  left: "20%", transform: "rotate(-5deg)" },
    { tech: techStack[14], top: "68%",  left: "42%", transform: "rotate(6deg)" },
    { tech: techStack[15], top: "75%",  left: "62%", transform: "rotate(-3deg)" },
  ];

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100%",
      animation: "floatBoard 6s ease-in-out infinite",
    }}>
      {layout.map((item, i) => (
        <Key3D
          key={i}
          tech={item.tech}
          style={{ top: item.top, left: item.left, transform: item.transform }}
          pressed={pressedKey === item.tech.name.toLowerCase()}
        />
      ))}
    </div>
  );
}

/* ─── GHOST MASCOT ──────────────────────────────────── */
function GhibliGhost({ size = 60 }) {
  return (
    <div style={{
      width: size, height: size * 1.2,
      animation: "gentleBob 3s ease-in-out infinite",
      display: "inline-block",
    }}>
      <svg viewBox="0 0 60 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <ellipse cx="30" cy="36" rx="22" ry="28" fill="#ffffff" opacity="0.9" />
        <path d="M8 44 Q8 68 14 68 Q18 68 22 62 Q26 68 30 68 Q34 68 38 62 Q42 68 46 68 Q52 68 52 44" fill="#ffffff" opacity="0.9" />
        <circle cx="22" cy="32" r="4" fill="#4a7c59" />
        <circle cx="38" cy="32" r="4" fill="#4a7c59" />
        <circle cx="23.5" cy="30.5" r="1.5" fill="white" />
        <circle cx="39.5" cy="30.5" r="1.5" fill="white" />
        <path d="M25 40 Q30 44 35 40" stroke="#4a7c59" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

/* ─── SECTION LABEL ─────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <p style={{
      fontFamily: "'Lora', serif",
      fontSize: "0.8rem",
      letterSpacing: "0.28em",
      color: "#8fbc8f",
      textTransform: "uppercase",
      marginBottom: "0.6rem",
    }}>{children}</p>
  );
}

/* ─── HERO ──────────────────────────────────────────── */
function Hero({ pressedKey }) {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    size: `${Math.random() * 6 + 3}px`,
    color: ["#8fbc8f", "#b8d4e8", "#e8c9a0", "#d4c5e2", "#f0e6d3"][Math.floor(Math.random() * 5)],
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 8,
    left: `${Math.random() * 100}%`,
  }));

  return (
    <section style={{
      minHeight: "100vh",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "center",
      padding: "7rem 5vw 4rem",
      gap: "2rem",
      position: "relative",
      background: "linear-gradient(160deg, #f5f0e8 0%, #e8f4e8 40%, #e8eef7 100%)",
      overflow: "hidden",
    }}>
      {particles.map((p, i) => <Particle key={i} style={p} />)}

      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `radial-gradient(circle at 20% 30%, rgba(143,188,143,0.12) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(184,212,232,0.15) 0%, transparent 50%),
          radial-gradient(circle at 60% 20%, rgba(212,197,226,0.1) 0%, transparent 40%)`,
      }} />

      <div style={{ animation: "fadeSlideUp 1.2s ease both", position: "relative", zIndex: 2 }}>
        <SectionLabel>Data Analyst & BI Architect</SectionLabel>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2.8rem, 5.5vw, 4.8rem)",
          fontWeight: 700,
          lineHeight: 1.08,
          color: "#2d4a3e",
          marginBottom: "1.2rem",
        }}>
          VRAJ<br />
          <span style={{ color: "#6b8f71", fontStyle: "italic" }}>PATEL</span>
        </h1>
        <p style={{
          fontFamily: "'Lora', serif",
          fontSize: "1.05rem",
          color: "#7a6e5f",
          lineHeight: 1.8,
          maxWidth: "480px",
          marginBottom: "2rem",
        }}>
          Pharma data analyst turning complex datasets into boardroom decisions — 
          Power BI, DAX, and trade intelligence across global markets.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            onClick={() => document.getElementById("projects-section")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              padding: "0.85rem 2.2rem",
              background: "#4a7c59",
              color: "#f5f0e8",
              border: "none",
              borderRadius: "50px",
              fontFamily: "'Lora', serif",
              fontSize: "0.95rem",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(74,124,89,0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.target.style.transform = "translateY(0)"}
          >
            View My Work ✨
          </button>
          <a href="mailto:pvraj2792@gmail.com" style={{
            padding: "0.85rem 2.2rem",
            background: "transparent",
            color: "#4a7c59",
            border: "1.5px solid #8fbc8f",
            borderRadius: "50px",
            fontFamily: "'Lora', serif",
            fontSize: "0.95rem",
            cursor: "pointer",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            transition: "all 0.3s ease",
          }}
            onMouseEnter={e => { e.target.style.background = "#8fbc8f20"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.transform = "translateY(0)"; }}
          >
            Get in Touch 🍃
          </a>
        </div>
        <p style={{
          fontFamily: "'Lora', serif",
          fontSize: "0.8rem",
          color: "rgba(45,74,62,0.35)",
          marginTop: "1.5rem",
          letterSpacing: "0.1em",
        }}>Email: pvraj2792@gmail.com | Phone: +917211133010</p>
      </div>

      <div style={{
        position: "relative",
        height: "420px",
        animation: "fadeSlideUp 1.2s ease 0.2s both",
      }}>
        <FloatingKeyboard pressedKey={pressedKey} />
      </div>
    </section>
  );
}

/* ─── TECH STACK ────────────────────────────────────── */
function TechStackSection() {
  return (
    <section style={{
      padding: "5rem 5vw",
      borderTop: "1px solid rgba(143,188,143,0.2)",
      background: "#f8f4ec",
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
        <SectionLabel>Tools & Technologies</SectionLabel>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2rem, 4vw, 3rem)",
          color: "#2d4a3e",
          fontWeight: 700,
          marginBottom: "0.5rem",
        }}>Tech Stack</h2>
        <p style={{
          fontFamily: "'Lora', serif",
          color: "rgba(45,74,62,0.5)",
          fontSize: "0.9rem",
          marginBottom: "3rem",
          letterSpacing: "0.08em",
        }}>Power BI, DAX, SQL, Excel & more</p>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "center",
        }}>
          {techStack.map((tech, i) => (
            <div key={tech.name} style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.55rem 1.1rem",
              background: `${tech.color}18`,
              border: `1px solid ${tech.color}40`,
              borderRadius: "50px",
              animation: `fadeSlideUp 0.5s ease ${i * 0.05}s both`,
              transition: "all 0.25s ease",
              cursor: "default",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `${tech.color}28`;
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = `0 8px 20px ${tech.color}25`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = `${tech.color}18`;
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: "16px" }}>{tech.icon}</span>
              <span style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.85rem",
                color: "#4a7c59",
                fontWeight: 500,
              }}>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── EXPERIENCE ────────────────────────────────────── */
function ExperienceSection() {
  return (
    <section style={{
      padding: "5rem 5vw",
      borderTop: "1px solid rgba(143,188,143,0.2)",
      background: "linear-gradient(160deg, #e8eef7 0%, #e8f4e8 100%)",
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <SectionLabel>Work History</SectionLabel>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#2d4a3e",
            fontWeight: 700,
          }}>Experience & Education</h2>
        </div>
        {experiences.map((exp, i) => (
          <div key={i} style={{
            display: "grid",
            gridTemplateColumns: "200px 1fr",
            gap: "2rem",
            marginBottom: "3rem",
            paddingBottom: "3rem",
            borderBottom: i < experiences.length - 1 ? "1px solid rgba(143,188,143,0.15)" : "none",
            animation: `fadeSlideUp 0.7s ease ${i * 0.15}s both`,
          }}>
            <div>
              <p style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.8rem",
                color: "rgba(45,74,62,0.4)",
                marginBottom: "0.4rem",
                letterSpacing: "0.05em",
              }}>{exp.period}</p>
              <p style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.9rem",
                color: "#8fbc8f",
                fontWeight: 500,
              }}>{exp.company}</p>
            </div>
            <div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.2rem",
                color: "#2d4a3e",
                fontWeight: 600,
                marginBottom: "0.9rem",
              }}>{exp.role}</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {exp.points.map((pt, j) => (
                  <li key={j} style={{
                    fontFamily: "'Lora', serif",
                    fontSize: "0.92rem",
                    color: "#7a6e5f",
                    lineHeight: 1.7,
                    marginBottom: "0.5rem",
                    paddingLeft: "1.2rem",
                    position: "relative",
                  }}>
                    <span style={{
                      position: "absolute", left: 0,
                      color: "#8fbc8f",
                    }}>·</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── PROJECTS ──────────────────────────────────────── */
function ProjectsSection() {
  const [hovered, setHovered] = useState(null);
  return (
    <section id="projects-section" style={{
      padding: "5rem 5vw",
      borderTop: "1px solid rgba(143,188,143,0.2)",
      background: "#f8f4ec",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "3.5rem",
          flexDirection: "column",
          textAlign: "center",
        }}>
          <GhibliGhost size={55} />
          <SectionLabel>Selected Work</SectionLabel>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#2d4a3e",
            fontWeight: 700,
          }}>Projects</h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}>
          {projects.map((p, i) => (
            <div key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: "#fff",
                border: `1.5px solid ${hovered === i ? p.color : "rgba(143,188,143,0.2)"}`,
                borderRadius: "20px",
                padding: "1.75rem",
                cursor: "pointer",
                transform: hovered === i ? "translateY(-6px)" : "translateY(0)",
                boxShadow: hovered === i ? `0 20px 50px ${p.color}40` : "0 4px 20px rgba(0,0,0,0.05)",
                transition: "all 0.35s ease",
                animation: `fadeSlideUp 0.6s ease ${i * 0.1}s both`,
              }}>
              <div style={{
                width: "52px", height: "52px",
                borderRadius: "14px",
                background: `${p.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "24px",
                marginBottom: "1.1rem",
              }}>{p.emoji}</div>

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.15rem",
                color: "#2d4a3e",
                fontWeight: 600,
                marginBottom: "0.6rem",
              }}>{p.title}</h3>

              <p style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.88rem",
                color: "#7a6e5f",
                lineHeight: 1.7,
                marginBottom: "1.1rem",
              }}>{p.desc}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    padding: "0.2rem 0.65rem",
                    background: `${p.color}25`,
                    color: p.color,
                    borderRadius: "20px",
                    fontSize: "0.72rem",
                    fontFamily: "'Lora', serif",
                  }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ───────────────────────────────────────── */
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <section style={{
      padding: "5rem 5vw 6rem",
      borderTop: "1px solid rgba(143,188,143,0.2)",
      background: "linear-gradient(160deg, #e8eef7 0%, #e8f4e8 100%)",
    }}>
      <div style={{
        maxWidth: "900px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "4rem", alignItems: "start",
      }}>
        <div>
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#2d4a3e", fontWeight: 700,
            marginBottom: "1rem", lineHeight: 1.15,
          }}>Let's connect</h2>
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.95rem",
            color: "#7a6e5f",
            lineHeight: 1.8, marginBottom: "2rem",
          }}>
            Open for data analytics projects, consultancy, and collaborations. 
            Let's turn data into insights together.
          </p>
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.88rem",
            color: "#8fbc8f",
            marginBottom: "0.5rem",
          }}>📧 pvraj2792@gmail.com</p>
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.88rem",
            color: "#8fbc8f",
            marginBottom: "1.5rem",
          }}>☎️ +917211133010</p>
          <div style={{ display: "flex", gap: "1.2rem", marginTop: "1.5rem" }}>
            {[
              { name: "LinkedIn", url: "https://linkedin.com/in/vraj-patel-868380239" },
              { name: "Email", url: "mailto:pvraj2792@gmail.com" },
            ].map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.82rem",
                color: "rgba(45,74,62,0.4)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.target.style.color = "#8fbc8f"}
                onMouseLeave={e => e.target.style.color = "rgba(45,74,62,0.4)"}
              >{s.name}</a>
            ))}
          </div>
        </div>

        <div>
          {sent ? (
            <div style={{
              textAlign: "center", padding: "3rem 2rem",
              background: "rgba(143,188,143,0.1)",
              border: "1.5px solid rgba(143,188,143,0.3)",
              borderRadius: "16px",
              animation: "fadeSlideUp 0.5s ease both",
            }}>
              <GhibliGhost size={50} />
              <p style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.3rem", color: "#2d4a3e",
                marginTop: "1rem", marginBottom: "0.5rem",
              }}>Message sent! 🌸</p>
              <p style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.88rem",
                color: "rgba(45,74,62,0.5)",
              }}>I'll get back to you soon ✨</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { label: "Name", key: "name", type: "text", placeholder: "Your name" },
                { label: "Email Address", key: "email", type: "email", placeholder: "you@example.com" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{
                    display: "block",
                    fontFamily: "'Lora', serif",
                    fontSize: "0.8rem",
                    color: "rgba(45,74,62,0.5)",
                    marginBottom: "0.4rem",
                    letterSpacing: "0.05em",
                  }}>{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    style={{
                      width: "100%",
                      padding: "0.7rem 1rem",
                      background: "rgba(255,255,255,0.7)",
                      border: "1px solid rgba(143,188,143,0.25)",
                      borderRadius: "10px",
                      color: "#2d4a3e",
                      fontFamily: "'Lora', serif",
                      fontSize: "0.9rem",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={e => e.target.style.borderColor = "rgba(143,188,143,0.6)"}
                    onBlur={e => e.target.style.borderColor = "rgba(143,188,143,0.25)"}
                  />
                </div>
              ))}
              <div>
                <label style={{
                  display: "block",
                  fontFamily: "'Lora', serif",
                  fontSize: "0.8rem",
                  color: "rgba(45,74,62,0.5)",
                  marginBottom: "0.4rem",
                  letterSpacing: "0.05em",
                }}>Message</label>
                <textarea
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  style={{
                    width: "100%",
                    padding: "0.7rem 1rem",
                    background: "rgba(255,255,255,0.7)",
                    border: "1px solid rgba(143,188,143,0.25)",
                    borderRadius: "10px",
                    color: "#2d4a3e",
                    fontFamily: "'Lora', serif",
                    fontSize: "0.9rem",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(143,188,143,0.6)"}
                  onBlur={e => e.target.style.borderColor = "rgba(143,188,143,0.25)"}
                />
              </div>
              <button
                onClick={() => { if (form.name && form.email) setSent(true); }}
                style={{
                  padding: "0.85rem",
                  background: "#4a7c59",
                  color: "#f5f0e8",
                  border: "none",
                  borderRadius: "10px",
                  fontFamily: "'Lora', serif",
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 20px rgba(74,124,89,0.3)",
                }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 28px rgba(74,124,89,0.4)"; }}
                onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 20px rgba(74,124,89,0.3)"; }}
              >
                Send Message →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── MAIN APP ──────────────────────────────────────── */
export default function VrajGhibliPortfolio() {
  const [pressedKey, setPressedKey] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key.toLowerCase();
      const found = techStack.find(t => t.name.toLowerCase().startsWith(key));
      if (found) {
        setPressedKey(found.name.toLowerCase());
        setTimeout(() => setPressedKey(null), 300);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const navLinks = ["home", "stack", "experience", "projects", "contact"];
  const sectionIds = {
    home: "hero-section",
    stack: "stack-section",
    experience: "exp-section",
    projects: "projects-section",
    contact: "contact-section",
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: #f5f0e8;
          min-height: 100vh;
          color: #2d4a3e;
        }
        input::placeholder, textarea::placeholder { color: rgba(45,74,62,0.25); }
        @keyframes floatUp {
          0%   { transform: translateY(0) scale(1); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(-100vh) scale(0.4); opacity: 0; }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentleBob {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes floatBoard {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33%       { transform: translateY(-10px) rotate(0.5deg); }
          66%       { transform: translateY(-5px) rotate(-0.3deg); }
        }
        @media (max-width: 700px) {
          section { padding-left: 1.2rem !important; padding-right: 1.2rem !important; }
          section > div { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: "1.1rem 5vw",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "rgba(245, 240, 232, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(143,188,143,0.2)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "20px" }}>📊</span>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.05rem", color: "#4a7c59", fontWeight: 600,
          }}>Vraj Patel</span>
        </div>
        <div style={{ display: "flex", gap: "1.8rem" }}>
          {navLinks.map(link => (
            <button key={link}
              onClick={() => scrollTo(sectionIds[link])}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Lora', serif",
                fontSize: "0.88rem",
                color: activeSection === sectionIds[link] ? "#4a7c59" : "#7a6e5f",
                textTransform: "capitalize",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
                borderBottom: activeSection === sectionIds[link] ? "1px solid #8fbc8f" : "1px solid transparent",
                paddingBottom: "2px",
              }}
              onMouseEnter={e => e.target.style.color = "#4a7c59"}
              onMouseLeave={e => e.target.style.color = activeSection === sectionIds[link] ? "#4a7c59" : "#7a6e5f"}
            >{link}</button>
          ))}
        </div>
      </nav>

      <div style={{ position: "relative", zIndex: 1, paddingTop: "60px" }}>
        <div id="hero-section"><Hero pressedKey={pressedKey} /></div>
        <div id="stack-section"><TechStackSection /></div>
        <div id="exp-section"><ExperienceSection /></div>
        <div id="projects-section"><ProjectsSection /></div>
        <div id="contact-section"><ContactSection /></div>
      </div>

      <footer style={{
        position: "relative", zIndex: 1,
        padding: "1.5rem",
        textAlign: "center",
        borderTop: "1px solid rgba(143,188,143,0.2)",
        fontFamily: "'Lora', serif",
        fontSize: "0.8rem",
        color: "rgba(45,74,62,0.25)",
        background: "#f8f4ec",
      }}>
        Crafted with 📊 and Ghibli magic · Vraj Patel © 2026
      </footer>
    </>
  );
}
