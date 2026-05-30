import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const SYLLABUS = {
  "8th": {
    Science: ["Force & Pressure", "Friction", "Sound", "Chemical Effects", "Stars & Solar System", "Light"],
    Maths: ["Rational Numbers", "Linear Equations", "Quadrilaterals", "Data Handling", "Squares & Roots", "Cubes & Roots"],
    "Social Science": ["Resources", "Land, Soil, Water", "Agriculture", "Minerals & Power", "Manufacturing", "Civics"],
    English: ["Prose", "Poetry", "Grammar", "Writing Skills"],
  },
  "9th": {
    Science: ["Matter", "Atoms & Molecules", "Force & Laws", "Gravitation", "Work & Energy", "Sound", "Living World"],
    Maths: ["Number Systems", "Polynomials", "Coordinate Geometry", "Lines & Angles", "Triangles", "Statistics"],
    "Social Science": ["French Revolution", "Socialism", "Climate", "Forest Society", "Food Security", "Electoral Politics"],
    English: ["Literature", "Grammar", "Writing", "Comprehension"],
  },
  "10th": {
    Science: ["Chemical Reactions", "Acids & Bases", "Metals & Nonmetals", "Carbon Compounds", "Life Processes", "Control & Coordination", "Light", "Electricity", "Magnetism"],
    Maths: ["Real Numbers", "Polynomials", "Pair of Linear Equations", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Trigonometry", "Statistics", "Probability"],
    "Social Science": ["Development", "Sectors of Economy", "Money & Credit", "Power Sharing", "Federalism", "Resources & Development"],
    English: ["Literature", "Grammar", "Writing", "Comprehension"],
  },
  "11th Science": {
    Physics: ["Measurements", "Scalars & Vectors", "Motion", "Laws of Motion", "Gravitation", "Mechanical Properties", "Thermal Properties", "Thermodynamics", "Kinetic Theory", "Oscillations", "Waves"],
    Chemistry: ["Atomic Structure", "Periodic Table", "Chemical Bonding", "States of Matter", "Thermodynamics", "Equilibrium", "Redox Reactions", "Organic Chemistry Basics"],
    Maths: ["Sets", "Relations & Functions", "Trigonometry", "Complex Numbers", "Quadratic Equations", "Permutations", "Binomial Theorem", "Sequences", "Straight Lines", "Conic Sections", "Limits & Derivatives", "Statistics", "Probability"],
    Biology: ["Living World", "Biological Classification", "Plant Kingdom", "Animal Kingdom", "Cell", "Cell Division", "Transport in Plants", "Photosynthesis", "Respiration", "Mineral Nutrition"],
  },
  "12th Science": {
    Physics: ["Electrostatics", "Current Electricity", "Magnetism", "EMI & Alternating Currents", "Electromagnetic Waves", "Ray Optics", "Wave Optics", "Dual Nature", "Atoms & Nuclei", "Semiconductors", "Communication Systems"],
    Chemistry: ["Solid State", "Solutions", "Electrochemistry", "Chemical Kinetics", "Surface Chemistry", "Isolation of Elements", "Coordination Compounds", "Haloalkanes", "Alcohols & Phenols", "Aldehydes & Ketones", "Biomolecules", "Polymers"],
    Maths: ["Relations & Functions", "Inverse Trigonometry", "Matrices", "Determinants", "Continuity & Differentiability", "Applications of Derivatives", "Integrals", "Applications of Integrals", "Differential Equations", "Vectors", "3D Geometry", "Linear Programming", "Probability"],
    Biology: ["Reproduction in Plants", "Reproduction in Animals", "Genetics", "Evolution", "Human Health", "Biotechnology", "Organisms & Population", "Ecosystem", "Biodiversity", "Environmental Issues"],
  },
};

const FORMULAS = {
  Physics: [
    { name: "Newton's 2nd Law", formula: "F = ma", meaning: "Force equals mass times acceleration", variables: "F = Force (N), m = Mass (kg), a = Acceleration (m/s²)", example: "If mass = 5kg, a = 3m/s², F = 15N" },
    { name: "Ohm's Law", formula: "V = IR", meaning: "Voltage equals Current times Resistance", variables: "V = Voltage (V), I = Current (A), R = Resistance (Ω)", example: "If I = 2A, R = 5Ω, V = 10V" },
    { name: "Kinetic Energy", formula: "KE = ½mv²", meaning: "Energy of a moving object", variables: "m = Mass (kg), v = Velocity (m/s)", example: "m=2kg, v=4m/s → KE = 16J" },
    { name: "Gravitational Force", formula: "F = Gm₁m₂/r²", meaning: "Force between two masses", variables: "G = Gravitational constant, m = masses, r = distance", example: "Used in planetary motion calculations" },
    { name: "Power", formula: "P = W/t", meaning: "Work done per unit time", variables: "P = Power (W), W = Work (J), t = Time (s)", example: "100J in 5s → P = 20W" },
    { name: "Coulomb's Law", formula: "F = kq₁q₂/r²", meaning: "Force between two charges", variables: "k = 9×10⁹ Nm²/C², q = charges, r = distance", example: "Used in electrostatics problems" },
    { name: "Wavelength-Frequency", formula: "v = fλ", meaning: "Wave velocity relation", variables: "v = velocity, f = frequency (Hz), λ = wavelength (m)", example: "f=500Hz, λ=0.68m → v=340m/s (sound)" },
  ],
  Chemistry: [
    { name: "Mole Concept", formula: "n = m/M", meaning: "Number of moles from mass", variables: "n = moles, m = mass (g), M = Molar mass (g/mol)", example: "18g water → n = 18/18 = 1 mole" },
    { name: "Ideal Gas Law", formula: "PV = nRT", meaning: "Relation between gas properties", variables: "P = Pressure, V = Volume, n = moles, R = 8.314, T = Temperature", example: "Used to find unknown gas quantities" },
    { name: "pH Formula", formula: "pH = -log[H⁺]", meaning: "Measure of acidity/basicity", variables: "[H⁺] = Hydrogen ion concentration (mol/L)", example: "[H⁺] = 10⁻⁷ → pH = 7 (neutral)" },
  ],
  Maths: [
    { name: "Quadratic Formula", formula: "x = (-b ± √(b²-4ac)) / 2a", meaning: "Roots of quadratic equation ax²+bx+c=0", variables: "a, b, c = coefficients of the equation", example: "x²-5x+6=0 → x=2, x=3" },
    { name: "Pythagoras", formula: "a² + b² = c²", meaning: "Relation in right triangle", variables: "a, b = legs, c = hypotenuse", example: "3² + 4² = 5²" },
    { name: "Area of Circle", formula: "A = πr²", meaning: "Area enclosed by a circle", variables: "r = radius, π ≈ 3.14159", example: "r=7cm → A = 154 cm²" },
    { name: "Compound Interest", formula: "A = P(1 + r/n)^(nt)", meaning: "Amount with compound interest", variables: "P = Principal, r = rate, n = times/year, t = years", example: "P=1000, r=10%, t=2 → A=1210" },
  ],
};

// ─── STYLES ──────────────────────────────────────────────────────────────────

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Baloo+2:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --blue: #4F7EF7;
    --blue-light: #EEF3FF;
    --blue-dark: #2B54C8;
    --green: #22C97B;
    --green-light: #E8FAF2;
    --orange: #FF8A3D;
    --orange-light: #FFF4EC;
    --purple: #9B6DFF;
    --purple-light: #F3EEFF;
    --red: #FF5C7D;
    --red-light: #FFF0F4;
    --yellow: #FFD53E;
    --yellow-light: #FFFBEA;
    --bg: #F7F9FF;
    --surface: #FFFFFF;
    --border: #E8EEFF;
    --text: #1A1D3B;
    --text-2: #5A5E8A;
    --text-3: #9397BC;
    --shadow: 0 4px 24px rgba(79,126,247,0.10);
    --shadow-sm: 0 2px 8px rgba(79,126,247,0.08);
    --radius: 18px;
    --radius-sm: 12px;
  }

  body { font-family: 'Nunito', sans-serif; background: var(--bg); color: var(--text); }

  .app { max-width: 430px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; position: relative; background: var(--bg); }

  /* ONBOARDING */
  .onboard { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 32px 24px; background: linear-gradient(145deg, #f0f4ff 0%, #faf8ff 100%); }
  .onboard-hero { text-align: center; margin-bottom: 36px; }
  .onboard-logo { font-family: 'Baloo 2', cursive; font-size: 2.6rem; font-weight: 800; color: var(--blue); line-height: 1; }
  .onboard-logo span { color: var(--orange); }
  .onboard-tagline { font-size: 0.95rem; color: var(--text-2); margin-top: 6px; font-weight: 600; letter-spacing: 0.02em; }
  .onboard-emoji { font-size: 4rem; display: block; margin-bottom: 12px; animation: float 3s ease-in-out infinite; }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

  .form-card { background: var(--surface); border-radius: 24px; padding: 28px 24px; box-shadow: var(--shadow); }
  .form-title { font-family: 'Baloo 2', cursive; font-size: 1.4rem; font-weight: 700; margin-bottom: 20px; color: var(--text); }
  .form-group { margin-bottom: 18px; }
  .form-label { font-size: 0.82rem; font-weight: 700; color: var(--text-2); letter-spacing: 0.05em; text-transform: uppercase; display: block; margin-bottom: 8px; }
  .form-input { width: 100%; padding: 13px 16px; border: 2px solid var(--border); border-radius: var(--radius-sm); font-family: 'Nunito', sans-serif; font-size: 1rem; font-weight: 600; color: var(--text); background: var(--bg); outline: none; transition: border 0.2s; }
  .form-input:focus { border-color: var(--blue); background: var(--blue-light); }
  .class-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .class-btn { padding: 10px 8px; border: 2px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); font-family: 'Nunito', sans-serif; font-size: 0.85rem; font-weight: 700; color: var(--text-2); cursor: pointer; transition: all 0.2s; }
  .class-btn.active { border-color: var(--blue); background: var(--blue-light); color: var(--blue); }
  .medium-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .start-btn { width: 100%; padding: 15px; border: none; border-radius: var(--radius-sm); background: linear-gradient(135deg, var(--blue), var(--blue-dark)); color: white; font-family: 'Baloo 2', cursive; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 18px rgba(79,126,247,0.4); letter-spacing: 0.02em; }
  .start-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(79,126,247,0.45); }
  .start-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  /* NAV */
  .nav { display: flex; justify-content: space-around; align-items: center; padding: 10px 8px 16px; background: var(--surface); border-top: 1px solid var(--border); position: sticky; bottom: 0; z-index: 100; }
  .nav-item { display: flex; flex-direction: column; align-items: center; gap: 3px; cursor: pointer; padding: 6px 12px; border-radius: 14px; transition: all 0.2s; flex: 1; }
  .nav-item.active { background: var(--blue-light); }
  .nav-icon { font-size: 1.3rem; }
  .nav-label { font-size: 0.65rem; font-weight: 700; color: var(--text-3); letter-spacing: 0.02em; text-transform: uppercase; }
  .nav-item.active .nav-label { color: var(--blue); }

  /* HEADER */
  .header { display: flex; align-items: center; justify-content: space-between; padding: 18px 20px 10px; }
  .header-logo { font-family: 'Baloo 2', cursive; font-size: 1.5rem; font-weight: 800; color: var(--blue); }
  .header-logo span { color: var(--orange); }
  .streak-badge { display: flex; align-items: center; gap: 5px; background: var(--orange-light); border: 1.5px solid #FFD0A8; border-radius: 20px; padding: 5px 12px; font-size: 0.82rem; font-weight: 800; color: var(--orange); }

  /* HOME */
  .page { flex: 1; overflow-y: auto; padding: 12px 16px 20px; }
  .welcome-card { background: linear-gradient(135deg, var(--blue), var(--blue-dark)); border-radius: 22px; padding: 22px 20px; margin-bottom: 16px; color: white; position: relative; overflow: hidden; }
  .welcome-card::after { content: ''; position: absolute; right: -20px; top: -20px; width: 120px; height: 120px; background: rgba(255,255,255,0.08); border-radius: 50%; }
  .welcome-card::before { content: ''; position: absolute; right: 30px; bottom: -30px; width: 80px; height: 80px; background: rgba(255,255,255,0.06); border-radius: 50%; }
  .welcome-name { font-family: 'Baloo 2', cursive; font-size: 1.35rem; font-weight: 700; line-height: 1.2; }
  .welcome-sub { font-size: 0.82rem; opacity: 0.85; margin-top: 4px; font-weight: 600; }
  .welcome-class { display: inline-block; background: rgba(255,255,255,0.2); border-radius: 20px; padding: 3px 12px; font-size: 0.78rem; font-weight: 700; margin-top: 10px; }

  .section-title { font-family: 'Baloo 2', cursive; font-size: 1.1rem; font-weight: 700; color: var(--text); margin: 20px 0 12px; display: flex; align-items: center; gap: 6px; }

  .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 6px; }
  .stat-card { background: var(--surface); border-radius: var(--radius-sm); padding: 14px 10px; text-align: center; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); }
  .stat-num { font-family: 'Baloo 2', cursive; font-size: 1.6rem; font-weight: 800; line-height: 1; }
  .stat-label { font-size: 0.65rem; color: var(--text-3); font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; margin-top: 2px; }

  .quick-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 6px; }
  .action-card { background: var(--surface); border-radius: var(--radius); padding: 18px 14px; cursor: pointer; border: 1.5px solid var(--border); box-shadow: var(--shadow-sm); transition: transform 0.2s, box-shadow 0.2s; }
  .action-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
  .action-icon { font-size: 1.8rem; margin-bottom: 8px; display: block; }
  .action-title { font-family: 'Baloo 2', cursive; font-size: 0.95rem; font-weight: 700; color: var(--text); }
  .action-sub { font-size: 0.72rem; color: var(--text-3); font-weight: 600; margin-top: 2px; }

  .progress-subject { background: var(--surface); border-radius: var(--radius-sm); padding: 14px 16px; margin-bottom: 8px; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); }
  .ps-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
  .ps-name { font-weight: 700; font-size: 0.92rem; }
  .ps-pct { font-weight: 800; font-size: 0.88rem; color: var(--blue); }
  .progress-bar { height: 7px; background: var(--border); border-radius: 10px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, var(--blue), var(--purple)); transition: width 0.6s ease; }

  /* AI CHAT */
  .chat-container { display: flex; flex-direction: column; height: calc(100vh - 140px); }
  .chat-messages { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; }
  .chat-msg { max-width: 88%; }
  .chat-msg.user { align-self: flex-end; }
  .chat-msg.ai { align-self: flex-start; }
  .msg-bubble { padding: 12px 16px; border-radius: 18px; font-size: 0.9rem; line-height: 1.55; font-weight: 600; }
  .chat-msg.user .msg-bubble { background: linear-gradient(135deg, var(--blue), var(--blue-dark)); color: white; border-bottom-right-radius: 4px; }
  .chat-msg.ai .msg-bubble { background: var(--surface); color: var(--text); border: 1.5px solid var(--border); border-bottom-left-radius: 4px; box-shadow: var(--shadow-sm); }
  .msg-sender { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-3); margin-bottom: 4px; }
  .chat-msg.user .msg-sender { text-align: right; }
  .ai-avatar { display: inline-flex; align-items: center; gap: 5px; }
  .ai-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); animation: blink 1.2s ease-in-out infinite; }
  .ai-dot:nth-child(2) { animation-delay: 0.2s; }
  .ai-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes blink { 0%,100%{opacity:0.3} 50%{opacity:1} }

  .chat-input-area { padding: 12px 16px; background: var(--surface); border-top: 1.5px solid var(--border); }
  .quick-prompts { display: flex; gap: 7px; margin-bottom: 10px; overflow-x: auto; padding-bottom: 2px; }
  .quick-prompts::-webkit-scrollbar { display: none; }
  .qp-chip { white-space: nowrap; padding: 6px 12px; background: var(--blue-light); border-radius: 20px; font-size: 0.75rem; font-weight: 700; color: var(--blue); cursor: pointer; border: 1.5px solid #d4e0ff; flex-shrink: 0; }
  .chat-row { display: flex; gap: 8px; }
  .chat-input { flex: 1; padding: 12px 16px; border: 2px solid var(--border); border-radius: 22px; font-family: 'Nunito', sans-serif; font-size: 0.9rem; font-weight: 600; background: var(--bg); outline: none; color: var(--text); }
  .chat-input:focus { border-color: var(--blue); }
  .send-btn { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, var(--blue), var(--blue-dark)); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; box-shadow: 0 3px 12px rgba(79,126,247,0.4); flex-shrink: 0; }

  /* REVISION */
  .subject-tabs { display: flex; gap: 8px; overflow-x: auto; padding: 4px 0 10px; }
  .subject-tabs::-webkit-scrollbar { display: none; }
  .sub-tab { padding: 7px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; cursor: pointer; white-space: nowrap; border: 2px solid var(--border); background: var(--surface); color: var(--text-2); transition: all 0.2s; flex-shrink: 0; }
  .sub-tab.active { background: var(--blue); color: white; border-color: var(--blue); }

  .chapter-list { display: flex; flex-direction: column; gap: 8px; }
  .chapter-item { background: var(--surface); border-radius: var(--radius-sm); padding: 14px 16px; display: flex; align-items: center; gap: 12px; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); cursor: pointer; transition: all 0.2s; }
  .chapter-item:hover { border-color: var(--blue); transform: translateX(3px); }
  .ch-check { width: 24px; height: 24px; border-radius: 8px; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 0.8rem; flex-shrink: 0; cursor: pointer; transition: all 0.2s; }
  .ch-check.done { background: var(--green); border-color: var(--green); color: white; }
  .ch-name { font-weight: 700; font-size: 0.9rem; flex: 1; }
  .ch-arrow { color: var(--text-3); font-size: 0.8rem; }
  .ch-badge { font-size: 0.65rem; font-weight: 700; padding: 3px 8px; border-radius: 10px; }
  .ch-badge.done { background: var(--green-light); color: var(--green); }
  .ch-badge.pending { background: var(--orange-light); color: var(--orange); }

  /* REVISION DETAIL */
  .back-btn { display: flex; align-items: center; gap: 6px; font-weight: 700; color: var(--blue); cursor: pointer; margin-bottom: 16px; font-size: 0.9rem; background: none; border: none; padding: 0; }
  .revision-card { background: var(--surface); border-radius: var(--radius); padding: 20px; margin-bottom: 12px; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); }
  .revision-card h3 { font-family: 'Baloo 2', cursive; font-size: 1rem; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 6px; }
  .point-item { display: flex; gap: 8px; align-items: flex-start; margin-bottom: 8px; font-size: 0.88rem; font-weight: 600; color: var(--text-2); line-height: 1.45; }
  .point-dot { width: 6px; height: 6px; background: var(--blue); border-radius: 50%; flex-shrink: 0; margin-top: 7px; }
  .loading-dots { display: flex; gap: 5px; padding: 8px 0; }

  /* FORMULA */
  .formula-search { position: relative; margin-bottom: 14px; }
  .fsearch-input { width: 100%; padding: 13px 16px 13px 42px; border: 2px solid var(--border); border-radius: var(--radius-sm); font-family: 'Nunito', sans-serif; font-size: 0.92rem; font-weight: 600; background: var(--surface); outline: none; color: var(--text); }
  .fsearch-input:focus { border-color: var(--blue); }
  .fsearch-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 1rem; }
  .formula-card { background: var(--surface); border-radius: var(--radius); padding: 18px; margin-bottom: 10px; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); cursor: pointer; transition: all 0.2s; }
  .formula-card:hover { border-color: var(--blue); box-shadow: var(--shadow); }
  .formula-name { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-3); margin-bottom: 6px; }
  .formula-eq { font-family: 'Baloo 2', cursive; font-size: 1.5rem; font-weight: 800; color: var(--blue); margin-bottom: 8px; }
  .formula-meaning { font-size: 0.82rem; font-weight: 600; color: var(--text-2); }
  .formula-expanded { border-color: var(--blue); background: var(--blue-light); }
  .formula-detail { margin-top: 12px; padding-top: 12px; border-top: 1.5px solid var(--border); }
  .formula-detail-row { display: flex; gap: 8px; margin-bottom: 6px; font-size: 0.82rem; font-weight: 600; }
  .fdr-label { color: var(--text-3); min-width: 60px; }
  .fdr-val { color: var(--text); }
  .fsubject-tag { display: inline-block; padding: 2px 10px; border-radius: 10px; font-size: 0.68rem; font-weight: 700; margin-bottom: 6px; }

  /* PROGRESS */
  .progress-header-card { background: linear-gradient(135deg, var(--purple), #7B4FE7); border-radius: 22px; padding: 22px; color: white; margin-bottom: 16px; text-align: center; }
  .big-pct { font-family: 'Baloo 2', cursive; font-size: 3.5rem; font-weight: 800; line-height: 1; }
  .pct-label { font-size: 0.85rem; opacity: 0.9; font-weight: 600; margin-top: 4px; }
  .subject-progress-card { background: var(--surface); border-radius: var(--radius); padding: 18px; margin-bottom: 10px; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); }
  .spc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .spc-name { font-family: 'Baloo 2', cursive; font-size: 1rem; font-weight: 700; }
  .spc-stats { font-size: 0.78rem; color: var(--text-3); font-weight: 700; }
  .chapter-pill-row { display: flex; flex-wrap: wrap; gap: 5px; }
  .chapter-pill { padding: 4px 10px; border-radius: 20px; font-size: 0.68rem; font-weight: 700; }
  .chapter-pill.done { background: var(--green-light); color: var(--green); }
  .chapter-pill.pending { background: var(--border); color: var(--text-3); }

  /* PROFILE */
  .profile-hero { background: linear-gradient(135deg, var(--blue), var(--purple)); border-radius: 22px; padding: 28px 20px; color: white; text-align: center; margin-bottom: 16px; }
  .profile-avatar { width: 72px; height: 72px; background: rgba(255,255,255,0.25); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 12px; border: 3px solid rgba(255,255,255,0.4); }
  .profile-name { font-family: 'Baloo 2', cursive; font-size: 1.4rem; font-weight: 800; }
  .profile-class { opacity: 0.85; font-size: 0.88rem; font-weight: 600; margin-top: 4px; }
  .profile-badges { display: flex; justify-content: center; gap: 10px; margin-top: 16px; }
  .p-badge { background: rgba(255,255,255,0.2); border-radius: 14px; padding: 8px 16px; text-align: center; border: 1.5px solid rgba(255,255,255,0.3); }
  .p-badge-num { font-family: 'Baloo 2', cursive; font-size: 1.3rem; font-weight: 800; }
  .p-badge-lbl { font-size: 0.65rem; opacity: 0.85; font-weight: 700; text-transform: uppercase; }

  .settings-card { background: var(--surface); border-radius: var(--radius); padding: 4px 0; box-shadow: var(--shadow-sm); border: 1.5px solid var(--border); margin-bottom: 12px; }
  .settings-item { display: flex; align-items: center; gap: 12px; padding: 14px 18px; cursor: pointer; transition: background 0.15s; }
  .settings-item:hover { background: var(--bg); }
  .settings-item + .settings-item { border-top: 1px solid var(--border); }
  .si-icon { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
  .si-text { flex: 1; }
  .si-title { font-weight: 700; font-size: 0.9rem; }
  .si-sub { font-size: 0.74rem; color: var(--text-3); font-weight: 600; margin-top: 1px; }
  .si-arrow { color: var(--text-3); font-size: 0.8rem; }

  .empty-state { text-align: center; padding: 48px 24px; color: var(--text-3); }
  .empty-icon { font-size: 3rem; margin-bottom: 12px; display: block; }
  .empty-title { font-family: 'Baloo 2', cursive; font-size: 1.1rem; font-weight: 700; color: var(--text-2); margin-bottom: 6px; }
  .empty-sub { font-size: 0.82rem; font-weight: 600; }

  @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  .animate-in { animation: slideUp 0.35s ease forwards; }
`;

// ─── API HELPER ──────────────────────────────────────────────────────────────

async function askAI(prompt, systemPrompt = "") {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt || `You are StudyBuddy, a friendly AI study partner for Maharashtra State Board students (Classes 8-12). 
        Explain concepts simply, like a knowledgeable friend — not like a textbook. 
        Use relatable Indian examples. Keep responses concise and engaging.
        Use emojis occasionally to keep it friendly. Format with short paragraphs.`,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  return data.content?.map(b => b.text || "").join("") || "Sorry, couldn't get a response!";
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function StudyBuddy() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("home");
  const [completed, setCompleted] = useState({});
  const [streak, setStreak] = useState(7);

  // Persist user & completed state
  useEffect(() => {
    const s = localStorage.getItem("sb_completed");
    if (s) try { setCompleted(JSON.parse(s)); } catch {}
  }, []);

  const toggleChapter = (subject, chapter) => {
    setCompleted(prev => {
      const key = `${subject}::${chapter}`;
      const next = { ...prev, [key]: !prev[key] };
      try { localStorage.setItem("sb_completed", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const getSubjectsForClass = () => SYLLABUS[user?.cls] || {};

  const getOverallProgress = () => {
    const subjects = getSubjectsForClass();
    let total = 0, done = 0;
    Object.entries(subjects).forEach(([sub, chaps]) => {
      total += chaps.length;
      done += chaps.filter(c => completed[`${sub}::${c}`]).length;
    });
    return total === 0 ? 0 : Math.round((done / total) * 100);
  };

  if (!user) return <Onboarding onStart={setUser} />;

  const subjects = getSubjectsForClass();
  const overallPct = getOverallProgress();

  const navItems = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "chat", icon: "🤖", label: "AI Chat" },
    { id: "revision", icon: "📖", label: "Revision" },
    { id: "formulas", icon: "🧮", label: "Formulas" },
    { id: "progress", icon: "📊", label: "Progress" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="header">
          <div className="header-logo">Study<span>Buddy</span></div>
          <div className="streak-badge">🔥 {streak} day streak</div>
        </header>

        <div className="page">
          {screen === "home" && <HomeScreen user={user} subjects={subjects} completed={completed} overallPct={overallPct} onNav={setScreen} />}
          {screen === "chat" && <ChatScreen user={user} />}
          {screen === "revision" && <RevisionScreen subjects={subjects} completed={completed} onToggle={toggleChapter} />}
          {screen === "formulas" && <FormulaScreen />}
          {screen === "progress" && <ProgressScreen subjects={subjects} completed={completed} overallPct={overallPct} user={user} streak={streak} />}
          {screen === "profile" && <ProfileScreen user={user} overallPct={overallPct} streak={streak} onLogout={() => setUser(null)} />}
        </div>

        <nav className="nav">
          {navItems.map(n => (
            <div key={n.id} className={`nav-item ${screen === n.id ? "active" : ""}`} onClick={() => setScreen(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              <span className="nav-label">{n.label}</span>
            </div>
          ))}
          <div className={`nav-item ${screen === "profile" ? "active" : ""}`} onClick={() => setScreen("profile")}>
            <span className="nav-icon">👤</span>
            <span className="nav-label">Profile</span>
          </div>
        </nav>
      </div>
    </>
  );
}

// ─── ONBOARDING ──────────────────────────────────────────────────────────────

function Onboarding({ onStart }) {
  const [name, setName] = useState("");
  const [cls, setCls] = useState("");
  const [medium, setMedium] = useState("");

  const classes = ["8th", "9th", "10th", "11th Science", "12th Science"];
  const mediums = ["Marathi", "English", "Semi-English", "Hindi"];

  const canStart = name.trim() && cls && medium;

  return (
    <>
      <style>{styles}</style>
      <div className="onboard">
        <div className="onboard-hero">
          <span className="onboard-emoji">📚</span>
          <div className="onboard-logo">Study<span>Buddy</span></div>
          <div className="onboard-tagline">Your Friendly AI Study Partner</div>
        </div>

        <div className="form-card animate-in">
          <div className="form-title">👋 Aye, let's get started!</div>

          <div className="form-group">
            <label className="form-label">Your Name</label>
            <input className="form-input" placeholder="Tumcha naam taka..." value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Class Select Kara</label>
            <div className="class-grid">
              {classes.map(c => (
                <button key={c} className={`class-btn ${cls === c ? "active" : ""}`} onClick={() => setCls(c)}>{c}</button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Medium</label>
            <div className="medium-grid">
              {mediums.map(m => (
                <button key={m} className={`class-btn ${medium === m ? "active" : ""}`} onClick={() => setMedium(m)}>{m}</button>
              ))}
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Board</label>
            <input className="form-input" value="Maharashtra State Board (MSBSHSE)" readOnly style={{ opacity: 0.7 }} />
          </div>

          <button className="start-btn" style={{ marginTop: 22 }} disabled={!canStart}
            onClick={() => onStart({ name: name.trim(), cls, medium, board: "Maharashtra State Board" })}>
            🚀 Study Suru Karu!
          </button>
        </div>
      </div>
    </>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────

function HomeScreen({ user, subjects, completed, overallPct, onNav }) {
  const totalChapters = Object.values(subjects).reduce((a, c) => a + c.length, 0);
  const doneChapters = Object.entries(completed).filter(([, v]) => v).length;
  const pending = totalChapters - doneChapters;

  return (
    <div className="animate-in">
      <div className="welcome-card">
        <div className="welcome-name">Hey {user.name}! 👋</div>
        <div className="welcome-sub">Ready to study today? Let's go! 💪</div>
        <div className="welcome-class">🎓 {user.cls} · {user.medium} Medium</div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-num" style={{ color: "var(--blue)" }}>{overallPct}%</div>
          <div className="stat-label">Overall</div>
        </div>
        <div className="stat-card">
          <div className="stat-num" style={{ color: "var(--green)" }}>{doneChapters}</div>
          <div className="stat-label">Done</div>
        </div>
        <div className="stat-card">
          <div className="stat-num" style={{ color: "var(--orange)" }}>{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>

      <div className="section-title">⚡ Quick Access</div>
      <div className="quick-actions">
        <div className="action-card" onClick={() => onNav("chat")} style={{ background: "linear-gradient(135deg, #EEF3FF, #E0EAFF)", borderColor: "#c5d5ff" }}>
          <span className="action-icon">🤖</span>
          <div className="action-title">Ask AI</div>
          <div className="action-sub">Doubt clear karo</div>
        </div>
        <div className="action-card" onClick={() => onNav("revision")} style={{ background: "linear-gradient(135deg, #E8FAF2, #D0F5E5)", borderColor: "#a8e8cc" }}>
          <span className="action-icon">📖</span>
          <div className="action-title">Revision</div>
          <div className="action-sub">Quick revise karo</div>
        </div>
        <div className="action-card" onClick={() => onNav("formulas")} style={{ background: "linear-gradient(135deg, #FFF4EC, #FFE8D6)", borderColor: "#ffc89a" }}>
          <span className="action-icon">🧮</span>
          <div className="action-title">Formulas</div>
          <div className="action-sub">Sabhi formulas</div>
        </div>
        <div className="action-card" onClick={() => onNav("progress")} style={{ background: "linear-gradient(135deg, #F3EEFF, #EAE0FF)", borderColor: "#c5a8ff" }}>
          <span className="action-icon">📊</span>
          <div className="action-title">Progress</div>
          <div className="action-sub">Track karo</div>
        </div>
      </div>

      <div className="section-title">📚 Subject Progress</div>
      {Object.entries(subjects).slice(0, 4).map(([sub, chaps]) => {
        const done = chaps.filter(c => completed[`${sub}::${c}`]).length;
        const pct = Math.round((done / chaps.length) * 100);
        return (
          <div key={sub} className="progress-subject">
            <div className="ps-header">
              <div className="ps-name">{sub}</div>
              <div className="ps-pct">{pct}%</div>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── CHAT ─────────────────────────────────────────────────────────────────────

function ChatScreen({ user }) {
  const [messages, setMessages] = useState([
    { role: "ai", text: `Namaste ${user.name}! 🙏 Mi StudyBuddy ahe — tumcha AI study partner. Konitihi topic, formula, ya concept samjavun sangato. Kahi doubt aahe ka? 😊` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const quickPrompts = ["Newton's Laws explain karo", "Photosynthesis kaay aahe?", "Ohm's Law sodva", "Quadratic formula", "Electrostatics basics"];

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async (text) => {
    const q = text || input.trim();
    if (!q || loading) return;
    setInput("");
    setMessages(m => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      const ans = await askAI(
        `Student is in Class ${user.cls}, ${user.medium} medium, Maharashtra State Board.\n\nQuestion: ${q}`,
        `You are StudyBuddy, a friendly AI study partner for Maharashtra State Board students. The student is in Class ${user.cls}.
Explain like a knowledgeable friend — simple, clear, engaging. Use relatable Indian/Maharashtra examples.
Keep answers concise (4-6 lines max unless asked for more). Use emojis occasionally. 
If it's a formula, show it clearly. If concept, give a simple analogy first.`
      );
      setMessages(m => [...m, { role: "ai", text: ans }]);
    } catch {
      setMessages(m => [...m, { role: "ai", text: "Oops! Thoda network issue ahe. Try again karo 🙂" }]);
    }
    setLoading(false);
  };

  return (
    <div className="chat-container animate-in">
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg ${m.role}`}>
            <div className="msg-sender">{m.role === "ai" ? "🤖 StudyBuddy" : "You"}</div>
            <div className="msg-bubble" style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-msg ai">
            <div className="msg-sender">🤖 StudyBuddy</div>
            <div className="msg-bubble">
              <div className="loading-dots">
                <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <div className="quick-prompts">
          {quickPrompts.map(p => <div key={p} className="qp-chip" onClick={() => send(p)}>{p}</div>)}
        </div>
        <div className="chat-row">
          <input className="chat-input" placeholder="Topic ya question type karo..." value={input}
            onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} />
          <button className="send-btn" onClick={() => send()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── REVISION ─────────────────────────────────────────────────────────────────

function RevisionScreen({ subjects, completed, onToggle }) {
  const subjectList = Object.keys(subjects);
  const [activeSub, setActiveSub] = useState(subjectList[0] || "");
  const [selectedChapter, setSelectedChapter] = useState(null);

  if (selectedChapter) {
    return <RevisionDetail chapter={selectedChapter} subject={activeSub} onBack={() => setSelectedChapter(null)} />;
  }

  const chapters = subjects[activeSub] || [];
  const done = chapters.filter(c => completed[`${activeSub}::${c}`]).length;

  return (
    <div className="animate-in">
      <div className="section-title">📖 Quick Revision</div>
      <div className="subject-tabs">
        {subjectList.map(s => (
          <div key={s} className={`sub-tab ${activeSub === s ? "active" : ""}`} onClick={() => setActiveSub(s)}>{s}</div>
        ))}
      </div>

      <div style={{ marginBottom: 14 }}>
        <div className="progress-subject">
          <div className="ps-header">
            <div className="ps-name">{activeSub}</div>
            <div className="ps-pct">{done}/{chapters.length} done</div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${chapters.length ? (done / chapters.length) * 100 : 0}%` }} />
          </div>
        </div>
      </div>

      <div className="chapter-list">
        {chapters.map(ch => {
          const isDone = completed[`${activeSub}::${ch}`];
          return (
            <div key={ch} className="chapter-item">
              <div className={`ch-check ${isDone ? "done" : ""}`} onClick={e => { e.stopPropagation(); onToggle(activeSub, ch); }}>
                {isDone ? "✓" : ""}
              </div>
              <div className="ch-name" onClick={() => setSelectedChapter(ch)}>{ch}</div>
              <span className={`ch-badge ${isDone ? "done" : "pending"}`}>{isDone ? "✅ Done" : "⏳ Pending"}</span>
              <div className="ch-arrow" onClick={() => setSelectedChapter(ch)}>→</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RevisionDetail({ chapter, subject, onBack }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await askAI(
          `Generate a quick revision for "${chapter}" from ${subject} (Maharashtra State Board). 
           Provide:
           1. A 2-line summary
           2. 5-6 important points
           3. 2-3 key terms to remember
           Format as JSON: {"summary": "...", "points": ["..."], "terms": [{"term": "...", "meaning": "..."}]}
           Return ONLY valid JSON, no markdown.`,
          "You are a study assistant. Return only valid JSON."
        );
        const clean = res.replace(/```json|```/g, "").trim();
        setContent(JSON.parse(clean));
      } catch {
        setContent({
          summary: `${chapter} is an important topic in ${subject}. Study it carefully from your textbook.`,
          points: ["Read the chapter thoroughly", "Note down important definitions", "Practice numericals if any", "Revise formulas", "Do previous year questions"],
          terms: [{ term: chapter, meaning: "Study from textbook for detailed explanation" }],
        });
      }
      setLoading(false);
    })();
  }, [chapter, subject]);

  return (
    <div className="animate-in">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="section-title">📖 {chapter}</div>
      <div style={{ fontSize: "0.78rem", color: "var(--text-3)", fontWeight: 700, marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.05em" }}>{subject}</div>

      {loading ? (
        <div className="revision-card">
          <div style={{ color: "var(--text-3)", fontWeight: 600, fontSize: "0.9rem" }}>
            🤖 AI revision notes generate ho rahi hai... ⚡
          </div>
          <div className="loading-dots" style={{ marginTop: 12 }}>
            <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
          </div>
        </div>
      ) : (
        <>
          <div className="revision-card">
            <h3>📝 Summary</h3>
            <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text-2)", lineHeight: 1.6 }}>{content.summary}</p>
          </div>
          <div className="revision-card">
            <h3>⭐ Important Points</h3>
            {content.points.map((p, i) => (
              <div key={i} className="point-item">
                <div className="point-dot" style={{ background: ["var(--blue)", "var(--green)", "var(--orange)", "var(--purple)", "var(--red)", "var(--yellow)"][i % 6] }} />
                {p}
              </div>
            ))}
          </div>
          {content.terms?.length > 0 && (
            <div className="revision-card">
              <h3>🔑 Key Terms</h3>
              {content.terms.map((t, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "var(--blue)" }}>{t.term}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-2)", fontWeight: 600, marginTop: 2 }}>{t.meaning}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── FORMULAS ─────────────────────────────────────────────────────────────────

function FormulaScreen() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [activeSubject, setActiveSubject] = useState("All");

  const subjects = ["All", ...Object.keys(FORMULAS)];
  const subjectColors = { Physics: "var(--blue)", Chemistry: "var(--green)", Maths: "var(--orange)" };

  const allFormulas = Object.entries(FORMULAS).flatMap(([sub, fmls]) => fmls.map(f => ({ ...f, subject: sub })));

  const filtered = allFormulas.filter(f => {
    const matchSub = activeSubject === "All" || f.subject === activeSubject;
    const matchSearch = !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.formula.toLowerCase().includes(search.toLowerCase());
    return matchSub && matchSearch;
  });

  return (
    <div className="animate-in">
      <div className="section-title">🧮 Formula Hub</div>

      <div className="formula-search">
        <span className="fsearch-icon">🔍</span>
        <input className="fsearch-input" placeholder="Formula search karo... (e.g. Force, pH)" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="subject-tabs" style={{ marginBottom: 14 }}>
        {subjects.map(s => (
          <div key={s} className={`sub-tab ${activeSubject === s ? "active" : ""}`} onClick={() => setActiveSubject(s)}>{s}</div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🔬</span>
          <div className="empty-title">Formula nahi mila</div>
          <div className="empty-sub">Doosra search karo</div>
        </div>
      ) : (
        filtered.map((f, i) => (
          <div key={i} className={`formula-card ${expanded === i ? "formula-expanded" : ""}`} onClick={() => setExpanded(expanded === i ? null : i)}>
            <div className="formula-name">{f.subject}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <div className="formula-eq" style={{ color: subjectColors[f.subject] || "var(--blue)" }}>{f.formula}</div>
            </div>
            <div style={{ font: "700 0.8rem/1 var(--font)", color: "var(--text)", marginBottom: 4 }}>{f.name}</div>
            <div className="formula-meaning">{f.meaning}</div>
            {expanded === i && (
              <div className="formula-detail">
                <div className="formula-detail-row"><span className="fdr-label">Variables:</span><span className="fdr-val">{f.variables}</span></div>
                <div className="formula-detail-row"><span className="fdr-label">Example:</span><span className="fdr-val">{f.example}</span></div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

// ─── PROGRESS ─────────────────────────────────────────────────────────────────

function ProgressScreen({ subjects, completed, overallPct, user, streak }) {
  return (
    <div className="animate-in">
      <div className="progress-header-card">
        <div className="big-pct">{overallPct}%</div>
        <div className="pct-label">Overall Syllabus Complete</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 14 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Baloo 2',cursive", fontSize: "1.4rem", fontWeight: 800 }}>
              {Object.values(completed).filter(Boolean).length}
            </div>
            <div style={{ fontSize: "0.7rem", opacity: 0.85, fontWeight: 700 }}>CHAPTERS DONE</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Baloo 2',cursive", fontSize: "1.4rem", fontWeight: 800 }}>🔥 {streak}</div>
            <div style={{ fontSize: "0.7rem", opacity: 0.85, fontWeight: 700 }}>DAY STREAK</div>
          </div>
        </div>
      </div>

      <div className="section-title">📚 Subject-wise Progress</div>

      {Object.entries(subjects).map(([sub, chaps]) => {
        const done = chaps.filter(c => completed[`${sub}::${c}`]).length;
        const pct = Math.round((done / chaps.length) * 100);
        return (
          <div key={sub} className="subject-progress-card">
            <div className="spc-header">
              <div className="spc-name">{sub}</div>
              <div style={{ display: "flex", align: "center", gap: 8 }}>
                <div className="spc-stats">{done}/{chaps.length}</div>
                <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "var(--blue)", marginLeft: 8 }}>{pct}%</div>
              </div>
            </div>
            <div className="progress-bar" style={{ marginBottom: 10 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="chapter-pill-row">
              {chaps.map(c => (
                <span key={c} className={`chapter-pill ${completed[`${sub}::${c}`] ? "done" : "pending"}`}>{c}</span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── PROFILE ─────────────────────────────────────────────────────────────────

function ProfileScreen({ user, overallPct, streak, onLogout }) {
  const totalDone = 0;
  return (
    <div className="animate-in">
      <div className="profile-hero">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-name">{user.name}</div>
        <div className="profile-class">Class {user.cls} · {user.medium} Medium</div>
        <div className="profile-class" style={{ marginTop: 2, opacity: 0.75 }}>{user.board}</div>
        <div className="profile-badges">
          <div className="p-badge">
            <div className="p-badge-num">{overallPct}%</div>
            <div className="p-badge-lbl">Progress</div>
          </div>
          <div className="p-badge">
            <div className="p-badge-num">🔥 {streak}</div>
            <div className="p-badge-lbl">Day Streak</div>
          </div>
          <div className="p-badge">
            <div className="p-badge-num">⭐ A+</div>
            <div className="p-badge-lbl">Rank</div>
          </div>
        </div>
      </div>

      <div className="section-title">⚙️ Settings</div>
      <div className="settings-card">
        {[
          { icon: "🎓", bg: "var(--blue-light)", title: "Class & Medium", sub: `${user.cls} · ${user.medium} Medium` },
          { icon: "📊", bg: "var(--green-light)", title: "Study Stats", sub: `${overallPct}% syllabus complete` },
          { icon: "🔔", bg: "var(--orange-light)", title: "Notifications", sub: "Daily study reminders" },
          { icon: "🌙", bg: "var(--purple-light)", title: "Dark Mode", sub: "Coming soon..." },
        ].map(item => (
          <div key={item.title} className="settings-item">
            <div className="si-icon" style={{ background: item.bg }}>{item.icon}</div>
            <div className="si-text">
              <div className="si-title">{item.title}</div>
              <div className="si-sub">{item.sub}</div>
            </div>
            <div className="si-arrow">›</div>
          </div>
        ))}
      </div>

      <div className="section-title">🚀 Coming Soon</div>
      <div className="settings-card">
        {[
          { icon: "📝", bg: "#FFF4EC", title: "PYQ Analyzer", sub: "Previous year questions analysis" },
          { icon: "📅", bg: "var(--purple-light)", title: "Smart Planner", sub: "Daily study plan generate karo" },
          { icon: "🎯", bg: "var(--red-light)", title: "Weakness Detector", sub: "Weak topics identify karo" },
          { icon: "🎤", bg: "var(--green-light)", title: "Voice AI", sub: "Bolun doubt vichara" },
        ].map(item => (
          <div key={item.title} className="settings-item" style={{ opacity: 0.6 }}>
            <div className="si-icon" style={{ background: item.bg }}>{item.icon}</div>
            <div className="si-text">
              <div className="si-title">{item.title}</div>
              <div className="si-sub">{item.sub}</div>
            </div>
            <div style={{ fontSize: "0.65rem", fontWeight: 700, background: "var(--blue-light)", color: "var(--blue)", padding: "3px 8px", borderRadius: 10 }}>SOON</div>
          </div>
        ))}
      </div>

      <button onClick={onLogout} style={{ width: "100%", padding: "14px", marginTop: 8, marginBottom: 24, border: "2px solid var(--red-light)", borderRadius: "var(--radius-sm)", background: "var(--red-light)", color: "var(--red)", fontFamily: "'Nunito',sans-serif", fontSize: "0.95rem", fontWeight: 800, cursor: "pointer" }}>
        🚪 Logout
      </button>
    </div>
  );
}
