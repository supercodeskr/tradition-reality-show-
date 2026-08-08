import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";

const Contestant = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "Win The Heritage Crown",
      p: "Do you have ancestral skills? Do you dream of turning your handicraft into a modern brand and introducing it to the global market? Apply today for the audition.",
      prizeTitle: "The Grand Prize Package:",
      p1: "Seed Funding for your business",
      p2: "1-Year Mentorship Program",
      p3: "Complete Brand & Packaging Redesign",
      p4: "Legal & Export Registration",
      p5: "E-Commerce Integration",
      p6: "Massive Media Coverage",
      btn: "Apply for Audition"
    },
    NP: {
      title: "?????????? '??????? ??????' (The Heritage Crown)",
      p: "???????? ?????????? ??? ?? ????? ?????????? ?????? ??????? ????? ????? ?????? ??????? ???? ?? ??? ??????? ???? ????? ?????????",
      prizeTitle: "???????? ??????? ????? ???????????:",
      p1: "????????? ???? ??? ?????? (Seed Funding)",
      p2: "?-????? ????????? ?????????",
      p3: "???????? ??????? ? ????????? ????????",
      p4: "?????? ? ??????? ????? ?????",
      p5: "?-????? ??????",
      p6: "????????? ?????? ?????",
      btn: "????? ???? ?????????"
    }
  };

  const t = content[language];

  return (
    <section id="contest" style={{
      background: "linear-gradient(to bottom, var(--ink), #161010)", 
      color: "var(--cream)", 
      padding: "120px 0",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        width: "100%", height: "100%", background: "radial-gradient(circle, rgba(232, 160, 42, 0.08) 0%, transparent 60%)",
        pointerEvents: "none", zIndex: 0
      }}></div>

      <div className="wrap" style={{textAlign: "center", maxWidth: "900px", position: "relative", zIndex: 1}}>
        <div className="eyebrow" style={{justifyContent: "center", color: "var(--marigold)", borderColor: "rgba(232, 160, 42, 0.3)"}}>The Ultimate Reward</div>
        <h2 className="stitle rv" style={{fontSize: "clamp(36px, 5vw, 56px)", marginBottom: "24px", color: "var(--marigold)", lineHeight: "1.2", textShadow: "0 4px 20px rgba(232, 160, 42, 0.3)"}}>{t.title}</h2>
        <p className="rv" style={{fontSize: "20px", lineHeight: "1.8", color: "rgba(255,255,255,0.8)", marginBottom: "60px", maxWidth: "700px", margin: "0 auto 60px"}}>
          {t.p}
        </p>
        
        <div className="rv" style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))", 
          padding: "50px", 
          borderRadius: "24px", 
          border: "1px solid rgba(232, 160, 42, 0.2)",
          backdropFilter: "blur(10px)",
          marginBottom: "60px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
        }}>
          <h4 style={{fontSize: "24px", marginBottom: "32px", color: "var(--cream)", fontWeight: "600"}}>{t.prizeTitle}</h4>
          
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", textAlign: "left"}}>
            {[t.p1, t.p2, t.p3, t.p4, t.p5, t.p6].map((prize, index) => (
              <div key={index} style={{display: "flex", gap: "16px", alignItems: "center", background: "rgba(0,0,0,0.3)", padding: "16px 20px", borderRadius: "12px"}}>
                <div style={{width: "32px", height: "32px", background: "rgba(232, 160, 42, 0.1)", color: "var(--marigold)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold"}}>
                  {index + 1}
                </div>
                <span style={{color: "rgba(255,255,255,0.9)", fontSize: "16px"}}>{prize}</span>
              </div>
            ))}
          </div>
        </div>

        <a href="#register" className="btn rv" style={{
          background: "linear-gradient(45deg, var(--marigold), #d97706)",
          color: "var(--ink)",
          fontSize: "18px",
          fontWeight: "800",
          padding: "20px 48px",
          boxShadow: "0 10px 40px rgba(245, 158, 11, 0.4)",
          display: "inline-flex",
          alignItems: "center",
          gap: "12px",
          borderRadius: "50px",
          textTransform: "uppercase",
          letterSpacing: "1px"
        }}>
          {t.btn}
          <span style={{fontSize: "24px"}}>?</span>
        </a>
      </div>
    </section>
  );
};

export default Contestant;
