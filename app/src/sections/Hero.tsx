import { useEffect, useRef } from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';

export default function Hero() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animations with staggered character reveal
      titleRefs.current.forEach((title, index) => {
        if (title) {
          gsap.fromTo(
            title,
            { y: 100, opacity: 0, rotateX: 90 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 0.8,
              delay: 0.5 + index * 0.2,
              ease: 'expo.out',
            }
          );
        }
      });

      // Subtitle animation
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0, filter: 'blur(10px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.7,
            delay: 1.4,
            ease: 'power2.out',
          }
        );
      }

      // CTA buttons animation
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current.children,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: 1.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
          }
        );
      }

      // Dashboard 3D entrance
      if (dashboardRef.current) {
        gsap.fromTo(
          dashboardRef.current,
          { z: -500, rotateY: 25, opacity: 0 },
          {
            z: 0,
            rotateY: 5,
            opacity: 1,
            duration: 1.2,
            delay: 1.2,
            ease: 'expo.out',
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Mouse move handler for 3D tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dashboardRef.current) return;
    
    const rect = dashboardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateX = ((e.clientY - centerY) / rect.height) * -5;
    const rotateY = ((e.clientX - centerX) / rect.width) * 8;
    
    gsap.to(dashboardRef.current, {
      rotateX,
      rotateY,
      duration: 0.1,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = () => {
    if (!dashboardRef.current) return;
    gsap.to(dashboardRef.current, {
      rotateX: 0,
      rotateY: 5,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-dark pt-20"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-teal-dark/30 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-gold/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-medium/20 rounded-full blur-[150px] animate-float-slow animation-delay-500" />
        
        {/* Particle Network (CSS-based) */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/40 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 animate-fade-in">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm text-white/80">AI-Powered Financial Intelligence</span>
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-tight perspective-1000">
              <span
                ref={(el) => { titleRefs.current[0] = el; }}
                className="block overflow-hidden"
              >
                <span className="inline-block">{t('hero.title1')}</span>
              </span>
              <span
                ref={(el) => { titleRefs.current[1] = el; }}
                className="block overflow-hidden"
              >
                <span className="inline-block gradient-text">{t('hero.title2')}</span>
              </span>
              <span
                ref={(el) => { titleRefs.current[2] = el; }}
                className="block overflow-hidden"
              >
                <span className="inline-block">{t('hero.title3')}</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-lg text-white/60 max-w-lg leading-relaxed"
            >
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button className="btn-primary flex items-center gap-2 group">
                {t('hero.cta.primary')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary flex items-center gap-2 group">
                <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {t('hero.cta.secondary')}
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-dark to-teal-medium border-2 border-dark flex items-center justify-center text-xs text-white font-medium"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-white/50">2,000+ Businesses</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-white/50">4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div
            className="relative perspective-1000 hidden lg:block"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              ref={dashboardRef}
              className="relative preserve-3d"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Dashboard Card */}
              <div className="relative rounded-2xl overflow-hidden bg-dark-gray border border-white/10 shadow-2xl animate-float">
                {/* Dashboard Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-dark-medium border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-white/40">FinHealth AI Dashboard</span>
                  </div>
                </div>
                
                {/* Dashboard Content */}
                <div className="p-6 space-y-6">
                  {/* Metric Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Revenue', value: '₹24.5L', change: '+12.5%', positive: true },
                      { label: 'Profit', value: '₹5.6L', change: '+28.4%', positive: true },
                    ].map((metric, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <p className="text-xs text-white/50 mb-1">{metric.label}</p>
                        <p className="text-xl font-display font-semibold text-white">{metric.value}</p>
                        <span className={`text-xs ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                          {metric.change}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Chart Placeholder */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-xs text-white/50 mb-3">Cash Flow Trend</p>
                    <div className="flex items-end gap-2 h-24">
                      {[40, 55, 45, 70, 60, 80, 75, 90, 85, 95, 88, 100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm bg-gradient-to-t from-teal-dark to-teal-medium/60"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Health Score */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-gold/10 to-transparent border border-gold/20">
                    <div className="w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="text-xl font-display font-bold text-gold">78</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Financial Health Score</p>
                      <p className="text-xs text-white/50">Good - Keep it up!</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-lg bg-teal-dark/80 backdrop-blur-sm border border-teal-medium/30 text-xs text-white animate-bounce-subtle">
                AI Analysis Complete
              </div>
              <div className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-lg bg-gold/20 backdrop-blur-sm border border-gold/30 text-xs text-gold animate-bounce-subtle animation-delay-500">
                3 New Insights
              </div>
            </div>
            
            {/* Shadow */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/40 blur-xl rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-subtle">
        <span className="text-xs text-white/40">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
