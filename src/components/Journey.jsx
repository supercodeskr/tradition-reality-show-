import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";

const Journey = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      kick: "The 10-Episode Roadmap",
      title1: "From Audition to",
      title2: "The Crown",
      p1: "Act I: Discovery (Ep 1-3)",
      t1: "Nationwide Auditions",
      d1: "Artisans from across Nepal present their craft to secure one of the coveted Top 12 spots.",
      p2: "Act II: Competition (Ep 4-7)",
      t2: "The Challenges",
      d2: "Intense weekly challenges testing signature skill, innovation, brand building, and live market sales.",
      p3: "Act III: Elevation (Ep 8-9)",
      t3: "Community & Pitch",
      d3: "The semi-finalists prove their community impact and pitch their ultimate business model.",
      p4: "Act IV: Triumph (Ep 10)",
      t4: "The Grand Finale",
      d4: "The nation crowns Nepal's Best Traditional Entrepreneur."
    },
    NP: {
      kick: "??-???????? ?????? (10-Episode Roadmap)",
      title1: "?????????",
      title2: "???????",
      p1: "Act I: Discovery (Ep 1-3)",
      t1: "????????????? ?????",
      d1: "?????????? ??????????? Top 12 ?? ???? ????? ??? ???????? ?????????",
      p2: "Act II: Competition (Ep 4-7)",
      t2: "????????? (Challenges)",
      d2: "???, ??????, ??????? ??????? ? ???? ????????? ???? ????????? ??????????",
      p3: "Act III: Elevation (Ep 8-9)",
      t3: "?????? ? ??????? ???",
      d3: "?????????????????? ????? ??????? ?????? ???????? ?????? ????????? ????? ???????? ?????????",
      p4: "Act IV: Triumph (Ep 10)",
      t4: "??????? ?????? (Grand Finale)",
      d4: "??????? ???????? ????????? ???????? ??????? ??????"
    }
  };

  const t = content[language];

  return (
    <section id="journey" style={{background: "#ffffff", padding: "100px 0"}}>
      <div className="wrap">
        <div className="rv" style={{textAlign: "center", marginBottom: "60px"}}>
          <span className="kick" style={{color: "var(--marigold)"}}>{t.kick}</span>
          <h2 className="t" style={{color: "var(--ink)"}}>{t.title1} <span className="hl" style={{color: "var(--madder)"}}>{t.title2}</span></h2>
        </div>
        <div className="jrow" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px"}}>
          {[
            { phase: t.p1, title: t.t1, desc: t.d1 },
            { phase: t.p2, title: t.t2, desc: t.d2 },
            { phase: t.p3, title: t.t3, desc: t.d3 },
            { phase: t.p4, title: t.t4, desc: t.d4 }
          ].map((item, i) => (
            <div key={i} className="jc rv" style={{background: "var(--cream)", padding: "40px 30px", borderRadius: "16px", borderTop: "4px solid var(--madder)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)"}}>
              <div className="w" style={{color: "var(--marigold)", fontWeight: "bold", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px"}}>{item.phase}</div>
              <h3 style={{fontSize: "24px", color: "var(--ink)", marginBottom: "16px"}}>{item.title}</h3>
              <p style={{color: "var(--muted)", lineHeight: "1.6"}}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
