import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background animation
      gsap.fromTo(
        '.cta-bg',
        { opacity: 0, scale: 1.2 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Headline animation
      gsap.fromTo(
        '.cta-headline',
        { y: 60, rotateX: 45, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Subtitle animation
      gsap.fromTo(
        '.cta-subtitle',
        { opacity: 0, filter: 'blur(10px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          delay: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Button animation
      gsap.fromTo(
        '.cta-button',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          delay: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Trust indicators animation
      gsap.fromTo(
        '.cta-trust',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          delay: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Floating shapes
      gsap.fromTo(
        '.floating-shape',
        { scale: 0, rotate: 0 },
        {
          scale: 1,
          rotate: 45,
          duration: 0.6,
          stagger: 0.1,
          delay: 1.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="cta-bg absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-dark via-dark to-dark" />
        
        {/* Animated Mesh Gradient */}
        <div className="absolute inset-0 opacity-50">
          <div 
            className="absolute inset-0 animate-spin-slow"
            style={{
              background: 'radial-gradient(ellipse at 30% 20%, rgba(231, 166, 92, 0.15) 0%, transparent 50%)',
            }}
          />
          <div 
            className="absolute inset-0 animate-spin-slow"
            style={{
              background: 'radial-gradient(ellipse at 70% 80%, rgba(29, 76, 91, 0.2) 0%, transparent 50%)',
              animationDirection: 'reverse',
              animationDuration: '25s',
            }}
          />
        </div>
      </div>

      {/* Floating Shapes */}
      <div className="floating-shape absolute top-20 left-[10%] w-8 h-8 border border-gold/30 rotate-45 hidden lg:block" />
      <div className="floating-shape absolute top-32 right-[15%] w-6 h-6 bg-teal-dark/30 rotate-12 hidden lg:block" />
      <div className="floating-shape absolute bottom-24 left-[20%] w-10 h-10 border border-teal-medium/20 rotate-12 hidden lg:block" />
      <div className="floating-shape absolute bottom-16 right-[10%] w-4 h-4 bg-gold/20 rotate-45 hidden lg:block" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="cta-headline font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6 perspective-1000">
          {t('cta.title')}
        </h2>

        {/* Subtitle */}
        <p className="cta-subtitle text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10">
          {t('cta.subtitle')}
        </p>

        {/* CTA Button */}
        <div className="cta-button mb-8">
          <button className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4 group animate-pulse-glow">
            {t('cta.button')}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { key: 'cta.trial', icon: Check },
            { key: 'cta.nocard', icon: Check },
            { key: 'cta.cancel', icon: Check },
          ].map(({ key, icon: Icon }) => (
            <div key={key} className="cta-trust flex items-center gap-2 text-white/50">
              <Icon className="w-4 h-4 text-gold" />
              <span className="text-sm">{t(key)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
