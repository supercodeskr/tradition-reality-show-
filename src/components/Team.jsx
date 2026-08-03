import { useContext } from 'react';
import { LanguageContext } from '../LanguageContext';

const Team = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      title: "Organizers & Production Team",
      company: "Production Company: Serve International Pvt. Ltd.",
      desc: "We are an organization dedicated to Nepali art, culture, and media production. Our goal is to create high-quality and meaningful content in Nepali media.",
      rk: "R.K. Sunar - Creator & Executive Producer",
      deepak: "Deepak Nepali - Director"
    },
    NP: {
      title: "आयोजक तथा निर्माण टोली",
      company: "निर्माता कम्पनी: सर्भ इन्टरनेशनल प्रा.लि. (Serve International Pvt. Ltd.)",
      desc: "हामी नेपाली कला, संस्कृति र मिडिया उत्पादनमा समर्पित संस्था हौं। हाम्रो लक्ष्य नेपाली मिडियामा गुणस्तरीय र अर्थपूर्ण कन्टेन्ट निर्माण गर्नु हो।",
      rk: "आर.के. सुनार (R.K. Sunar) - सिर्जनाकर्ता तथा कार्यकारी निर्माता",
      deepak: "दीपक नेपाली (Deepak Nepali) - निर्देशक"
    }
  };

  const t = content[language];

  return (
    <section id="team" className="sec-light" style={{background: 'var(--cream)'}}>
      <div className="wrap" style={{textAlign: 'center'}}>
        <h2 className="stitle rv">{t.title}</h2>
        <h3 className="rv" style={{color: 'var(--madder)', marginBottom: '16px'}}>{t.company}</h3>
        <p className="rv" style={{maxWidth: '700px', margin: '0 auto 32px', color: 'var(--muted)', fontSize: '18px', lineHeight: '1.6'}}>{t.desc}</p>
        
        <div className="card-grid" style={{maxWidth: '800px', margin: '0 auto'}}>
          <div className="info-card rv" style={{textAlign: 'center'}}>
            <div style={{width: '80px', height: '80px', background: 'var(--brass)', borderRadius: '50%', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: 'var(--ink)'}}>RK</div>
            <h3 style={{fontSize: '18px', marginBottom: '8px', color: 'var(--ink)'}}>{t.rk.split(' - ')[0]}</h3>
            <p style={{color: 'var(--madder)', fontWeight: '600'}}>{t.rk.split(' - ')[1]}</p>
          </div>
          <div className="info-card rv" style={{textAlign: 'center'}}>
            <div style={{width: '80px', height: '80px', background: 'var(--brass)', borderRadius: '50%', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: 'var(--ink)'}}>DN</div>
            <h3 style={{fontSize: '18px', marginBottom: '8px', color: 'var(--ink)'}}>{t.deepak.split(' - ')[0]}</h3>
            <p style={{color: 'var(--madder)', fontWeight: '600'}}>{t.deepak.split(' - ')[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
