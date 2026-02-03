import { useEffect, useRef, useState } from 'react';
import { RefreshCw, TrendingUp, FileText, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);



export default function DashboardPreview() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.preview-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Dashboard 3D reveal
      if (dashboardRef.current) {
        gsap.fromTo(
          dashboardRef.current,
          { rotateX: 45, z: -500, opacity: 0 },
          {
            rotateX: 5,
            z: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: dashboardRef.current,
              start: 'top 85%',
            },
          }
        );
      }

      // Feature callouts
      gsap.fromTo(
        '.feature-callout',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: dashboardRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dashboardRef.current) return;
    
    const rect = dashboardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateX = ((e.clientY - centerY) / rect.height) * -3;
    const rotateY = ((e.clientX - centerX) / rect.width) * 5;
    
    gsap.to(dashboardRef.current, {
      rotateX: rotateX + 5,
      rotateY,
      duration: 0.1,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = () => {
    if (!dashboardRef.current) return;
    gsap.to(dashboardRef.current, {
      rotateX: 5,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const tabs = [
    { label: 'Overview', id: 0 },
    { label: 'Analytics', id: 1 },
    { label: 'Reports', id: 2 },
    { label: 'Insights', id: 3 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark-gray overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-radial from-teal-dark/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="preview-header text-center max-w-2xl mx-auto mb-16">
          <span className="section-label inline-block mb-4">{t('preview.label')}</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
            {t('preview.title')}
          </h2>
          <p className="text-white/60 text-lg">
            {t('preview.subtitle')}
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="relative perspective-1000" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
          <div
            ref={dashboardRef}
            className="relative preserve-3d"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Main Dashboard Card */}
            <div className="relative rounded-2xl overflow-hidden bg-dark border border-white/10 shadow-2xl">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-dark-medium border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 rounded-md bg-dark-gray text-xs text-white/40">
                    app.finhealth.ai/dashboard
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="grid lg:grid-cols-[240px_1fr]">
                {/* Sidebar */}
                <div className="hidden lg:block p-4 bg-dark-gray/50 border-r border-white/5">
                  <div className="flex items-center gap-2 px-3 py-2 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-dark to-teal-medium flex items-center justify-center">
                      <span className="text-white font-display font-bold text-sm">F</span>
                    </div>
                    <span className="text-white font-display font-medium">FinHealth</span>
                  </div>
                  
                  <nav className="space-y-1">
                    {['Dashboard', 'Analytics', 'Reports', 'Transactions', 'Settings'].map((item, i) => (
                      <div
                        key={item}
                        className={`px-3 py-2 rounded-lg text-sm ${
                          i === 0 
                            ? 'bg-teal-dark/30 text-white' 
                            : 'text-white/50 hover:text-white hover:bg-white/5'
                        } transition-colors`}
                      >
                        {item}
                      </div>
                    ))}
                  </nav>
                </div>

                {/* Main Content */}
                <div className="p-6 space-y-6">
                  {/* Tabs */}
                  <div className="flex gap-2 border-b border-white/10 pb-4">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'bg-gold/20 text-gold'
                            : 'text-white/50 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Revenue', value: '₹24.5L', change: '+12.5%', color: 'green' },
                      { label: 'Expenses', value: '₹18.9L', change: '+8.3%', color: 'yellow' },
                      { label: 'Net Profit', value: '₹5.6L', change: '+28.4%', color: 'green' },
                      { label: 'Cash Flow', value: '₹4.2L', change: '-5.2%', color: 'red' },
                    ].map((metric) => (
                      <div key={metric.label} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-gold/20 transition-colors">
                        <p className="text-xs text-white/50 mb-1">{metric.label}</p>
                        <p className="text-lg font-display font-semibold text-white">{metric.value}</p>
                        <span className={`text-xs ${
                          metric.color === 'green' ? 'text-green-400' :
                          metric.color === 'yellow' ? 'text-yellow-400' :
                          metric.color === 'red' ? 'text-red-400' : 'text-white/50'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Charts Row */}
                  <div className="grid lg:grid-cols-2 gap-6">
                    {/* Line Chart */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-white/70">Revenue Trend</p>
                        <span className="text-xs text-gold">+15.2% YoY</span>
                      </div>
                      <div className="flex items-end gap-1 h-32">
                        {[45, 52, 48, 60, 55, 68, 62, 75, 70, 82, 78, 90].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t-sm bg-gradient-to-t from-teal-dark/60 to-teal-medium/40"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-white/30">
                        <span>Jan</span>
                        <span>Dec</span>
                      </div>
                    </div>

                    {/* Pie Chart */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <p className="text-sm text-white/70 mb-4">Expense Breakdown</p>
                      <div className="flex items-center gap-6">
                        <div className="relative w-28 h-28">
                          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="#1d4c5b"
                              strokeWidth="4"
                              strokeDasharray="38, 100"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="#5b8c7a"
                              strokeWidth="4"
                              strokeDasharray="20, 100"
                              strokeDashoffset="-38"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="#e7a65c"
                              strokeWidth="4"
                              strokeDasharray="15, 100"
                              strokeDashoffset="-58"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="#888888"
                              strokeWidth="4"
                              strokeDasharray="27, 100"
                              strokeDashoffset="-73"
                            />
                          </svg>
                        </div>
                        <div className="space-y-2">
                          {[
                            { label: 'Salaries', color: '#1d4c5b', pct: '38%' },
                            { label: 'Materials', color: '#5b8c7a', pct: '20%' },
                            { label: 'Rent', color: '#e7a65c', pct: '15%' },
                            { label: 'Other', color: '#888888', pct: '27%' },
                          ].map((item) => (
                            <div key={item.label} className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                              <span className="text-xs text-white/60">{item.label}</span>
                              <span className="text-xs text-white/40">{item.pct}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-gold/10 to-transparent border border-gold/20">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white mb-1">AI Insight</p>
                        <p className="text-sm text-white/60">
                          Your inventory turnover is 15% below industry average. 
                          Consider optimizing stock levels to free up ₹3.5L in working capital.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Feature Callouts */}
            <div className="absolute -right-4 top-1/4 feature-callout hidden xl:block">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-dark/80 backdrop-blur-sm border border-teal-medium/30 text-sm text-white shadow-lg">
                <RefreshCw className="w-4 h-4" />
                {t('preview.feature1')}
              </div>
              <div className="absolute top-1/2 -left-8 w-8 h-px bg-gradient-to-r from-teal-medium to-transparent" />
            </div>

            <div className="absolute -right-4 top-1/2 feature-callout hidden xl:block">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold/20 backdrop-blur-sm border border-gold/30 text-sm text-gold shadow-lg">
                <TrendingUp className="w-4 h-4" />
                {t('preview.feature2')}
              </div>
              <div className="absolute top-1/2 -left-8 w-8 h-px bg-gradient-to-r from-gold to-transparent" />
            </div>

            <div className="absolute -left-4 bottom-1/4 feature-callout hidden xl:block">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-dark/80 backdrop-blur-sm border border-teal-medium/30 text-sm text-white shadow-lg">
                <FileText className="w-4 h-4" />
                {t('preview.feature3')}
              </div>
              <div className="absolute top-1/2 -right-8 w-8 h-px bg-gradient-to-l from-teal-medium to-transparent" />
            </div>
          </div>

          {/* Shadow */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-black/50 blur-xl rounded-full" />
        </div>

        {/* Tab Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeTab === tab.id ? 'bg-gold w-6' : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
