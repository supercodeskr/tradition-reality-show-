import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";

const CraftCategories = () => {
  const { language } = useContext(LanguageContext);

  const icons = {
    textiles: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="19" x2="20" y2="19"></line><line x1="4" y1="5" x2="20" y2="5"></line><path d="M7 5v14"></path><path d="M17 5v14"></path><path d="M12 5v14"></path><path d="M4 12h16"></path></svg>,
    pottery: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v3.3a4.1 4.1 0 0 0 -1.7 1.8l-1.3 2.9a8 8 0 0 0 -.3 6v1c0 1.1 2.2 2 5 2s5 -.9 5 -2v-1a8 8 0 0 0 -.3 -6l-1.3 -2.9a4.1 4.1 0 0 0 -1.7 -1.8v-3.3"></path><line x1="8" y1="2" x2="16" y2="2"></line><line x1="7" y1="19" x2="17" y2="19"></line></svg>,
    metal: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 12l-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 010-3L12 9"></path><path d="M17.64 15L22 10.64"></path><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16 4.6V3.75c0-.85-.33-1.65-.93-2.25L13.82 1.2"></path><path d="M10.64 6l-4.28 4.28"></path></svg>,
    bamboo: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>,
    jewelry: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"></path><path d="M11 3 8 9l4 13"></path><path d="M12.5 3 16 9l-4 13"></path><path d="M2 9h20"></path></svg>,
    paper: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>,
    food: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>,
    beauty: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
    music: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
  };

  const content = {
    EN: {
      title: "Nepal's Skill, The World's Market",
      cats: [
        { id: "textiles", title: "Textiles & Weaving", desc: "Dhaka, Allo, Wool, Pashmina, Carpet, Hemp." },
        { id: "pottery", title: "Pottery & Ceramics", desc: "Clay pots, tiles, decorative ceramics." },
        { id: "metal", title: "Wood & Metal Craft", desc: "Woodcarving, copper/brass work, sculpture." },
        { id: "bamboo", title: "Bamboo & Natural Fiber", desc: "Bamboo products, cane, jute, sabai grass." },
        { id: "jewelry", title: "Jewelry & Ornaments", desc: "Traditional jewelry, bead work, bone/horn craft." },
        { id: "paper", title: "Paper & Painting", desc: "Lokta paper, Paubha, Thangka, Mithila art." },
        { id: "food", title: "Food & Agriculture", desc: "Traditional food products, spices, pickles, tea, honey, oils." },
        { id: "beauty", title: "Beauty & Wellness", desc: "Natural cosmetics, herbal products, essential oils." },
        { id: "music", title: "Music & Instruments", desc: "Sarangi, madal, Pance baja, traditional musicians." }
      ]
    },
    NP: {
      title: "??????? ???, ??????? ????",
      cats: [
        { id: "textiles", title: "???? ??? ?????", desc: "????, ?????, ??, ???????, ??????, ??????" },
        { id: "pottery", title: "???? ??? ???????", desc: "?????? ?????, ????, ?????? ????????" },
        { id: "metal", title: "??? ??? ????", desc: "??? ??????, ????/??????, ??????????" },
        { id: "bamboo", title: "???? ??? ????????? ?????", desc: "?????? ???????, ???, ???, ?????? ?????" },
        { id: "jewelry", title: "???? ??? ???????", desc: "????????? ????, ????, ???/??? ??????" },
        { id: "paper", title: "???? ??? ????????", desc: "?????? ????, ????, ??????, ?????? ????" },
        { id: "food", title: "????? ??? ????", desc: "????????? ?????, ????, ????, ????, ??, ????" },
        { id: "beauty", title: "???????? ??? ?????????", desc: "????????? ???????? ???????, ???????, ???????? ????" },
        { id: "music", title: "????? ??? ???????????", desc: "???????, ????, ?????????, ????????? ????? ?????????" }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="crafts" className="crafts" style={{background: 'var(--cream2)', padding: '100px 0'}}>
      <div className="wrap">
        <h2 className="stitle rv" style={{textAlign: "center", marginBottom: "60px", color: 'var(--ink)'}}>{t.title}</h2>
        <div className="cat-grid">
          {t.cats.map((c, i) => (
            <div key={i} className="cat rv" style={{
              background: '#ffffff',
              border: '1px solid rgba(160, 31, 40, 0.1)',
              padding: '30px',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
            }}>
              <div className="ic" style={{color: 'var(--marigold)', marginBottom: '16px'}}>
                {icons[c.id]}
              </div>
              <h3 style={{color: 'var(--ink)', fontSize: '20px', marginBottom: '12px'}}>{c.title}</h3>
              <p style={{color: 'var(--muted)', fontSize: '15px'}}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftCategories;
