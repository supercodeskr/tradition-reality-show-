import { useContext } from 'react';
import { LanguageContext } from '../LanguageContext';

const Footer = () => {
  const { language } = useContext(LanguageContext);

  const content = {
    EN: {
      stay: "Stay Connected with Our Tradition!",
      contact: "Contact Details:",
      address: "Serve International Pvt. Ltd. | Kathmandu, Nepal",
      rights: "© 2026 TRADITION / Serve International Pvt. Ltd. | All Rights Reserved."
    },
    NP: {
      stay: "हाम्रो परम्परासँग जोडिनुहोस्!",
      contact: "सम्पर्क विवरण:",
      address: "सर्भ इन्टरनेशनल प्रा.लि. | काठमाडौं, नेपाल",
      rights: "© 2026 TRADITION / Serve International Pvt. Ltd. | सर्वाधिकार सुरक्षित।"
    }
  };

  const t = content[language];

  const icons = {
    fb: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>,
    ig: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
    yt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>,
    tk: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>,
    pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
    phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
    mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
  };

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="fg">
          <div className="logo">
            <span className="mk"><svg><use href="#loom-mark"/></svg></span>
            <span className="txt"><span className="n">TRADITION</span><span className="t">Serve International</span></span>
          </div>
          <div>
            <div className="fh">{t.stay}</div>
            <div style={{display: 'flex', gap: '16px', marginTop: '16px'}}>
              <a href="#" className="social-btn">{icons.fb}</a>
              <a href="#" className="social-btn">{icons.ig}</a>
              <a href="#" className="social-btn">{icons.yt}</a>
              <a href="#" className="social-btn">{icons.tk}</a>
            </div>
          </div>
          <div>
            <div className="fh">{t.contact}</div>
            <div className="contact-list">
              <p><span className="c-ic">{icons.pin}</span> {t.address}</p>
              <p><span className="c-ic">{icons.phone}</span> Nepal: +977 9709157500</p>
              <p><span className="c-ic">{icons.phone}</span> Japan: +81 8030293495</p>
              <p><span className="c-ic">{icons.mail}</span> Thetradition026@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="fb">
          <div>{t.rights}</div>
          <div style={{display: 'flex', gap: '20px'}}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
