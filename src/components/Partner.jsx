import { useContext } from 'react';
import { LanguageContext } from '../LanguageContext';

const Partner = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "The Opportunity for Diaspora Leadership",
      tagline: "日本で築いた力を、ネパールの技と未来へ (The power built in Japan, invested in Nepal's skills and future)",
      p: "This is a unique opportunity for Nepali entrepreneurs, business owners, and investors scattered across the globe, especially in Japan. By partnering with TRADITION, you don't just preserve Nepal's heritage, but you help build a commercial ecosystem to bring Nepali products to the international market (Made in Nepal for Japan/World).",
      benefitsTitle: "Benefits of Partnership:",
      b1: "High brand visibility on national television and digital platforms.",
      b2: "CSR and measurable social impact.",
      b3: "New trade routes for handmade Nepali products.",
      btn: "Download Sponsorship Deck"
    },
    NP: {
      title: "डायस्पोराले नेतृत्व गर्ने अवसर",
      tagline: "日本で築いた力を、ネパールの技と未来へ (जापानमा बनाएको शक्ति, नेपालको सिप र भविष्यमा लगानी)",
      p: "जापान लगायत विश्वभर छरिएर रहेका नेपाली उद्यमी, व्यवसायी र लगानीकर्ताहरूका लागि यो एउटा विशेष अवसर हो। TRADITION सँग जोडिँदा तपाईंले नेपालको सम्पदा संरक्षण मात्र गर्नुहुन्न, बरु नेपाली उत्पादनलाई अन्तर्राष्ट्रिय बजार (Made in Nepal for Japan/World) मा ल्याउने एउटा व्यावसायिक इकोसिस्टम तयार गर्नुहुनेछ।",
      benefitsTitle: "साझेदारीका फाइदाहरू:",
      b1: "राष्ट्रिय टेलिभिजन र डिजिटल प्लेटफर्ममा तपाईंको ब्रान्डको उच्च दृश्यता (Brand Visibility)।",
      b2: "सीएसआर (CSR) र मापनयोग्य सामाजिक प्रभाव।",
      b3: "हस्तनिर्मित नेपाली उत्पादनहरूको लागि नयाँ व्यापारिक मार्ग।",
      btn: "स्पोन्सरसिप प्रस्ताव डाउनलोड गर्नुहोस्"
    }
  };

  const t = content[language];

  return (
    <section id="sponsor" className="sec-light" style={{background: '#fcfaf6'}}>
      <div className="wrap">
        <div className="sp-grid">
          <div className="rv">
            <h2 className="stitle">{t.title}</h2>
            <p className="jp-tag" style={{color: 'var(--madder)', fontWeight: 'bold', fontSize: '18px', marginBottom: '24px'}}>{t.tagline}</p>
            <p style={{fontSize: '18px', lineHeight: '1.7', color: 'var(--muted)', marginBottom: '32px'}}>{t.p}</p>
            
            <h4 style={{fontSize: '20px', marginBottom: '16px', color: 'var(--ink)'}}>{t.benefitsTitle}</h4>
            <ul style={{listStyle: 'none', padding: 0, marginBottom: '40px'}}>
              <li style={{marginBottom: '12px', fontSize: '16px', color: 'var(--muted)', display: 'flex', gap: '10px'}}><span style={{color: 'var(--brass)'}}>✔</span> {t.b1}</li>
              <li style={{marginBottom: '12px', fontSize: '16px', color: 'var(--muted)', display: 'flex', gap: '10px'}}><span style={{color: 'var(--brass)'}}>✔</span> {t.b2}</li>
              <li style={{marginBottom: '12px', fontSize: '16px', color: 'var(--muted)', display: 'flex', gap: '10px'}}><span style={{color: 'var(--brass)'}}>✔</span> {t.b3}</li>
            </ul>
            <a href="#" className="btn btn-dark">{t.btn}</a>
          </div>
          <div className="rv" style={{padding: '40px', background: 'var(--cream)', borderRadius: '24px', boxShadow: '0 20px 60px rgba(0,0,0,0.05)'}}>
            {/* Visual representation of diaspora bridge */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
              <div style={{height: '120px', background: 'var(--ink)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brass)', fontSize: '24px', fontWeight: 'bold'}}>NEPAL</div>
              <div style={{textAlign: 'center', color: 'var(--madder)', fontSize: '24px'}}>↓↑</div>
              <div style={{height: '120px', background: '#D93841', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '24px', fontWeight: 'bold'}}>JAPAN</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partner;
