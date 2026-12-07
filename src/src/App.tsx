import { useState } from "react";

export default function App() {
  const [section, setSection] = useState("Resumen");

  const sections = [
    "Resumen",
    "NEXUS MAP",
    "NEXUS VISION",
    "NEXUS CONTROL",
    "NEXUS INTELLIGENCE",
    "NEXUS NETWORK"
  ];

  return (
    <main style={{
      background: "#070b14",
      color: "#eaf1ff",
      minHeight: "100vh",
      padding: "30px",
      fontFamily: "Arial"
    }}>
      <h1>NEXUS <span style={{color:"#55aaff"}}>ONE</span></h1>
      <p>GLOBAL INTELLIGENCE PLATFORM</p>
      <h2>El mundo nos conecta.</h2>

      <nav style={{display:"flex", flexWrap:"wrap", gap:"10px"}}>
        {sections.map(item => (
          <button key={item} onClick={() => setSection(item)}>
            {item}
          </button>
        ))}
      </nav>

      <section style={{marginTop:"45px"}}>
        <h2>{section}</h2>
        <p>Centro global de inteligencia y conectividad.</p>
        <p>Plataforma en desarrollo.</p>
      </section>
    </main>
  );
}
