import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'How secure is my financial data?',
    answer: 'We use bank-grade 256-bit AES encryption for all data at rest and in transit. Our platform is SOC 2 Type II certified and complies with RBI data localization requirements. We never share your data with third parties without explicit consent.',
  },
  {
    question: 'What file formats are supported for upload?',
    answer: 'We support CSV, Excel (XLSX), and PDF files from all major accounting software including Tally, Zoho Books, QuickBooks, and ClearTax. Our AI automatically extracts and categorizes data from these files.',
  },
  {
    question: 'Can I connect multiple businesses to one account?',
    answer: 'Yes! Depending on your plan, you can manage up to 5 businesses (Professional) or unlimited businesses (Enterprise) from a single dashboard with consolidated reporting.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Absolutely! We offer a 14-day free trial with full access to all Professional features. No credit card required to start.',
  },
  {
    question: 'How accurate are the AI predictions?',
    answer: 'Our AI models are trained on over 1 million Indian business financial records and achieve 95%+ accuracy in cash flow predictions and risk assessments.',
  },
  {
    question: 'Do you offer GST compliance features?',
    answer: 'Yes, we provide automated GST reconciliation, GSTR-1/GSTR-3B validation, and compliance alerts to ensure you never miss a filing deadline.',
  },
];

export default function FAQ() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.faq-header',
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

      // FAQ items animation
      gsap.fromTo(
        '.faq-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.faq-list',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-teal-dark/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="faq-header text-center mb-16">
          <span className="section-label inline-block mb-4">{t('faq.label')}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            {t('faq.title')}
          </h2>
          <p className="text-white/60 text-lg">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* FAQ List */}
        <div className="faq-list space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="faq-item"
            >
              <div
                className={`rounded-xl border transition-all duration-300 ${
                  openIndex === index
                    ? 'bg-dark-gray border-gold/30'
                    : 'bg-dark-gray/50 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-display font-medium text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/50 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180 text-gold' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-400 ease-out ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5">
                    <div className="h-px bg-white/10 mb-4" />
                    <p className="text-white/60 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
