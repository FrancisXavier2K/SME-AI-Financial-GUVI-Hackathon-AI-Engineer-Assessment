import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Language } from '@/types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.analysis': 'Analysis',
    'nav.reports': 'Reports',
    'nav.settings': 'Settings',
    'nav.signin': 'Sign In',
    'nav.getstarted': 'Get Started',
    
    // Hero
    'hero.title1': 'AI-Powered',
    'hero.title2': 'Financial Health',
    'hero.title3': 'Assessment',
    'hero.subtitle': 'Transform your SME\'s financial data into actionable insights. AI-driven analysis, real-time dashboards, and intelligent recommendations for smarter business decisions.',
    'hero.cta.primary': 'Get Started Free',
    'hero.cta.secondary': 'Watch Demo',
    
    // Features
    'features.label': 'FEATURES',
    'features.title': 'Powerful Features for Financial Clarity',
    'features.subtitle': 'Everything you need to analyze, understand, and optimize your business finances in one intelligent platform.',
    'features.ai.title': 'AI-Powered Analysis',
    'features.ai.desc': 'Advanced machine learning algorithms analyze your financial patterns and predict future trends with 95%+ accuracy.',
    'features.dashboard.title': 'Real-Time Dashboard',
    'features.dashboard.desc': 'Comprehensive visualization of all your financial metrics in one place. Track cash flow, expenses, revenue, and profitability in real-time.',
    'features.recommendations.title': 'Smart Recommendations',
    'features.recommendations.desc': 'Get personalized suggestions to reduce costs, optimize cash flow, and improve financial health.',
    'features.security.title': 'Bank-Grade Security',
    'features.security.desc': '256-bit encryption, SOC 2 compliance, and strict data privacy protocols protect your sensitive information.',
    'features.multi.title': 'Multi-Business Support',
    'features.multi.desc': 'Manage and compare financial health across multiple businesses from a single dashboard.',
    'features.badge.popular': 'MOST POPULAR',
    
    // How It Works
    'how.label': 'PROCESS',
    'how.title': 'How FinHealth AI Works',
    'how.subtitle': 'Get started in minutes and transform your financial management forever.',
    'how.step1.title': 'Connect Your Data',
    'how.step1.desc': 'Securely link your bank accounts, upload financial statements, or integrate with your accounting software.',
    'how.step2.title': 'AI Analysis',
    'how.step2.desc': 'Our algorithms process your data, identifying patterns, risks, and opportunities across 50+ financial metrics.',
    'how.step3.title': 'Get Insights',
    'how.step3.desc': 'Receive a comprehensive financial health score with detailed breakdowns and visual dashboards.',
    'how.step4.title': 'Take Action',
    'how.step4.desc': 'Implement AI-generated recommendations and track improvements in real-time.',
    
    // Dashboard Preview
    'preview.label': 'DASHBOARD',
    'preview.title': 'Experience the Power of Intelligent Dashboards',
    'preview.subtitle': 'See your entire financial universe at a glance. Real-time data, predictive analytics, and actionable insights.',
    'preview.feature1': 'Real-time Sync',
    'preview.feature2': 'AI Predictions',
    'preview.feature3': 'Custom Reports',
    
    // Testimonials
    'testimonials.label': 'TESTIMONIALS',
    'testimonials.title': 'Trusted by Business Owners Nationwide',
    'testimonials.subtitle': 'See how FinHealth AI has transformed financial management for businesses across industries.',
    
    // Pricing
    'pricing.label': 'PRICING',
    'pricing.title': 'Simple, Transparent Pricing',
    'pricing.subtitle': 'Choose the plan that fits your business. No hidden fees, no surprises.',
    'pricing.basic.title': 'Basic Plan',
    'pricing.basic.price': '₹999/month',
    'pricing.basic.desc': 'Perfect for small businesses just getting started',
    'pricing.pro.title': 'Professional Plan',
    'pricing.pro.price': '₹2,999/month',
    'pricing.pro.desc': 'For growing businesses that need advanced analytics',
    'pricing.enterprise.title': 'Enterprise Plan',
    'pricing.enterprise.price': 'Custom Pricing',
    'pricing.enterprise.desc': 'Tailored solutions for large organizations',
    'pricing.cta.basic': 'Start Free Trial',
    'pricing.cta.pro': 'Start Free Trial',
    'pricing.cta.enterprise': 'Contact Sales',
    'pricing.badge.popular': 'MOST POPULAR',
    
    // FAQ
    'faq.label': 'FAQ',
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Everything you need to know about FinHealth AI.',
    
    // CTA
    'cta.title': 'Ready to Transform Your Business Finances?',
    'cta.subtitle': 'Join thousands of Indian businesses using AI to make smarter financial decisions. Start your free trial today.',
    'cta.button': 'Get Started Free',
    'cta.trial': '14-day free trial',
    'cta.nocard': 'No credit card required',
    'cta.cancel': 'Cancel anytime',
    
    // Footer
    'footer.desc': 'AI-powered financial health assessment for Indian SMEs. Make smarter decisions with intelligent insights.',
    'footer.product': 'Product',
    'footer.company': 'Company',
    'footer.resources': 'Resources',
    'footer.copyright': '© 2024 FinHealth AI. All rights reserved.',
    
    // Dashboard
    'dashboard.overview': 'Financial Overview',
    'dashboard.healthscore': 'Health Score',
    'dashboard.revenue': 'Revenue',
    'dashboard.expenses': 'Expenses',
    'dashboard.profit': 'Net Profit',
    'dashboard.cashflow': 'Cash Flow',
    'dashboard.recommendations': 'AI Recommendations',
    'dashboard.risks': 'Risk Alerts',
    'dashboard.upload': 'Upload Data',
    'dashboard.forecast': 'Forecast',
    'dashboard.benchmark': 'Benchmarks',
    
    // Analysis
    'analysis.title': 'Financial Analysis',
    'analysis.credit': 'Creditworthiness',
    'analysis.risk': 'Risk Assessment',
    'analysis.cost': 'Cost Optimization',
    'analysis.tax': 'Tax Compliance',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.continue': 'Continue',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.submit': 'Submit',
    'common.success': 'Success',
    'common.error': 'Error',
    'common.warning': 'Warning',
    'common.info': 'Info',
  },
  hi: {
    // Navigation
    'nav.dashboard': 'डैशबोर्ड',
    'nav.analysis': 'विश्लेषण',
    'nav.reports': 'रिपोर्ट',
    'nav.settings': 'सेटिंग्स',
    'nav.signin': 'साइन इन',
    'nav.getstarted': 'शुरू करें',
    
    // Hero
    'hero.title1': 'AI-संचालित',
    'hero.title2': 'वित्तीय स्वास्थ्य',
    'hero.title3': 'मूल्यांकन',
    'hero.subtitle': 'अपने एसएमई के वित्तीय डेटा को कार्रवाई योग्य अंतर्दृष्टि में बदलें। AI-संचालित विश्लेषण, रीयल-टाइम डैशबोर्ड, और बुद्धिमान सिफारिशें।',
    'hero.cta.primary': 'मुफ्त शुरू करें',
    'hero.cta.secondary': 'डेमो देखें',
    
    // Features
    'features.label': 'विशेषताएं',
    'features.title': 'वित्तीय स्पष्टता के लिए शक्तिशाली विशेषताएं',
    'features.subtitle': 'आपके व्यवसाय के finances का विश्लेषण, समझने और अनुकूलित करने के लिए सब कुछ एक बुद्धिमान प्लेटफॉर्म पर।',
    'features.ai.title': 'AI-संचालित विश्लेषण',
    'features.ai.desc': 'उन्नत मशीन लर्निंग एल्गोरिदम आपके वित्तीय पैटर्न का विश्लेषण करते हैं और 95%+ सटीकता के साथ भविष्य की प्रवृत्तियों की भविष्यवाणी करते हैं।',
    'features.dashboard.title': 'रीयल-टाइम डैशबोर्ड',
    'features.dashboard.desc': 'एक ही स्थान पर अपने सभी वित्तीय मेट्रिक्स का व्यापक विज़ुअलाइज़ेशन। कैश फ्लो, खर्च, राजस्व और लाभप्रदता को रीयल-टाइम में ट्रैक करें।',
    'features.recommendations.title': 'स्मार्ट सिफारिशें',
    'features.recommendations.desc': 'लागत कम करने, कैश फ्लो को अनुकूलित करने और वित्तीय स्वास्थ्य में सुधार के लिए व्यक्तिगत सुझाव प्राप्त करें।',
    'features.security.title': 'बैंक-ग्रेड सुरक्षा',
    'features.security.desc': '256-बिट एन्क्रिप्शन, SOC 2 अनुपालन, और सख्त डेटा गोपनीयता प्रोटोकॉल आपकी संवेदनशील जानकारी की सुरक्षा करते हैं।',
    'features.multi.title': 'मल्टी-बिजनेस सपोर्ट',
    'features.multi.desc': 'एक ही डैशबोर्ड से कई व्यवसायों के वित्तीय स्वास्थ्य का प्रबंधन और तुलना करें।',
    'features.badge.popular': 'सबसे लोकप्रिय',
    
    // How It Works
    'how.label': 'प्रक्रिया',
    'how.title': 'FinHealth AI कैसे काम करता है',
    'how.subtitle': 'मिनटों में शुरू करें और अपने वित्तीय प्रबंधन को हमेशा के लिए बदल दें।',
    'how.step1.title': 'अपना डेटा कनेक्ट करें',
    'how.step1.desc': 'सुरक्षित रूप से अपने बैंक खातों को लिंक करें, वित्तीय विवरण अपलोड करें, या अपने लेखा सॉफ्टवेयर के साथ एकीकृत करें।',
    'how.step2.title': 'AI विश्लेषण',
    'how.step2.desc': 'हमारे एल्गोरिदम आपके डेटा को प्रोसेस करते हैं, 50+ वित्तीय मेट्रिक्स में पैटर्न, जोखिम और अवसरों की पहचान करते हैं।',
    'how.step3.title': 'अंतर्दृष्टि प्राप्त करें',
    'how.step3.desc': 'विस्तृत विश्लेषण और विज़ुअल डैशबोर्ड के साथ एक व्यापक वित्तीय स्वास्थ्य स्कोर प्राप्त करें।',
    'how.step4.title': 'कार्रवाई करें',
    'how.step4.desc': 'AI-जनित सिफारिशों को लागू करें और रीयल-टाइम में सुधार को ट्रैक करें।',
    
    // Dashboard Preview
    'preview.label': 'डैशबोर्ड',
    'preview.title': 'इंटेलिजेंट डैशबोर्ड की शक्ति का अनुभव करें',
    'preview.subtitle': 'एक नज़र में अपने पूरे वित्तीय ब्रह्मांड को देखें। रीयल-टाइम डेटा, भविष्य कथन विश्लेषण, और कार्रवाई योग्य अंतर्दृष्टि।',
    'preview.feature1': 'रीयल-टाइम सिंक',
    'preview.feature2': 'AI भविष्यवाणियां',
    'preview.feature3': 'कस्टम रिपोर्ट',
    
    // Testimonials
    'testimonials.label': 'प्रशंसापत्र',
    'testimonials.title': 'पूरे देश के व्यवसाय मालिकों द्वारा विश्वसनीय',
    'testimonials.subtitle': 'देखें कि FinHealth AI ने उद्योगों में व्यवसायों के लिए वित्तीय प्रबंधन को कैसे बदल दिया है।',
    
    // Pricing
    'pricing.label': 'मूल्य निर्धारण',
    'pricing.title': 'सरल, पारदर्शी मूल्य निर्धारण',
    'pricing.subtitle': 'अपने व्यवसाय के अनुरूप योजना चुनें। कोई छिपी फीस नहीं, कोई आश्चर्य नहीं।',
    'pricing.basic.title': 'बेसिक प्लान',
    'pricing.basic.price': '₹999/माह',
    'pricing.basic.desc': 'छोटे व्यवसायों के लिए जो अभी शुरू कर रहे हैं',
    'pricing.pro.title': 'प्रोफेशनल प्लान',
    'pricing.pro.price': '₹2,999/माह',
    'pricing.pro.desc': 'बढ़ते व्यवसायों के लिए जिन्हें उन्नत विश्लेषण की आवश्यकता है',
    'pricing.enterprise.title': 'एंटरप्राइज प्लान',
    'pricing.enterprise.price': 'कस्टम मूल्य निर्धारण',
    'pricing.enterprise.desc': 'बड़े संगठनों के लिए अनुकूलित समाधान',
    'pricing.cta.basic': 'मुफ्त ट्रायल शुरू करें',
    'pricing.cta.pro': 'मुफ्त ट्रायल शुरू करें',
    'pricing.cta.enterprise': 'सेल्स से संपर्क करें',
    'pricing.badge.popular': 'सबसे लोकप्रिय',
    
    // FAQ
    'faq.label': 'सामान्य प्रश्न',
    'faq.title': 'अक्सर पूछे जाने वाले प्रश्न',
    'faq.subtitle': 'FinHealth AI के बारे में आपको जो कुछ जानने की जरूरत है।',
    
    // CTA
    'cta.title': 'अपने व्यवसाय के finances को बदलने के लिए तैयार हैं?',
    'cta.subtitle': 'हजारों भारतीय व्यवसायों के साथ शामिल हों जो बुद्धिमान वित्तीय निर्णय लेने के लिए AI का उपयोग कर रहे हैं। आज ही अपना मुफ्त ट्रायल शुरू करें।',
    'cta.button': 'मुफ्त शुरू करें',
    'cta.trial': '14-दिवसीय मुफ्त ट्रायल',
    'cta.nocard': 'कोई क्रेडिट कार्ड आवश्यक नहीं',
    'cta.cancel': 'कभी भी रद्द करें',
    
    // Footer
    'footer.desc': 'भारतीय एसएमई के लिए AI-संचालित वित्तीय स्वास्थ्य मूल्यांकन। बुद्धिमान अंतर्दृष्टि के साथ बेहतर निर्णय लें।',
    'footer.product': 'उत्पाद',
    'footer.company': 'कंपनी',
    'footer.resources': 'संसाधन',
    'footer.copyright': '© 2024 FinHealth AI. सर्वाधिकार सुरक्षित।',
    
    // Dashboard
    'dashboard.overview': 'वित्तीय अवलोकन',
    'dashboard.healthscore': 'स्वास्थ्य स्कोर',
    'dashboard.revenue': 'राजस्व',
    'dashboard.expenses': 'खर्च',
    'dashboard.profit': 'शुद्ध लाभ',
    'dashboard.cashflow': 'कैश फ्लो',
    'dashboard.recommendations': 'AI सिफारिशें',
    'dashboard.risks': 'जोखिम अलर्ट',
    'dashboard.upload': 'डेटा अपलोड करें',
    'dashboard.forecast': 'पूर्वानुमान',
    'dashboard.benchmark': 'बेंचमार्क',
    
    // Analysis
    'analysis.title': 'वित्तीय विश्लेषण',
    'analysis.credit': 'साख योग्यता',
    'analysis.risk': 'जोखिम मूल्यांकन',
    'analysis.cost': 'लागत अनुकूलन',
    'analysis.tax': 'कर अनुपालन',
    
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.continue': 'जारी रखें',
    'common.back': 'वापस',
    'common.next': 'अगला',
    'common.submit': 'जमा करें',
    'common.success': 'सफल',
    'common.error': 'त्रुटि',
    'common.warning': 'चेतावनी',
    'common.info': 'जानकारी',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }
    
    return typeof value === 'string' ? value : key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
