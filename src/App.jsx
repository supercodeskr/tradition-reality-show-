import { useEffect, useState, useContext } from "react";
import { LanguageProvider, LanguageContext } from "./LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CraftCategories from "./components/CraftCategories";
import Journey from "./components/Journey";
import Partner from "./components/Partner";
import Contestant from "./components/Contestant";
import Team from "./components/Team";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import AdminDashboard from "./components/AdminDashboard";
import ApplicationModal from "./components/ApplicationModal";

const MainApp = ({ onOpenApplyModal }) => {
  const { language } = useContext(LanguageContext);
  
  return (
    <div className={language === "NP" ? "lang-np" : ""}>
      <Preloader />
      
      {/* Dhaka Theme Top Bar */}
      <div style={{
        height: "4px",
        width: "100%",
        background: "linear-gradient(90deg, #B91C1C, #ffffff, #F9FAFB, #B91C1C, #F59E0B, #ffffff, #B91C1C)",
        backgroundSize: "300% 300%",
        animation: "dhaka-glow 12s ease-in-out infinite",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999
      }}></div>
      
      <Navbar onOpenApplyModal={onOpenApplyModal} />
      <Hero />
      <About />
      <Team />
      <Journey />
      <CraftCategories />
      <Contestant onOpenApplyModal={onOpenApplyModal} />
      <Footer />
    </div>
  );
};

const SponsorPage = ({ onOpenApplyModal }) => {
  const { language } = useContext(LanguageContext);
  return (
    <div className={language === "NP" ? "lang-np" : ""}>
      <Preloader />
      <Navbar onOpenApplyModal={onOpenApplyModal} />
      <div style={{paddingTop: "80px"}}>
        <Partner />
      </div>
      <Footer />
    </div>
  );
};

function App() {
  const [currentRoute, setCurrentRoute] = useState("home");
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#/admin") {
        setCurrentRoute("admin");
      } else if (window.location.hash === "#/sponsor") {
        setCurrentRoute("sponsor");
      } else {
        setCurrentRoute("home");
      }
    };
    
    // Initial check
    handleHash();
    
    window.addEventListener("hashchange", handleHash);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll(".rv");
    elements.forEach((el) => io.observe(el));
    
    return () => {
      window.removeEventListener("hashchange", handleHash);
      elements.forEach((el) => io.unobserve(el));
    };
  }, [currentRoute]);

  if (currentRoute === "admin") {
    return <AdminDashboard />;
  }

  return (
    <LanguageProvider>
      {currentRoute === "sponsor" ? (
        <SponsorPage onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      ) : (
        <MainApp onOpenApplyModal={() => setIsApplyModalOpen(true)} />
      )}
      
      <ApplicationModal 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
      />
    </LanguageProvider>
  );
}

export default App;
