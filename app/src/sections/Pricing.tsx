import { useEffect, useRef } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    key: 'basic',
    price: '₹999',
    period: '/month',
    features: [
      'Financial health dashboard',
      'Basic AI insights',
      '1 business profile',
      'Email support',
      '3-month data history',
    ],
    cta: 'pricing.cta.basic',
  },
  {
    key: 'pro',
    price: '₹2,999',
    period: '/month',
    popular: true,
    features: [
      'Everything in Basic',
      'Advanced AI predictions',
      'Up to 5 business profiles',
      'Priority support',
      '2-year data history',
      'Custom reports',
      'API access',
    ],
    cta: 'pricing.cta.pro',
  },
  {
    key: 'enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Everything in Professional',
      'Unlimited business profiles',
      'Dedicated account manager',
      'Custom AI model training',
      'Unlimited data history',
      'White-label options',
      'SLA guarantee',
    ],
    cta: 'pricing.cta.enterprise',
  },
];

export default function Pricing() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.pricing-header',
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

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const isCenter = index === 1;
          gsap.fromTo(
            card,
            { 
              x: index === 0 ? -100 : index === 2 ? 100 : 0,
              y: isCenter ? 50 : 0,
              scale: isCenter ? 0.9 : 1,
              opacity: 0 
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: isCenter ? 0.9 : 0.8,
              delay: 0.1 * index,
              ease: isCenter ? 'back.out(1.7)' : 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
              },
            }
          );
        }
      });

      // Popular badge
      gsap.fromTo(
        '.popular-badge',
        { scale: 0, rotate: -10 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.5,
          delay: 0.8,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: cardsRef.current[1],
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-dark-gray to-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-teal-dark/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="pricing-header text-center max-w-2xl mx-auto mb-16">
          <span className="section-label inline-block mb-4">{t('pricing.label')}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            {t('pricing.title')}
          </h2>
          <p className="text-white/60 text-lg">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start perspective-1000">
          {plans.map((plan, index) => (
            <div
              key={plan.key}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="popular-badge absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold text-dark text-xs font-semibold shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t('pricing.badge.popular')}
                  </div>
                </div>
              )}

              <div
                className={`relative h-full p-6 lg:p-8 rounded-2xl border transition-all duration-300 ${
                  plan.popular
                    ? 'bg-dark-gray border-gold/30 shadow-glow hover:shadow-glow-lg'
                    : 'bg-dark-gray/50 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {t(`pricing.${plan.key}.title`)}
                  </h3>
                  <div className="flex items-baseline gap-1">
                    <span className={`font-display text-4xl font-bold ${plan.popular ? 'gradient-text' : 'text-white'}`}>
                      {plan.price === 'Custom' ? t(`pricing.${plan.key}.price`) : plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-white/50 text-sm">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-white/50 text-sm mt-2">
                    {t(`pricing.${plan.key}.desc`)}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-gold/20' : 'bg-teal-dark/30'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-gold' : 'text-teal-medium'}`} />
                      </div>
                      <span className="text-white/70 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {t(plan.cta)}
                </button>

                {/* Hover Glow */}
                {plan.popular && (
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-gold/20 via-transparent to-gold/20 opacity-0 hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />
                )}
              </div>

              {/* Floating Animation for Popular */}
              {plan.popular && (
                <style>{`
                  @keyframes float-card {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                  }
                `}</style>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
