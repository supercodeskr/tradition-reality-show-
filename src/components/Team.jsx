import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";

const Team = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      kick: "The Panel",
      title: "Meet The Judges",
      j1: "The Heritage Guardian",
      j1d: "Focused on cultural significance, authenticity, and the deep roots of traditional arts.",
      j2: "The Business Mind",
      j2d: "Focused on viability, scalability, profit, and the international market potential.",
      j3: "The Brand Architect",
      j3d: "Focused on visual appeal, packaging, storytelling, and modern relevance.",
      prodTitle: "Production Team",
      company: "Serve International Pvt. Ltd.",
      rk: "R.K. Sunar - Creator & Executive Producer",
      deepak: "Deepak Nepali - Director"
    },
    NP: {
      kick: "???????? ?????",
      title: "?????????????? ??????????",
      j1: "????????? ????? (The Heritage Guardian)",
      j1d: "?????????? ???????, ??????????? ? ????????? ????? ????? ????? ??????????",
      j2: "????????? ????? (The Business Mind)",
      j2d: "?????????? ??????????, ???? ? ??????????????? ???? ????????? ??????????",
      j3: "????????? ????????? (The Brand Architect)",
      j3d: "?????????, ??????, ??????? ? ?????? ?????? ????? ??????????",
      prodTitle: "??????? ????",
      company: "???? ?????????? ????.??.",
      rk: "??.??. ????? - ???????????? ??? ????????? ????????",
      deepak: "???? ?????? - ????????"
    }
  };

  const t = content[language];

  return (
    <section id="team" style={{background: "var(--ink)", color: "var(--cream)", padding: "120px 0"}}>
      <div className="wrap">
        <div className="rv" style={{textAlign: "center", marginBottom: "80px"}}>
          <span className="kick">{t.kick}</span>
          <h2 className="stitle" style={{color: "var(--cream)"}}>{t.title}</h2>
        </div>
        
        {/* Judges Grid */}
        <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px", marginBottom: "80px"}}>
          {[
            { role: t.j1, desc: t.j1d, icon: "??" },
            { role: t.j2, desc: t.j2d, icon: "??" },
            { role: t.j3, desc: t.j3d, icon: "?" }
          ].map((judge, i) => (
            <div key={i} className="rv" style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: "16px",
              padding: "40px 30px",
              textAlign: "center",
              backdropFilter: "blur(10px)",
              transition: "transform 0.4s ease"
            }} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-10px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{fontSize: "48px", marginBottom: "20px"}}>{judge.icon}</div>
              <h3 style={{fontSize: "24px", color: "var(--marigold)", marginBottom: "16px"}}>{judge.role}</h3>
              <p style={{color: "rgba(255,255,255,0.7)", lineHeight: "1.6", fontSize: "16px"}}>{judge.desc}</p>
            </div>
          ))}
        </div>

        {/* Production Team */}
        <div className="rv" style={{textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "60px"}}>
          <h4 style={{fontSize: "20px", color: "var(--muted)", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "2px"}}>{t.prodTitle}</h4>
          <h3 style={{fontSize: "24px", color: "var(--cream)", marginBottom: "30px"}}>{t.company}</h3>
          <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px"}}>
            <div>
              <p style={{fontSize: "18px", fontWeight: "bold"}}>{t.rk.split(" - ")[0]}</p>
              <p style={{color: "var(--marigold)"}}>{t.rk.split(" - ")[1]}</p>
            </div>
            <div>
              <p style={{fontSize: "18px", fontWeight: "bold"}}>{t.deepak.split(" - ")[0]}</p>
              <p style={{color: "var(--marigold)"}}>{t.deepak.split(" - ")[1]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
