import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import ReactGA from 'react-ga4';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Nadeem-WebDev', icon: FiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nadeem-shaikh-1035a4345/', icon: FiLinkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/nadeem_7_shaikh/', icon: FiInstagram },
  { label: 'Email', href: 'mailto:nadeem786shaikh92@gmail.com', icon: Mail },
];

export const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' }); 
      
      ReactGA.event({
        category: "Lead",
        action: "Form Submitted",
        label: "Contact Section"
      });

      setTimeout(() => setStatus('idle'), 3000); 
    } catch (error) {
      console.error("Form Submission Error:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="w-full py-16 md:py-20 bg-card flex justify-center relative z-20">
      <div className="w-full max-w-3xl mx-auto px-6">
        
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-fg mb-6 tracking-tight">Let's Build Together</h2>
          <p className="text-muted text-lg md:text-xl">Ready to scale? Drop your details and let's discuss your project.</p>
        </div>

        <motion.form 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          onSubmit={handleSubmit}
          className="w-full bg-inset border border-contrast/10 rounded-[2rem] p-8 md:p-12 shadow-2xl flex flex-col"
        >
          <div className="space-y-6 mb-10 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="w-full">
                <label htmlFor="contact-name" className="block text-sm font-medium text-fg-soft mb-3">Name</label>
                <input 
                  id="contact-name" type="text" name="name" autoComplete="name" required value={formData.name} onChange={handleChange}
                  className="w-full px-5 py-4 bg-page border border-contrast/10 rounded-xl text-fg placeholder-subtle focus:outline-none focus:border-orange-500 transition-colors" 
                  placeholder="John Doe" 
                />
              </div>
              <div className="w-full">
                <label htmlFor="contact-email" className="block text-sm font-medium text-fg-soft mb-3">Email</label>
                <input 
                  id="contact-email" type="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange}
                  className="w-full px-5 py-4 bg-page border border-contrast/10 rounded-xl text-fg placeholder-subtle focus:outline-none focus:border-orange-500 transition-colors" 
                  placeholder="john@example.com" 
                />
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="contact-message" className="block text-sm font-medium text-fg-soft mb-3">Message</label>
              <textarea 
                id="contact-message" rows={5} name="message" required value={formData.message} onChange={handleChange}
                className="w-full px-5 py-4 bg-page border border-contrast/10 rounded-xl text-fg placeholder-subtle focus:outline-none focus:border-orange-500 transition-colors resize-none" 
                placeholder="Tell me about your business goals..." 
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={status === 'submitting' || status === 'success'}
            className={`w-full py-5 rounded-xl text-white font-bold text-lg transition-all flex justify-center items-center gap-2 shadow-lg 
              ${status === 'success' ? 'bg-emerald-500 shadow-emerald-500/20' : 
                status === 'error' ? 'bg-red-500' : 
                'bg-gradient-to-r from-orange-500 to-rose-500 hover:opacity-90 shadow-orange-500/20'}
            `}
          >
            {status === 'submitting' && <Loader2 className="w-6 h-6 animate-spin" />}
            {status === 'success' && <CheckCircle2 className="w-6 h-6" />}
            {status === 'idle' && <Send className="w-6 h-6" />}
            
            {status === 'submitting' ? 'Sending...' : 
             status === 'success' ? 'Message Sent!' : 
             status === 'error' ? 'Error. Try Again' : 'Send Message'}
          </button>
        </motion.form>

        <div className="flex justify-center gap-6 mt-12 md:mt-14">
          {socialLinks.map(({ label, href, icon: Icon }) => {
            const external = href.startsWith('http');
            return (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="group relative overflow-hidden p-4 flex items-center justify-center rounded-2xl bg-inset border border-contrast/10 text-muted hover:text-amber-500 shadow-lg hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Same whole-tile glow as the tech stack cards */}
                <span className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle,rgba(249,115,22,0.35),rgba(244,63,94,0.12)_55%,transparent_80%)]" />
                <Icon className="relative w-6 h-6 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(245,158,11,0.8)] transition-all duration-300" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};