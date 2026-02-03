import { useEffect, useRef } from 'react';
import { Plug, Brain, BarChart3, Rocket } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Plug,
    number: '01',
    titleKey: 'how.step1.title',
    descKey: 'how.step1.desc',
  },
  {
    icon: Brain,
    number: '02',
    titleKey: 'how.step2.title',
    descKey: 'how.step2.desc',
  },
  {
    icon: BarChart3,
    number: '03',
    titleKey: 'how.step3.title',
    descKey: 'how.step3.desc',
  },
  {
    icon: Rocket,
    number: '04',
    titleKey: 'how.step4.title',
    descKey: 'how.step4.desc',
  },
];

export default function HowItWorks() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.how-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // SVG path draw animation
      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          },
        });
      }

      // Step cards animation
      stepsRef.current.forEach((step, index) => {
        if (step) {
          const isLeft = index % 2 === 0;
          gsap.fromTo(
            step,
            { 
              x: isLeft ? -100 : 100, 
              opacity: 0 
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 85%',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-dark to-dark-gray overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-teal-dark/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="how-header text-center max-w-2xl mx-auto mb-20">
          <span className="section-label inline-block mb-4">{t('how.label')}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            {t('how.title')}
          </h2>
          <p className="text-white/60 text-lg">
            {t('how.subtitle')}
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* SVG Connection Line */}
          <svg
            className="absolute left-1/2 top-0 h-full w-4 -translate-x-1/2 hidden lg:block"
            viewBox="0 0 4 800"
            preserveAspectRatio="none"
          >
            <path
              ref={pathRef}
              d="M2 0 L2 800"
              stroke="url(#gradient)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1d4c5b" />
                <stop offset="50%" stopColor="#e7a65c" />
                <stop offset="100%" stopColor="#5b8c7a" />
              </linearGradient>
            </defs>
          </svg>

          {/* Steps */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;
              
              return (
                <div
                  key={step.number}
                  ref={(el) => { stepsRef.current[index] = el; }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                    index > 0 ? 'lg:mt-16' : ''
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${
                      isLeft ? 'lg:col-start-1 lg:text-right' : 'lg:col-start-2'
                    }`}
                  >
                    <div
                      className={`relative p-6 lg:p-8 rounded-2xl bg-dark-gray border border-white/10 
                        hover:border-gold/30 transition-all duration-300 group
                        ${isLeft ? 'lg:mr-8' : 'lg:ml-8'}`}
                    >
                      {/* Number */}
                      <div
                        className={`absolute -top-4 ${
                          isLeft ? 'lg:-right-4 right-4' : 'lg:-left-4 left-4'
                        } w-10 h-10 rounded-full bg-gold flex items-center justify-center`}
                      >
                        <span className="text-dark font-display font-bold text-sm">
                          {step.number}
                        </span>
                      </div>

                      {/* Icon */}
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br from-teal-dark to-teal-medium 
                          flex items-center justify-center mb-4 animate-float
                          ${isLeft ? 'lg:ml-auto' : ''}`}
                        style={{ animationDelay: `${index * 0.5}s` }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Text */}
                      <h3 className="font-display text-xl font-semibold text-white mb-3">
                        {t(step.titleKey)}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {t(step.descKey)}
                      </p>

                      {/* Connector Dot (mobile) */}
                      <div
                        className={`absolute top-1/2 ${
                          isLeft ? '-right-3' : '-left-3'
                        } w-6 h-6 rounded-full bg-dark border-2 border-gold 
                          hidden lg:block transform -translate-y-1/2 z-10
                          group-hover:scale-125 group-hover:shadow-glow transition-all duration-300`}
                      >
                        <div className="absolute inset-1 rounded-full bg-gold animate-pulse" />
                      </div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className={isLeft ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
