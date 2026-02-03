import { useEffect, useRef } from 'react';
import { Brain, LayoutDashboard, Lightbulb, Shield, Building2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Brain,
    titleKey: 'features.ai.title',
    descKey: 'features.ai.desc',
    size: 'small',
  },
  {
    icon: LayoutDashboard,
    titleKey: 'features.dashboard.title',
    descKey: 'features.dashboard.desc',
    size: 'large',
    badge: 'features.badge.popular',
  },
  {
    icon: Lightbulb,
    titleKey: 'features.recommendations.title',
    descKey: 'features.recommendations.desc',
    size: 'small',
  },
  {
    icon: Shield,
    titleKey: 'features.security.title',
    descKey: 'features.security.desc',
    size: 'small',
  },
  {
    icon: Building2,
    titleKey: 'features.multi.title',
    descKey: 'features.multi.desc',
    size: 'small',
  },
];

export default function Features() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.features-header',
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

      // Cards animation with 3D flip
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const isLeft = index === 0 || index === 3;
          gsap.fromTo(
            card,
            { 
              rotateY: isLeft ? -90 : 90, 
              z: -200, 
              opacity: 0 
            },
            {
              rotateY: 0,
              z: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.1 * index,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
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
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-teal-dark/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="features-header text-center max-w-2xl mx-auto mb-16">
          <span className="section-label inline-block mb-4">{t('features.label')}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            {t('features.title')}
          </h2>
          <p className="text-white/60 text-lg">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {/* Column 1 */}
          <div className="space-y-6">
            {features.filter((_, i) => i === 0 || i === 3).map((feature, idx) => (
              <FeatureCard
                key={feature.titleKey}
                feature={feature}
                t={t}
                ref={(el) => { cardsRef.current[idx === 0 ? 0 : 3] = el; }}
              />
            ))}
          </div>

          {/* Column 2 - Featured */}
          <div className="lg:row-span-2">
            <FeatureCard
              feature={features[1]}
              t={t}
              isLarge
              ref={(el) => { cardsRef.current[1] = el; }}
            />
          </div>

          {/* Column 3 */}
          <div className="space-y-6">
            {features.filter((_, i) => i === 2 || i === 4).map((feature, idx) => (
              <FeatureCard
                key={feature.titleKey}
                feature={feature}
                t={t}
                ref={(el) => { cardsRef.current[idx === 0 ? 2 : 4] = el; }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  feature: typeof features[0];
  t: (key: string) => string;
  isLarge?: boolean;
}

const FeatureCard = ({ feature, t, isLarge, ...props }: FeatureCardProps & React.RefAttributes<HTMLDivElement>) => {
  const Icon = feature.icon;
  
  return (
    <div
      {...props}
      className={`group relative preserve-3d ${
        isLarge ? 'h-full' : ''
      }`}
    >
      <div
        className={`relative h-full p-6 lg:p-8 rounded-2xl bg-dark-gray border border-white/10 
          transition-all duration-300 ease-out
          hover:-translate-y-3 hover:shadow-xl hover:border-gold/30
          ${isLarge ? 'flex flex-col justify-between' : ''}`}
      >
        {/* Badge */}
        {feature.badge && (
          <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-gold text-dark text-xs font-semibold">
            {t(feature.badge)}
          </div>
        )}

        {/* Gradient Border Effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/20 via-transparent to-teal-dark/20" />
        </div>

        <div className="relative z-10">
          {/* Icon */}
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-teal-dark to-teal-medium flex items-center justify-center mb-6 
            group-hover:scale-110 group-hover:shadow-glow-teal transition-all duration-300`}>
            <Icon className="w-6 h-6 text-white" />
          </div>

          {/* Content */}
          <h3 className={`font-display font-semibold text-white mb-3 group-hover:translate-x-1 transition-transform duration-200 ${
            isLarge ? 'text-2xl' : 'text-xl'
          }`}>
            {t(feature.titleKey)}
          </h3>
          <p className={`text-white/60 leading-relaxed ${isLarge ? 'text-base' : 'text-sm'}`}>
            {t(feature.descKey)}
          </p>
        </div>

        {/* Hover Glow */}
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-gold/0 via-gold/0 to-gold/0 group-hover:from-gold/10 group-hover:via-transparent group-hover:to-teal-dark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />
      </div>
    </div>
  );
};
