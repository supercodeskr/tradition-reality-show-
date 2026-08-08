import { useContext } from 'react';
import { LanguageContext } from '../LanguageContext';

const Hero = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      eyebrow: "Nepal's First Traditional Entrepreneurship Reality Show",
      title1: "Where Heritage Meets",
      title2: "Enterprise.",
      lead: "A grand movement to bring the hidden handicrafts, culture, and traditional skills from the corners of Nepal to modern businesses and international markets— TRADITION.",
      sub: "From Tradition to Enterprise, From Skill to Dignity.",
      btn1: "Discover More",
      btn2: "Watch Teaser",
      scroll: "Scroll"
    },
    NP: {
      eyebrow: "नेपालको पहिलो परम्परागत उद्यमशीलता रियालिटी शो।",
      title1: "सम्पदा र उद्यमको",
      title2: "मिलन",
      lead: "नेपालको कुनाकाप्चामा लुकेका हस्तकला, संस्कृति र परम्परागत सीपलाई आधुनिक व्यवसाय र अन्तर्राष्ट्रिय बजारसम्म पुर्याउने महाअभियान— TRADITION।",
      sub: "परम्पराबाट उद्यम, सिपबाट सम्मान।",
      btn1: "कार्यक्रमको बारेमा जान्नुहोस्",
      btn2: "भिडियो हेर्नुहोस्",
      scroll: "तल सार्नुहोस्"
    }
  };

  const t = content[language];

  return (
    <>
      <header className="hero">
        <div className="glow"></div>
        <div className="wrap">
          <div className="hero-content" style={{textAlign: 'center', maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div className="eyebrow">{t.eyebrow}</div>
            <h1 style={{marginBottom: '10px'}}>{t.title1} <span className="hl">{t.title2}</span></h1>
            
            {/* Cinematic Video Player Prominently Centered */}
            <div className="video-wrapper rv" style={{margin: '30px auto 40px', width: '100%', maxWidth: '800px'}}>
              <div className="video-thumbnail" style={{padding: 0, border: 'none', background: 'var(--ink)'}}>
                <video 
                  src="/herovideo.mp4" 
                  poster="/craft1.jpg"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px', display: 'block'}}
                />
              </div>
            </div>

            <p className="lead" style={{maxWidth: '700px', margin: '0 auto 16px'}}>{t.lead}</p>
            <p className="sub" style={{marginBottom: '0'}}>{t.sub}</p>
            
            <div className="hero-cta" style={{justifyContent: 'center', width: '100%'}}>
              <a href="#about" className="btn btn-gold">{t.btn1} <span className="ar">&rarr;</span></a>
              <a href="#about" className="btn btn-ghost">{t.btn2}</a>
            </div>
          </div>
        </div>
        <div className="scrolldown"><span>{t.scroll}</span><span className="l"></span></div>
      </header>

      <div className="marquee">
        <div className="mtrack">
          <span>Dhaka Weaving <b>·</b> Singing Bowls <b>·</b> Lokta Paper <b>·</b> Thangka <b>·</b> Pashmina <b>·</b> Sarangi <b>·</b> Mithila Art <b>·</b> Pottery <b>·</b> </span>
          <span>Dhaka Weaving <b>·</b> Singing Bowls <b>·</b> Lokta Paper <b>·</b> Thangka <b>·</b> Pashmina <b>·</b> Sarangi <b>·</b> Mithila Art <b>·</b> Pottery <b>·</b> </span>
        </div>
      </div>
    </>
  );
};

export default Hero;
