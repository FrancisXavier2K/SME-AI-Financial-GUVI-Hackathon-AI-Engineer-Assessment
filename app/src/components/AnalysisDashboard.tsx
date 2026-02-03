import { useState } from 'react';
import { 
  TrendingUp, TrendingDown, AlertTriangle, Lightbulb, 
  Shield, PieChart, BarChart3, Activity, FileText,
  CreditCard, Calculator, Target, Zap
} from 'lucide-react';
import { 
  Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
  Legend
} from 'recharts';
import HealthScoreGauge from './HealthScoreGauge';
import FileUpload from './FileUpload';
import { 
  mockHealthScore, 
  mockCashFlowData, 
  mockExpenseCategories,
  mockRiskAssessments,
  mockRecommendations,
  mockFinancialProducts,
  mockTaxCompliance,
  mockIndustryBenchmarks,
  mockForecastData,
} from '@/data/mockData';

const COLORS = ['#1d4c5b', '#5b8c7a', '#e7a65c', '#f4c98f', '#4ade80', '#888888'];

export default function AnalysisDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showUpload, setShowUpload] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'cashflow', label: 'Cash Flow', icon: BarChart3 },
    { id: 'risks', label: 'Risk Analysis', icon: AlertTriangle },
    { id: 'recommendations', label: 'AI Insights', icon: Lightbulb },
    { id: 'products', label: 'Products', icon: CreditCard },
    { id: 'tax', label: 'Tax & Compliance', icon: FileText },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Health Score & Key Metrics */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Health Score */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-dark-gray border border-white/10">
          <h3 className="font-display font-semibold text-white mb-4">Financial Health Score</h3>
          <div className="flex justify-center">
            <HealthScoreGauge score={mockHealthScore.overall} size={180} />
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {[
              { label: 'Liquidity', value: mockHealthScore.liquidity },
              { label: 'Profitability', value: mockHealthScore.profitability },
              { label: 'Efficiency', value: mockHealthScore.efficiency },
              { label: 'Solvency', value: mockHealthScore.solvency },
            ].map((item) => (
              <div key={item.label} className="text-center p-2 rounded-lg bg-white/5">
                <p className="text-2xl font-display font-bold text-gold">{item.value}</p>
                <p className="text-xs text-white/50">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Total Revenue', value: '₹24.5L', change: '+12.5%', positive: true, icon: TrendingUp },
            { label: 'Total Expenses', value: '₹18.9L', change: '+8.3%', positive: false, icon: TrendingDown },
            { label: 'Net Profit', value: '₹5.6L', change: '+28.4%', positive: true, icon: Target },
            { label: 'Cash Flow', value: '₹4.2L', change: '-5.2%', positive: false, icon: Activity },
          ].map((metric) => (
            <div key={metric.label} className="p-5 rounded-2xl bg-dark-gray border border-white/10 hover:border-gold/30 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/50 mb-1">{metric.label}</p>
                  <p className="text-2xl font-display font-semibold text-white">{metric.value}</p>
                  <div className={`flex items-center gap-1 mt-2 ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                    <metric.icon className="w-4 h-4" />
                    <span className="text-sm">{metric.change}</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  metric.positive ? 'bg-green-500/10' : 'bg-red-500/10'
                }`}>
                  <metric.icon className={`w-5 h-5 ${metric.positive ? 'text-green-400' : 'text-red-400'}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue vs Expenses Chart */}
      <div className="p-6 rounded-2xl bg-dark-gray border border-white/10">
        <h3 className="font-display font-semibold text-white mb-6">Revenue vs Expenses Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockCashFlowData}>
              <defs>
                <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="inflow" name="Revenue" stroke="#4ade80" fillOpacity={1} fill="url(#colorInflow)" />
              <Area type="monotone" dataKey="outflow" name="Expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorOutflow)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expense Breakdown */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-dark-gray border border-white/10">
          <h3 className="font-display font-semibold text-white mb-6">Expense Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={mockExpenseCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="amount"
                >
                  {mockExpenseCategories.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1a1a', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => `₹${(value / 100000).toFixed(1)}L`}
                />
                <Legend 
                  verticalAlign="middle" 
                  align="right" 
                  layout="vertical"
                  wrapperStyle={{ color: 'rgba(255,255,255,0.6)' }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Recommendations */}
        <div className="p-6 rounded-2xl bg-dark-gray border border-white/10">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-gold" />
            <h3 className="font-display font-semibold text-white">Top AI Recommendations</h3>
          </div>
          <div className="space-y-4">
            {mockRecommendations.slice(0, 3).map((rec) => (
              <div key={rec.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-gold/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-white mb-1">{rec.title}</p>
                    <p className="text-xs text-white/50 line-clamp-2">{rec.description}</p>
                  </div>
                  {rec.potentialSavings && rec.potentialSavings > 0 && (
                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full whitespace-nowrap">
                      Save ₹{(rec.potentialSavings / 100000).toFixed(1)}L
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCashFlow = () => (
    <div className="space-y-6">
      {/* Cash Flow Analysis */}
      <div className="p-6 rounded-2xl bg-dark-gray border border-white/10">
        <h3 className="font-display font-semibold text-white mb-6">Cash Flow Analysis</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockCashFlowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="inflow" name="Cash Inflow" fill="#4ade80" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outflow" name="Cash Outflow" fill="#ef4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="net" name="Net Cash Flow" fill="#e7a65c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cash Flow Metrics */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Avg Monthly Inflow', value: '₹2.35L', trend: '+8.5%' },
          { label: 'Avg Monthly Outflow', value: '₹1.82L', trend: '+5.2%' },
          { label: 'Net Cash Position', value: '₹4.2L', trend: '+12.3%' },
        ].map((metric) => (
          <div key={metric.label} className="p-5 rounded-xl bg-dark-gray border border-white/10">
            <p className="text-sm text-white/50 mb-2">{metric.label}</p>
            <p className="text-2xl font-display font-semibold text-white">{metric.value}</p>
            <span className="text-xs text-green-400">{metric.trend}</span>
          </div>
        ))}
      </div>

      {/* Forecast */}
      <div className="p-6 rounded-2xl bg-dark-gray border border-white/10">
        <h3 className="font-display font-semibold text-white mb-6">6-Month Cash Flow Forecast</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockForecastData}>
              <defs>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e7a65c" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#e7a65c" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="period" stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="predicted" name="Predicted" stroke="#e7a65c" fillOpacity={1} fill="url(#colorPredicted)" />
              <Line type="monotone" dataKey="optimistic" name="Optimistic" stroke="#4ade80" strokeDasharray="5 5" />
              <Line type="monotone" dataKey="pessimistic" name="Pessimistic" stroke="#ef4444" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderRisks = () => (
    <div className="space-y-6">
      {/* Risk Summary */}
      <div className="grid sm:grid-cols-4 gap-4">
        {[
          { label: 'Low Risk', count: 2, color: 'bg-green-500' },
          { label: 'Medium Risk', count: 2, color: 'bg-yellow-500' },
          { label: 'High Risk', count: 0, color: 'bg-orange-500' },
          { label: 'Critical', count: 0, color: 'bg-red-500' },
        ].map((item) => (
          <div key={item.label} className="p-4 rounded-xl bg-dark-gray border border-white/10 text-center">
            <div className={`w-3 h-3 rounded-full ${item.color} mx-auto mb-2`} />
            <p className="text-2xl font-display font-bold text-white">{item.count}</p>
            <p className="text-xs text-white/50">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Risk Details */}
      <div className="space-y-4">
        {mockRiskAssessments.map((risk) => (
          <div 
            key={risk.category} 
            className="p-6 rounded-2xl bg-dark-gray border border-white/10 hover:border-gold/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  risk.level === 'low' ? 'bg-green-500/20' :
                  risk.level === 'medium' ? 'bg-yellow-500/20' :
                  risk.level === 'high' ? 'bg-orange-500/20' :
                  'bg-red-500/20'
                }`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    risk.level === 'low' ? 'text-green-400' :
                    risk.level === 'medium' ? 'text-yellow-400' :
                    risk.level === 'high' ? 'text-orange-400' :
                    'text-red-400'
                  }`} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white">{risk.category}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    risk.level === 'low' ? 'bg-green-500/20 text-green-400' :
                    risk.level === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    risk.level === 'high' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {risk.level.charAt(0).toUpperCase() + risk.level.slice(1)} Risk
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-display font-bold text-white">{risk.score}</p>
                <p className="text-xs text-white/50">Risk Score</p>
              </div>
            </div>
            <p className="text-sm text-white/70 mb-3">{risk.description}</p>
            <div className="p-3 rounded-lg bg-white/5 border border-white/5">
              <p className="text-xs text-white/50 mb-1">Recommendation:</p>
              <p className="text-sm text-white/80">{risk.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRecommendations = () => (
    <div className="space-y-6">
      {/* AI Insights Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-gold/10 to-transparent border border-gold/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
            <Lightbulb className="w-6 h-6 text-gold" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white">AI-Powered Insights</h3>
            <p className="text-sm text-white/50">Based on analysis of your financial data</p>
          </div>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {mockRecommendations.map((rec) => (
          <div 
            key={rec.id} 
            className="p-6 rounded-2xl bg-dark-gray border border-white/10 hover:border-gold/30 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    rec.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                    rec.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {rec.impact.charAt(0).toUpperCase() + rec.impact.slice(1)} Impact
                  </span>
                  <span className="px-2 py-1 rounded text-xs font-medium bg-white/5 text-white/50 capitalize">
                    {rec.category}
                  </span>
                </div>
                <h4 className="font-display font-semibold text-white mb-2 group-hover:text-gold transition-colors">
                  {rec.title}
                </h4>
                <p className="text-sm text-white/60">{rec.description}</p>
              </div>
              {rec.potentialSavings && rec.potentialSavings > 0 && (
                <div className="text-right ml-4">
                  <p className="text-lg font-display font-bold text-green-400">
                    ₹{(rec.potentialSavings / 100000).toFixed(1)}L
                  </p>
                  <p className="text-xs text-white/50">Potential Savings</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Industry Benchmarks */}
      <div className="p-6 rounded-2xl bg-dark-gray border border-white/10">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-gold" />
          <h3 className="font-display font-semibold text-white">Industry Benchmarks</h3>
        </div>
        <div className="space-y-4">
          {mockIndustryBenchmarks.map((benchmark) => (
            <div key={benchmark.metric} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/70">{benchmark.metric}</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-white/50">Industry Avg: {benchmark.industryAvg}{benchmark.unit}</span>
                  <span className="text-sm font-medium text-gold">{benchmark.yourValue}{benchmark.unit}</span>
                </div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-teal-dark to-gold rounded-full"
                  style={{ 
                    width: `${(benchmark.yourValue / (benchmark.topQuartile * 1.2)) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      {/* Products Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-dark/20 to-transparent border border-teal-medium/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-dark/30 flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-teal-medium" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white">Recommended Financial Products</h3>
            <p className="text-sm text-white/50">Tailored based on your financial profile</p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {mockFinancialProducts.map((product) => (
          <div 
            key={product.id} 
            className="p-6 rounded-2xl bg-dark-gray border border-white/10 hover:border-gold/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs text-white/50 uppercase tracking-wider">{product.provider}</span>
                <h4 className="font-display font-semibold text-white mt-1">{product.name}</h4>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                product.type === 'loan' ? 'bg-blue-500/20 text-blue-400' :
                product.type === 'credit' ? 'bg-purple-500/20 text-purple-400' :
                product.type === 'insurance' ? 'bg-green-500/20 text-green-400' :
                'bg-gold/20 text-gold'
              }`}>
                {product.type}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              {product.interestRate && (
                <div>
                  <p className="text-xs text-white/50">Interest Rate</p>
                  <p className="text-sm font-medium text-white">{product.interestRate}</p>
                </div>
              )}
              {product.amount && (
                <div>
                  <p className="text-xs text-white/50">Amount</p>
                  <p className="text-sm font-medium text-white">{product.amount}</p>
                </div>
              )}
              {product.tenure && (
                <div>
                  <p className="text-xs text-white/50">Tenure</p>
                  <p className="text-sm font-medium text-white">{product.tenure}</p>
                </div>
              )}
            </div>

            <div className="space-y-2 mb-4">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span className="text-xs text-white/60">{feature}</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-xs text-white/50 mb-1">Eligibility:</p>
              <p className="text-xs text-white/70">{product.eligibility}</p>
            </div>

            <button className="w-full mt-4 py-2.5 rounded-lg bg-teal-dark/30 text-teal-medium text-sm font-medium hover:bg-teal-dark/50 transition-colors">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTax = () => (
    <div className="space-y-6">
      {/* Tax Compliance Status */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Compliant', count: 3, color: 'text-green-400', bg: 'bg-green-500/20' },
          { label: 'Pending', count: 2, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
          { label: 'Non-Compliant', count: 0, color: 'text-red-400', bg: 'bg-red-500/20' },
        ].map((item) => (
          <div key={item.label} className="p-4 rounded-xl bg-dark-gray border border-white/10 text-center">
            <div className={`w-10 h-10 ${item.bg} rounded-lg flex items-center justify-center mx-auto mb-2`}>
              <Calculator className={`w-5 h-5 ${item.color}`} />
            </div>
            <p className="text-2xl font-display font-bold text-white">{item.count}</p>
            <p className="text-xs text-white/50">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Compliance Items */}
      <div className="space-y-4">
        {mockTaxCompliance.map((item) => (
          <div 
            key={item.section} 
            className="p-5 rounded-xl bg-dark-gray border border-white/10 hover:border-gold/30 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  item.status === 'compliant' ? 'bg-green-500/20' :
                  item.status === 'pending' ? 'bg-yellow-500/20' :
                  'bg-red-500/20'
                }`}>
                  <FileText className={`w-5 h-5 ${
                    item.status === 'compliant' ? 'text-green-400' :
                    item.status === 'pending' ? 'text-yellow-400' :
                    'text-red-400'
                  }`} />
                </div>
                <div>
                  <h4 className="font-display font-medium text-white">{item.section}</h4>
                  <p className="text-xs text-white/50">{item.description}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                  item.status === 'compliant' ? 'bg-green-500/20 text-green-400' :
                  item.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {item.status}
                </span>
                {item.dueDate && (
                  <p className="text-xs text-white/50 mt-1">Due: {item.dueDate}</p>
                )}
                {item.amount && (
                  <p className="text-sm text-gold mt-1">₹{item.amount.toLocaleString()}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* GST Integration Notice */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-dark/20 to-transparent border border-teal-medium/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-dark/30 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-teal-medium" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-white mb-2">GST Integration Available</h4>
            <p className="text-sm text-white/60 mb-4">
              Connect your GST portal to automatically sync GSTR-1, GSTR-3B, and other returns. 
              Get real-time compliance alerts and never miss a deadline.
            </p>
            <button className="px-4 py-2 rounded-lg bg-teal-dark/30 text-teal-medium text-sm font-medium hover:bg-teal-dark/50 transition-colors">
              Connect GST Portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl text-white mb-2">
              Financial Dashboard
            </h1>
            <p className="text-white/50">
              Comprehensive analysis and insights for your business
            </p>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => setShowUpload(!showUpload)}
              className="px-4 py-2 rounded-lg bg-teal-dark/30 text-teal-medium text-sm font-medium hover:bg-teal-dark/50 transition-colors flex items-center gap-2"
            >
              <PieChart className="w-4 h-4" />
              Upload Data
            </button>
            <button className="btn-primary text-sm">
              Generate Report
            </button>
          </div>
        </div>

        {/* File Upload Modal */}
        {showUpload && (
          <div className="mb-8 p-6 rounded-2xl bg-dark-gray border border-white/10 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-white">Upload Financial Data</h3>
              <button 
                onClick={() => setShowUpload(false)}
                className="text-white/50 hover:text-white"
              >
                ✕
              </button>
            </div>
            <FileUpload />
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gold/20 text-gold'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'cashflow' && renderCashFlow()}
          {activeTab === 'risks' && renderRisks()}
          {activeTab === 'recommendations' && renderRecommendations()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'tax' && renderTax()}
        </div>
      </div>
    </div>
  );
}
