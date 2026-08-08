import { useContext } from 'react';
import { LanguageContext } from '../LanguageContext';

const About = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "What is TRADITION?",
      p1: "TRADITION is not just a television program; it is a movement to elevate Nepal’s traditional handicrafts, heritage businesses, and rural entrepreneurs to national and international platforms.",
      p2: "The deep identity of Nepal is kept alive in the hands of weavers, potters, metalsmiths, painters, and instrument makers. However, they lack market access, branding, and a national stage. Over the course of 10 weeks, artisans from across the country will face challenges in art, branding, and market testing. In the end, one will be crowned— \"Nepal's Best Traditional Entrepreneur\"!",
      pillarsTitle: "Our 5 Core Pillars",
      pillars: [
        { title: "Heritage", desc: "Respecting and preserving Nepal's traditional knowledge." },
        { title: "Skill", desc: "Showcasing artisanal craftsmanship and high-quality production." },
        { title: "Enterprise", desc: "Transforming raw skills into sustainable, profitable businesses." },
        { title: "Brand", desc: "Creating identity, packaging, and modern market presentation." },
        { title: "Community", desc: "Ensuring social impact, sustainability, and inclusivity." }
      ]
    },
    NP: {
      title: "TRADITION के हो?",
      p1: "TRADITION केवल एउटा टेलिभिजन कार्यक्रम होइन; यो नेपालको परम्परागत हस्तकला, सम्पदा व्यवसाय र ग्रामीण उद्यमीहरूलाई राष्ट्रिय तथा अन्तर्राष्ट्रिय मञ्चमा पुर्याउने एक अभियान हो।",
      p2: "बुनकर, कुमाल, धातुकर्मी, चित्रकार, र वाद्ययन्त्र निर्माताका हातमा नेपालको गहिरो पहिचान जीवित छ। तर उनीहरूसँग बजार पहुँच र ब्रान्डिङको कमी छ। १० हप्तासम्म चल्ने यस रियालिटी प्रतिस्पर्धामा देशभरका शिल्पीहरूले आफ्नो कला, ब्रान्डिङ, र बजार परीक्षणका चुनौतीहरूको सामना गर्नेछन्। अन्तमा, एक जनाले जित्नेछन्— \"नेपालको उत्कृष्ट परम्परागत उद्यमी\" को ताज!",
      pillarsTitle: "हाम्रा ५ मुख्य आधारस्तम्भहरू (Our Pillars)",
      pillars: [
        { title: "सम्पदा (Heritage)", desc: "नेपालको परम्परागत ज्ञानको सम्मान र संरक्षण।" },
        { title: "सिप (Skill)", desc: "हस्तकौशल, शिल्पकला र उत्पादनको गुणस्तर।" },
        { title: "उद्यम (Enterprise)", desc: "सीपलाई दिगो र नाफामूलक व्यवसायमा रूपान्तरण।" },
        { title: "ब्रान्ड (Brand)", desc: "पहिचान, प्याकेजिङ र आधुनिक बजार प्रस्तुति।" },
        { title: "समुदाय (Community)", desc: "सामाजिक प्रभाव, दिगोपना र समावेशिता।" }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="about" style={{background: 'var(--cream)', color: 'var(--ink)', padding: '120px 0'}}>
      <div className="wrap">
        <div style={{textAlign: 'center', maxWidth: '800px', margin: '0 auto 80px'}}>
          <div className="eyebrow" style={{justifyContent: 'center', color: 'var(--madder)', borderColor: 'rgba(160, 31, 40, 0.2)'}}>{t.title}</div>
          <h2 className="stitle rv" style={{fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--ink)', lineHeight: '1.4', marginBottom: '32px'}}>{t.p1}</h2>
          <p className="rv" style={{fontSize: '16px', color: 'var(--muted)', lineHeight: '1.8'}}>{t.p2}</p>
        </div>
        
        <h3 className="stitle rv" style={{textAlign: 'center', color: 'var(--madder)', fontSize: '24px', marginBottom: '40px'}}>{t.pillarsTitle}</h3>
        
        <div className="card-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px'}}>
          {t.pillars.map((pillar, i) => (
            <div key={i} className="info-card rv" style={{
              background: '#ffffff', 
              border: '1px solid rgba(160, 31, 40, 0.1)',
              padding: '40px 32px',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Subtle Dhaka Glow Effect on Hover */}
              <div className="dhaka-hover-glow" style={{
                position: 'absolute', inset: 0, opacity: 0, transition: 'opacity 0.4s',
                background: 'linear-gradient(45deg, rgba(185,28,28,0.05), rgba(245,158,11,0.05))',
                zIndex: 0
              }}></div>
              <div style={{position: 'relative', zIndex: 1}}>
                <h3 style={{fontSize: '20px', marginBottom: '16px', color: 'var(--ink)', fontWeight: '600'}}>{pillar.title}</h3>
                <p style={{color: 'var(--muted)', lineHeight: '1.7', fontSize: '15px'}}>{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
