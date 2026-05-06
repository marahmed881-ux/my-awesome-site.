import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Mail, ArrowRight, Check } from 'lucide-react';

const LandingPage = () => {
  const [formState, setFormState] = useState({ email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  // Parallax effects
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  // Product section parallax
  const productY = useTransform(scrollY, [800, 1400], [100, -100]);
  const productRotate = useTransform(scrollY, [800, 1400], [0, 5]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  // Reveal animation for elements
  const RevealText = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, delay }}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <div ref={containerRef} className="bg-black text-white overflow-hidden">
      {/* Navigation */}
      <motion.nav 
        className="fixed top-0 w-full z-50 border-b border-white/5 backdrop-blur-md bg-black/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            className="text-2xl font-light tracking-tight"
            whileHover={{ letterSpacing: '0.1em' }}
            transition={{ duration: 0.3 }}
          >
            APEX
          </motion.div>
          <div className="hidden md:flex gap-8 text-sm text-white/60">
            {['Product', 'Features', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className="hover:text-white transition-colors duration-300"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Background gradient blur */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          {/* Main heading with staggered reveals */}
          <div className="mb-8 overflow-hidden">
            <motion.h1
              className="text-7xl md:text-8xl font-light tracking-tighter mb-6"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              Redefine
            </motion.h1>
          </div>

          <div className="mb-8 overflow-hidden">
            <motion.h1
              className="text-7xl md:text-8xl font-light tracking-tighter mb-6 bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            >
              Digital Excellence
            </motion.h1>
          </div>

          <motion.p
            className="text-lg md:text-xl text-white/60 mb-12 font-light leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Experience the future of premium digital products. Crafted with precision, designed for impact.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <motion.button
              className="relative px-8 py-4 text-sm font-light tracking-widest border border-white/30 hover:border-white/60 transition-colors duration-300 group"
              whileHover={{ 
                backgroundColor: 'rgba(255,255,255,0.05)',
                letterSpacing: '0.2em'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-3">
                Explore Now
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight size={16} />
                </motion.span>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent pointer-events-none"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border border-white/30 rounded-full flex items-center justify-center">
              <motion.div
                className="w-1 h-2 bg-white/60 rounded-full"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Product Section with Parallax */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <RevealText delay={0}>
            <h2 className="text-5xl md:text-6xl font-light tracking-tight mb-4">
              Premium Features
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-white/50 text-lg mb-20 max-w-2xl">
              Every element crafted with intention. Every interaction refined to perfection.
            </p>
          </RevealText>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {[
              {
                title: 'Lightning Fast',
                description: 'Optimized performance across all devices with instant load times.',
                icon: '⚡'
              },
              {
                title: 'Seamless Design',
                description: 'Elegant interfaces that feel natural and intuitive to use.',
                icon: '✨'
              },
              {
                title: 'Secure & Reliable',
                description: 'Enterprise-grade security with 99.99% uptime guarantee.',
                icon: '🔒'
              },
              {
                title: 'Global Scale',
                description: 'Distributed infrastructure serving millions worldwide.',
                icon: '🌍'
              }
            ].map((feature, idx) => (
              <RevealText key={idx} delay={0.3 + idx * 0.1}>
                <motion.div
                  className="p-8 border border-white/10 hover:border-white/20 rounded-lg transition-all duration-300 group cursor-pointer"
                  whileHover={{ 
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    y: -5
                  }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-light mb-3">{feature.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </RevealText>
            ))}
          </div>

          {/* Parallax Product Display */}
          <motion.div
            className="relative h-96 md:h-screen flex items-center justify-center mt-32"
            style={{ y: productY }}
          >
            <motion.div
              className="relative"
              style={{ rotate: productRotate }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 rounded-2xl blur-3xl" />
              <div className="relative border border-white/20 rounded-2xl p-12 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm">
                <div className="w-full h-64 md:h-96 bg-gradient-to-br from-white/10 to-transparent rounded-lg flex items-center justify-center">
                  <motion.div
                    animate={{ 
                      y: [0, -20, 0],
                      rotateZ: [0, 2, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="text-6xl"
                  >
                    🚀
                  </motion.div>
                </div>
                <p className="text-center text-white/50 mt-8 text-sm">
                  Next-generation product showcase
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-32 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <RevealText>
            <h2 className="text-5xl md:text-6xl font-light tracking-tight mb-4">
              Let's Connect
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-white/50 text-lg mb-12">
              Ready to elevate your digital presence? Get in touch and let's create something extraordinary together.
            </p>
          </RevealText>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Email Input */}
            <div className="relative">
              <motion.input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formState.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 outline-none focus:border-white/30 transition-all duration-300"
                whileFocus={{ borderColor: 'rgba(255,255,255,0.3)' }}
              />
            </div>

            {/* Message Input */}
            <div className="relative">
              <motion.textarea
                name="message"
                placeholder="Tell us about your project..."
                value={formState.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 outline-none focus:border-white/30 transition-all duration-300 resize-none"
                whileFocus={{ borderColor: 'rgba(255,255,255,0.3)' }}
              />
            </div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.button
                type="submit"
                className="relative w-full py-4 bg-white text-black font-light tracking-widest rounded-lg overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative flex items-center justify-center gap-2">
                  {submitted ? (
                    <>
                      <Check size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Mail size={18} />
                      Send Message
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>

            {/* Form note */}
            <p className="text-xs text-white/40 text-center">
              We'll get back to you within 24 hours.
            </p>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="border-t border-white/5 py-12 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© 2024 APEX. All rights reserved.</p>
          <div className="flex gap-6 mt-6 md:mt-0">
            {['Privacy', 'Terms', 'Contact'].map((link) => (
              <a key={link} href="#" className="hover:text-white/60 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default LandingPage;