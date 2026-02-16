import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/**
 * CONTACT PAGE - ULTRA PREMIUM BUILD
 * Features:
 * - True CSS-driven Floating Labels for the form.
 * - Interactive Glassmorphic Contact Cards with SVG iconography.
 * - Cinematic Form Submission Success State.
 * - Framed, live interactive Google Map with grayscale reveal.
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: 'Hair Treatment',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // 1. SCROLL TO TOP ON MOUNT
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "Contact Us | Advanced GroHair & GloSkin";
  }, []);

  // 2. FORM HANDLERS
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Premium Simulation of API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form and success state after 4 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', phone: '', treatment: 'Hair Treatment', message: '' });
      }, 4000);
    }, 2000);
  };

  return (
    <div className="bg-[#f8f9fa] min-h-screen font-sans">
      
      {/* --- PREMIUM CONTACT HERO --- */}
      <section className="relative pt-40 pb-32 bg-brand-dark overflow-hidden z-10">
        {/* Animated Abstract Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-brand-red/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-20%] -right-[10%] w-[50%] h-[50%] bg-[#c5a059]/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
        </div>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <nav className="flex justify-center items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-red mb-8 animate-reveal-up">
            <Link to="/" className="text-white/40 hover:text-brand-red transition-colors">Home</Link>
            <span className="text-white/20">/</span>
            <span>Contact Us</span>
          </nav>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 animate-reveal-up [animation-delay:100ms] tracking-tight">
            Get In <span className="text-brand-red italic">Touch.</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed animate-reveal-up [animation-delay:200ms]">
            Whether you have questions about our USFDA protocols or wish to schedule a comprehensive clinical assessment, our Valliyur team is ready to assist you.
          </p>
        </div>
      </section>

      {/* --- CONTACT INFO GRID (DITTO DATA) --- */}
      {/* -mt-16 pulls the cards up to overlap the dark header for that 3D luxury feel */}
      <section className="relative z-30 container mx-auto px-6 -mt-16 mb-24">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          
          {/* CARD 1: EMAIL */}
          <ContactCard 
            delay="300ms"
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
            title="Email Us" 
            detail="grohairgloskinvalliyur@gmail.com" 
            sub="Online Support 24/7"
            link="mailto:grohairgloskinvalliyur@gmail.com"
          />

          {/* CARD 2: ADDRESS */}
          <ContactCard 
            delay="400ms"
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
            title="Visit Clinic" 
            detail="273A/1, Ground Floor, Radhapuram Rd" 
            sub="Vadakku Valliyoor, TN 627117"
            link="https://maps.google.com" // Update with exact map link if available
          />

          {/* CARD 3: PHONE */}
          <ContactCard 
            delay="500ms"
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            }
            title="Call Us" 
            detail="+91 9786856789" 
            sub="Mon - Sat: 10AM - 8PM"
            link="tel:+919786856789"
          />

        </div>
      </section>

      {/* --- BOOKING FORM & MAP SECTION --- */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* LEFT: ULTRA PREMIUM BOOKING FORM */}
            <div className="bg-white p-10 md:p-14 rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.05)] border border-gray-100 animate-reveal-up relative overflow-hidden">
              
              {/* SUCCESS OVERLAY (Shows when form is submitted) */}
              <div className={`absolute inset-0 bg-white/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center transition-all duration-700 ${isSuccess ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6 scale-0 animate-[popIn_0.5s_forwards_0.2s]">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif font-bold text-brand-dark mb-2 text-center">Request Received</h3>
                <p className="text-gray-500 text-sm text-center max-w-xs">Our clinical coordinator will contact you shortly to confirm your consultation slot.</p>
              </div>

              {/* FORM HEADER */}
              <div className="mb-12">
                <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-[10px] block mb-3">Priority Access</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">Book Consultation.</h2>
              </div>

              {/* THE FORM */}
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <FloatingInput label="Full Name *" name="name" value={formData.name} onChange={handleChange} required />
                  <FloatingInput label="Place *" type="place" name="place" value={formData.place} onChange={handleChange} required />
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <FloatingInput label="Phone Number *" type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                  
                  {/* Custom Styled Select */}
                  <div className="relative group">
                    <select 
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      className="block py-3 px-0 w-full text-sm text-brand-dark bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:border-brand-red transition-colors duration-300 cursor-pointer"
                    >
                      <option value="Hair Treatment">Hair Treatment</option>
                      <option value="Skin Treatment">Skin Treatment</option>
                      <option value="General Consultation">Both Skin & Hair Treatment</option>
                    </select>
                    <label className="absolute top-0 left-0 text-[10px] text-brand-red font-bold uppercase tracking-widest transform -translate-y-4">Interested In</label>
                    <div className="absolute right-0 top-3 pointer-events-none text-gray-400 group-hover:text-brand-red transition-colors">
                      ▼
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <textarea 
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="block py-3 px-0 w-full text-sm text-brand-dark bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:border-brand-red peer transition-colors duration-300 resize-none"
                    placeholder=" "
                    required
                  />
                  <label 
                    htmlFor="message" 
                    className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand-red peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                  >
                    Describe your concern... *
                  </label>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-dark text-white font-bold text-xs uppercase tracking-[0.2em] py-5 rounded-sm hover:bg-brand-red transition-colors duration-500 flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <span className="relative z-10">Confirm Request</span>
                      <svg className="w-4 h-4 relative z-10 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* RIGHT: PREMIUM FRAMED MAP */}
            <div className="relative animate-reveal-up [animation-delay:200ms]">
               {/* Decorative offset box */}
               <div className="absolute top-6 -right-6 w-full h-full bg-brand-red/5 rounded-2xl -z-10" />
               
               {/* Map Container */}
               <div className="bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 h-[650px] relative overflow-hidden group">
                 {/* Live Map (Coordinates roughly point to Valliyur area in Tamil Nadu) */}
                 <iframe 
                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.5050186196236!2d77.6083884!3d8.3508003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04a919d701db8d%3A0xf63ebff2f4477d54!2sValliyur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                   width="100%" 
                   height="100%" 
                   style={{ border: 0, borderRadius: '12px' }} 
                   allowFullScreen="" 
                   loading="lazy" 
                   referrerPolicy="no-referrer-when-downgrade"
                   title="Valliyur Clinic Location"
                   className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-in-out"
                 />
                 
                 {/* Floating Glassmorphic Location Badge */}
                 <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-lg flex items-center justify-between transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                    <div>
                      <p className="text-[10px] text-brand-red font-bold uppercase tracking-widest mb-1">Valliyur Branch</p>
                      <p className="text-brand-dark font-bold text-sm">AdGroHair & GloSkin Clinic</p>
                    </div>
                    <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center hover:bg-brand-red transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </a>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

/* --- ULTRA PREMIUM SUB-COMPONENTS --- */

// Interactive Contact Cards
const ContactCard = ({ icon, title, detail, sub, link, delay }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 border border-gray-100 group flex flex-col items-center text-center animate-reveal-up"
    style={{ animationDelay: delay }}
  >
    <div className="w-16 h-16 rounded-full bg-[#f8f9fa] text-brand-dark flex items-center justify-center mb-6 group-hover:bg-brand-red group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner">
      {icon}
    </div>
    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-dark mb-3 group-hover:text-brand-red transition-colors duration-300">{title}</h3>
    <p className="text-gray-600 text-sm mb-2">{detail}</p>
    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-widest">{sub}</p>
  </a>
);

// Advanced Floating Input using CSS Peer Logic
const FloatingInput = ({ label, type = "text", name, value, onChange, required }) => (
  <div className="relative z-0 w-full group">
    <input 
      type={type} 
      name={name} 
      id={name} 
      value={value}
      onChange={onChange}
      className="block py-3 px-0 w-full text-sm text-brand-dark bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:ring-0 focus:border-brand-red peer transition-colors duration-300" 
      placeholder=" " 
      required={required} 
    />
    <label 
      htmlFor={name} 
      className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand-red peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
    >
      {label}
    </label>
  </div>
);

// Add this to your index.css to handle the success pop-in animation
// @keyframes popIn {
//   0% { transform: scale(0); opacity: 0; }
//   80% { transform: scale(1.1); opacity: 1; }
//   100% { transform: scale(1); opacity: 1; }
// }

export default Contact;