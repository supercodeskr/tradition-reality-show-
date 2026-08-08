import { useContext } from "react";
import { LanguageContext } from "../LanguageContext";
import { Scissors, Fingerprint, Hammer, TentTree, Diamond, Palette, Wheat, Music } from "lucide-react";

const CraftCategories = () => {
  const { language } = useContext(LanguageContext);

  const icons = {
    textiles: <Scissors size={32} strokeWidth={1.5} />,
    pottery: <Fingerprint size={32} strokeWidth={1.5} />,
    metal: <Hammer size={32} strokeWidth={1.5} />,
    bamboo: <TentTree size={32} strokeWidth={1.5} />,
    jewelry: <Diamond size={32} strokeWidth={1.5} />,
    paper: <Palette size={32} strokeWidth={1.5} />,
    food: <Wheat size={32} strokeWidth={1.5} />,
    music: <Music size={32} strokeWidth={1.5} />
  };

  const content = {
    EN: {
      title: "Nepal's Skill, The World's Market",
      cats: [
        { id: "textiles", title: "Textiles & Weaving", desc: "Dhaka, Allo, Pashmina, Hemp, Carpets." },
        { id: "pottery", title: "Pottery & Ceramics", desc: "Clay pots, Decorative ceramics, Eco-friendly tableware." },
        { id: "metal", title: "Wood & Metalwork", desc: "Wood carving, Copper/Brass, Singing bowls, Sculptures." },
        { id: "bamboo", title: "Bamboo & Natural Fibers", desc: "Bamboo, Cane, Jute, Sabai grass, Handmade baskets." },
        { id: "jewelry", title: "Jewelry & Ornaments", desc: "Traditional gold/silver jewelry, Beads, Bone/Horn crafts." },
        { id: "paper", title: "Paper & Painting", desc: "Lokta paper, Paubha, Thangka, Mithila art." },
        { id: "food", title: "Food & Agriculture", desc: "Tea, Honey, Spices, Himalayan herbs, Traditional foods." },
        { id: "music", title: "Music & Instruments", desc: "Sarangi, Madal, and traditional instrument makers." }
      ]
    },
    NP: {
      title: "नेपालको सीप, विश्वको बजार",
      cats: [
        { id: "textiles", title: "कपडा तथा बुनाइ", desc: "ढाका, अल्लो, पश्मिना, हेम्प, गलैंचा।" },
        { id: "pottery", title: "माटो तथा सिरामिक", desc: "माटाका भाँडा, सजावटी सिरामिक।" },
        { id: "metal", title: "काठ तथा धातु", desc: "काठ कुँदाइ, तामा/पित्तल, सिङ्गिङ बोल, मूर्तिकला।" },
        { id: "bamboo", title: "बाँस तथा प्राकृतिक फाइबर", desc: "बाँस, बेत, जुट, हस्तनिर्मित टोकरी।" },
        { id: "jewelry", title: "गहना तथा अलङ्कार", desc: "परम्परागत सुनचाँदीका गहना, मोती, हाड/सिङ शिल्प।" },
        { id: "paper", title: "कागज तथा चित्रकला", desc: "लोक्टा, पौभा, थाङ्का, मिथिला कला।" },
        { id: "food", title: "खाद्य तथा कृषि", desc: "चिया, मह, मसला, हिमाली जडीबुटी।" },
        { id: "music", title: "संगीत तथा वाद्ययन्त्र", desc: "सारङ्गी, मादल र परम्परागत वाद्य निर्माता।" }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="crafts" className="crafts" style={{background: 'var(--cream2)', padding: '100px 0'}}>
      <div className="wrap">
        <h2 className="stitle rv" style={{textAlign: "center", marginBottom: "60px", color: 'var(--ink)'}}>{t.title}</h2>
        <div className="cat-grid" style={{
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '24px'
        }}>
          {t.cats.map((c, i) => (
            <div key={i} className="cat rv" style={{
              background: '#ffffff',
              border: '1px solid rgba(160, 31, 40, 0.1)',
              padding: '30px',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
            }}>
              <div className="ic" style={{color: 'var(--marigold)', marginBottom: '16px', display: 'flex', justifyContent: 'center'}}>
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
