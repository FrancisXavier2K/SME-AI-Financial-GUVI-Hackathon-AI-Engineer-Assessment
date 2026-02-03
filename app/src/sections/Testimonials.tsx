import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Owner, Kumar Manufacturing',
    quote: 'FinHealth AI helped us identify cost savings of ₹15 lakhs annually. The AI recommendations were spot-on and easy to implement. Our cash flow has never been better.',
    rating: 5,
    avatar: 'R',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, StyleMart Retail',
    quote: 'The dashboard gives me complete visibility into my cash flow. I can make informed decisions in minutes instead of days. It has transformed how I run my business.',
    rating: 5,
    avatar: 'P',
    color: 'from-purple-500 to-purple-600',
  },
  {
    name: 'Amit Patel',
    role: 'CEO, Patel Logistics',
    quote: 'Finally, a financial tool that understands Indian businesses. The GST integration alone saved us countless hours. Highly recommended for any SME.',
    rating: 5,
    avatar: 'A',
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'Sneha Reddy',
    role: 'Director, AgroFresh Industries',
    quote: 'From struggling with spreadsheets to having AI-powered insights. Our working capital efficiency improved by 40% in just 6 months.',
    rating: 5,
    avatar: 'S',
    color: 'from-orange-500 to-orange-600',
  },
];

export default function Testimonials() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonials-header',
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

      gsap.fromTo(
        '.carousel-container',
        { rotateX: 30, opacity: 0 },
        {
          rotateX: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.carousel-container',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToSlide = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const nextSlide = () => {
    goToSlide((activeIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    goToSlide((activeIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-dark/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="testimonials-header text-center max-w-2xl mx-auto mb-16">
          <span className="section-label inline-block mb-4">{t('testimonials.label')}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            {t('testimonials.title')}
          </h2>
          <p className="text-white/60 text-lg">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Carousel */}
        <div className="carousel-container relative perspective-1000">
          {/* Cards Container */}
          <div className="relative h-[400px] sm:h-[350px]">
            {testimonials.map((testimonial, index) => {
              const offset = index - activeIndex;
              const isActive = index === activeIndex;
              const isVisible = Math.abs(offset) <= 1;

              if (!isVisible) return null;

              return (
                <div
                  key={testimonial.name}
                  className={`absolute inset-0 transition-all duration-600 ease-out ${
                    isActive ? 'z-20' : 'z-10'
                  }`}
                  style={{
                    transform: `
                      translateX(${offset * 60}%) 
                      scale(${isActive ? 1 : 0.6}) 
                      rotateY(${offset * -30}deg)
                    `,
                    opacity: isActive ? 1 : 0.5,
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                >
                  <div className="h-full p-8 sm:p-10 rounded-2xl bg-dark-gray border border-white/10 backdrop-blur-sm">
                    {/* Quote Icon */}
                    <Quote className="w-10 h-10 text-gold/30 mb-6" />

                    {/* Quote Text */}
                    <p className="text-lg sm:text-xl text-white/90 leading-relaxed mb-8">
                      "{testimonial.quote}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-display font-bold text-xl`}>
                        {testimonial.avatar}
                      </div>

                      <div className="flex-1">
                        <p className="font-display font-semibold text-white">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-white/50">{testimonial.role}</p>
                      </div>

                      {/* Rating */}
                      <div className="flex gap-0.5">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-gold fill-gold animate-pulse"
                            style={{ animationDelay: `${i * 0.1}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-gold/30 transition-all duration-200 disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-gold w-6'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-gold/30 transition-all duration-200 disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
