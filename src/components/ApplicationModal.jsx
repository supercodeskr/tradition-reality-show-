import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

const ApplicationModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    category: '',
    businessName: '',
    location: '',
    description: '',
    videoLink: ''
  });

  const categories = [
    "Textiles & Weaving", "Pottery & Ceramics", "Wood & Metalwork", 
    "Bamboo & Natural Fibers", "Jewelry & Ornaments", "Paper & Painting", 
    "Food & Agriculture", "Music & Instruments"
  ];

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API Call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setSubmitted(false);
      setFormData({
        fullName: '', phone: '', category: '', businessName: '', 
        location: '', description: '', videoLink: ''
      });
    }, 300);
  };

  const inputStyle = {
    width: "100%", padding: "16px", borderRadius: "12px", border: "1px solid rgba(160,31,40,0.2)",
    fontSize: "16px", outline: "none", background: "#ffffff", color: "var(--ink)", marginBottom: "20px"
  };

  const labelStyle = {
    display: "block", fontSize: "14px", fontWeight: "600", color: "var(--ink)", marginBottom: "8px"
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', 
          alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)' }}
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            style={{
              position: 'relative', width: '100%', maxWidth: '600px', background: 'var(--cream2)',
              borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
            }}
          >
            {/* Header */}
            <div style={{ background: 'var(--ink)', padding: '24px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ color: 'var(--cream)', fontSize: '20px', margin: 0 }}>Audition Application</h2>
              <button onClick={handleClose} style={{ background: 'transparent', border: 'none', color: 'var(--cream)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '40px 30px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <CheckCircle2 size={80} color="var(--marigold)" style={{ margin: '0 auto 20px' }} />
                  <h3 style={{ fontSize: '28px', color: 'var(--ink)', marginBottom: '16px' }}>Application Received!</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: '1.6', marginBottom: '30px' }}>
                    Thank you for applying to TRADITION. Our casting team will review your application and contact you if you are selected for the next round.
                  </p>
                  <button onClick={handleClose} className="btn btn-gold">Back to Home</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Progress Bar */}
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '30px' }}>
                    {[1, 2, 3].map(i => (
                      <div key={i} style={{ flex: 1, height: '6px', borderRadius: '3px', background: step >= i ? 'var(--madder)' : 'rgba(160,31,40,0.1)', transition: 'background 0.3s' }} />
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                        <h3 style={{ fontSize: '24px', color: 'var(--ink)', marginBottom: '24px' }}>Personal Details</h3>
                        <label style={labelStyle}>Full Name</label>
                        <input type="text" required style={inputStyle} placeholder="Ram Bahadur Biswakarma" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                        
                        <label style={labelStyle}>WhatsApp Number</label>
                        <input type="tel" required style={inputStyle} placeholder="+977 9800000000" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                        
                        <label style={labelStyle}>Location (District/City)</label>
                        <input type="text" required style={inputStyle} placeholder="Bhaktapur" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
                        
                        <div style={{ textAlign: 'right', marginTop: '20px' }}>
                          <button type="button" onClick={handleNext} className="btn" style={{ background: 'var(--ink)', color: '#fff', padding: '12px 30px' }}>Next <ChevronRight size={16} style={{display: 'inline', verticalAlign: 'middle'}}/></button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                        <h3 style={{ fontSize: '24px', color: 'var(--ink)', marginBottom: '24px' }}>Craft & Business</h3>
                        <label style={labelStyle}>Craft Category</label>
                        <select required style={inputStyle} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                          <option value="">Select a category</option>
                          {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        
                        <label style={labelStyle}>Business / Workshop Name (Optional)</label>
                        <input type="text" style={inputStyle} placeholder="Nepal Traditional Crafts" value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} />
                        
                        <label style={labelStyle}>Short Description of your Craft</label>
                        <textarea required rows="3" style={{...inputStyle, resize: 'none'}} placeholder="Tell us about what you make..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
                          <button type="button" onClick={handlePrev} className="btn btn-ghost" style={{ padding: '12px 30px' }}><ChevronLeft size={16} style={{display: 'inline', verticalAlign: 'middle'}}/> Back</button>
                          <button type="button" onClick={handleNext} className="btn" style={{ background: 'var(--ink)', color: '#fff', padding: '12px 30px' }}>Next <ChevronRight size={16} style={{display: 'inline', verticalAlign: 'middle'}}/></button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                        <h3 style={{ fontSize: '24px', color: 'var(--ink)', marginBottom: '24px' }}>Pitch Video</h3>
                        <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '20px' }}>
                          Please record a 1-2 minute video showing your craft and telling us why you want to join TRADITION. Upload it to YouTube (Unlisted) or Google Drive and paste the link below.
                        </p>
                        
                        <label style={labelStyle}>Video Link (YouTube / Drive)</label>
                        <input type="url" required style={inputStyle} placeholder="https://youtube.com/watch?v=..." value={formData.videoLink} onChange={e => setFormData({...formData, videoLink: e.target.value})} />
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                          <button type="button" onClick={handlePrev} className="btn btn-ghost" style={{ padding: '12px 30px' }}><ChevronLeft size={16} style={{display: 'inline', verticalAlign: 'middle'}}/> Back</button>
                          <button type="submit" className="btn btn-gold" style={{ padding: '12px 40px', fontSize: '18px' }}>Submit Audition</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ApplicationModal;
