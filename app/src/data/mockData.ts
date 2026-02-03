import type {
  FinancialMetric,
  CashFlowData,
  ExpenseCategory,
  RevenueStream,
  RiskAssessment,
  Recommendation,
  FinancialProduct,
  TaxComplianceItem,
  IndustryBenchmark,
  HealthScore,
  ForecastData,
  BusinessProfile,
} from '@/types';

export const mockHealthScore: HealthScore = {
  overall: 78,
  liquidity: 82,
  profitability: 75,
  efficiency: 80,
  solvency: 73,
};

export const mockFinancialMetrics: FinancialMetric[] = [
  {
    label: 'Total Revenue',
    value: 2450000,
    change: 12.5,
    trend: 'up',
    prefix: '₹',
  },
  {
    label: 'Total Expenses',
    value: 1890000,
    change: 8.3,
    trend: 'up',
    prefix: '₹',
  },
  {
    label: 'Net Profit',
    value: 560000,
    change: 28.4,
    trend: 'up',
    prefix: '₹',
  },
  {
    label: 'Cash Flow',
    value: 420000,
    change: -5.2,
    trend: 'down',
    prefix: '₹',
  },
];

export const mockCashFlowData: CashFlowData[] = [
  { month: 'Jan', inflow: 180000, outflow: 150000, net: 30000 },
  { month: 'Feb', inflow: 195000, outflow: 160000, net: 35000 },
  { month: 'Mar', inflow: 210000, outflow: 165000, net: 45000 },
  { month: 'Apr', inflow: 205000, outflow: 170000, net: 35000 },
  { month: 'May', inflow: 225000, outflow: 175000, net: 50000 },
  { month: 'Jun', inflow: 240000, outflow: 180000, net: 60000 },
  { month: 'Jul', inflow: 235000, outflow: 185000, net: 50000 },
  { month: 'Aug', inflow: 250000, outflow: 190000, net: 60000 },
  { month: 'Sep', inflow: 265000, outflow: 195000, net: 70000 },
  { month: 'Oct', inflow: 260000, outflow: 200000, net: 60000 },
  { month: 'Nov', inflow: 275000, outflow: 205000, net: 70000 },
  { month: 'Dec', inflow: 290000, outflow: 210000, net: 80000 },
];

export const mockExpenseCategories: ExpenseCategory[] = [
  { name: 'Salaries & Wages', amount: 720000, percentage: 38, color: '#1d4c5b' },
  { name: 'Rent & Utilities', amount: 285000, percentage: 15, color: '#5b8c7a' },
  { name: 'Raw Materials', amount: 378000, percentage: 20, color: '#e7a65c' },
  { name: 'Marketing', amount: 189000, percentage: 10, color: '#f4c98f' },
  { name: 'Transportation', amount: 151200, percentage: 8, color: '#4ade80' },
  { name: 'Other', amount: 166800, percentage: 9, color: '#888888' },
];

export const mockRevenueStreams: RevenueStream[] = [
  { source: 'Product Sales', amount: 1715000, growth: 15.2 },
  { source: 'Services', amount: 490000, growth: 22.8 },
  { source: 'Subscriptions', amount: 196000, growth: 35.5 },
  { source: 'Other', amount: 49000, growth: -8.3 },
];

export const mockRiskAssessments: RiskAssessment[] = [
  {
    category: 'Liquidity Risk',
    level: 'low',
    score: 82,
    description: 'Current ratio of 1.8 indicates healthy short-term liquidity',
    recommendation: 'Maintain current cash reserves and consider short-term investments',
  },
  {
    category: 'Credit Risk',
    level: 'medium',
    score: 65,
    description: 'DSO of 45 days is above industry average of 35 days',
    recommendation: 'Implement stricter credit policies and follow up on overdue accounts',
  },
  {
    category: 'Operational Risk',
    level: 'low',
    score: 78,
    description: 'Efficiency metrics are within acceptable range',
    recommendation: 'Continue monitoring operational costs monthly',
  },
  {
    category: 'Market Risk',
    level: 'medium',
    score: 58,
    description: 'Revenue concentration in top 3 customers at 45%',
    recommendation: 'Diversify customer base to reduce dependency',
  },
];

export const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    title: 'Optimize Inventory Levels',
    description: 'Current inventory turnover is 4.2x. Reducing excess stock could free up ₹3.5L in working capital.',
    impact: 'high',
    category: 'cashflow',
    potentialSavings: 350000,
  },
  {
    id: '2',
    title: 'Renegotiate Supplier Contracts',
    description: 'Analysis shows 12% potential savings on raw material costs through bulk purchasing agreements.',
    impact: 'high',
    category: 'cost',
    potentialSavings: 453600,
  },
  {
    id: '3',
    title: 'Improve Collection Period',
    description: 'Reducing DSO from 45 to 35 days would improve cash flow by ₹2.8L monthly.',
    impact: 'medium',
    category: 'cashflow',
    potentialSavings: 280000,
  },
  {
    id: '4',
    title: 'Tax Optimization',
    description: 'Unclaimed input tax credit of ₹1.2L identified. File amended returns to claim benefits.',
    impact: 'medium',
    category: 'cost',
    potentialSavings: 120000,
  },
  {
    id: '5',
    title: 'Expand High-Margin Services',
    description: 'Services segment shows 45% gross margin vs 28% for products. Consider expansion.',
    impact: 'high',
    category: 'revenue',
    potentialSavings: 0,
  },
];

export const mockFinancialProducts: FinancialProduct[] = [
  {
    id: '1',
    name: 'Business Growth Loan',
    provider: 'HDFC Bank',
    type: 'loan',
    interestRate: '10.5% p.a.',
    amount: 'Up to ₹50 Lakhs',
    tenure: '1-5 years',
    features: ['No collateral required', 'Quick disbursal in 48 hours', 'Flexible repayment options'],
    eligibility: 'Business vintage > 2 years, Annual turnover > ₹25L',
  },
  {
    id: '2',
    name: 'Working Capital Credit',
    provider: 'ICICI Bank',
    type: 'credit',
    interestRate: '12% p.a.',
    amount: 'Up to ₹25 Lakhs',
    tenure: 'Revolving facility',
    features: ['Pay interest only on used amount', 'Online account management', 'Auto-renewal option'],
    eligibility: 'Credit score > 700, Positive cash flow',
  },
  {
    id: '3',
    name: 'Invoice Discounting',
    provider: 'Razorpay',
    type: 'loan',
    interestRate: '1.5% per month',
    amount: 'Up to 80% of invoice value',
    tenure: '30-90 days',
    features: ['Instant funds against invoices', 'No additional collateral', 'Seamless integration'],
    eligibility: 'B2B invoices from reputed buyers',
  },
  {
    id: '4',
    name: 'Business Insurance',
    provider: 'Bajaj Allianz',
    type: 'insurance',
    amount: 'Coverage up to ₹1 Crore',
    features: ['Property damage coverage', 'Business interruption', 'Liability protection'],
    eligibility: 'All registered businesses',
  },
];

export const mockTaxCompliance: TaxComplianceItem[] = [
  {
    section: 'GSTR-1',
    description: 'Monthly outward supplies return',
    status: 'compliant',
    dueDate: '2024-01-11',
  },
  {
    section: 'GSTR-3B',
    description: 'Monthly summary return',
    status: 'compliant',
    dueDate: '2024-01-20',
  },
  {
    section: 'GSTR-9',
    description: 'Annual return',
    status: 'pending',
    dueDate: '2024-12-31',
  },
  {
    section: 'TDS Return',
    description: 'Quarterly TDS statement',
    status: 'compliant',
    dueDate: '2024-01-31',
  },
  {
    section: 'Income Tax Advance',
    description: 'Q3 advance tax payment',
    status: 'pending',
    dueDate: '2024-03-15',
    amount: 125000,
  },
];

export const mockIndustryBenchmarks: IndustryBenchmark[] = [
  {
    metric: 'Current Ratio',
    yourValue: 1.8,
    industryAvg: 1.5,
    topQuartile: 2.1,
    unit: 'x',
  },
  {
    metric: 'Debt-to-Equity',
    yourValue: 0.65,
    industryAvg: 0.85,
    topQuartile: 0.45,
    unit: 'x',
  },
  {
    metric: 'Gross Margin',
    yourValue: 32,
    industryAvg: 28,
    topQuartile: 38,
    unit: '%',
  },
  {
    metric: 'Inventory Turnover',
    yourValue: 4.2,
    industryAvg: 5.5,
    topQuartile: 7.2,
    unit: 'x',
  },
  {
    metric: 'ROCE',
    yourValue: 18.5,
    industryAvg: 15.2,
    topQuartile: 22.8,
    unit: '%',
  },
];

export const mockForecastData: ForecastData[] = [
  { period: 'Jan', predicted: 280000, optimistic: 310000, pessimistic: 250000 },
  { period: 'Feb', predicted: 295000, optimistic: 330000, pessimistic: 260000 },
  { period: 'Mar', predicted: 310000, optimistic: 350000, pessimistic: 270000 },
  { period: 'Apr', predicted: 325000, optimistic: 370000, pessimistic: 280000 },
  { period: 'May', predicted: 340000, optimistic: 390000, pessimistic: 290000 },
  { period: 'Jun', predicted: 355000, optimistic: 410000, pessimistic: 300000 },
];

export const mockBusinessProfile: BusinessProfile = {
  id: '1',
  name: 'Sample Manufacturing Pvt Ltd',
  industry: 'Manufacturing',
  size: 'medium',
  annualRevenue: 24500000,
  employees: 45,
  location: 'Mumbai, Maharashtra',
  gstin: '27AABCU9603R1ZX',
};

export const industries = [
  'Manufacturing',
  'Retail',
  'Agriculture',
  'Services',
  'Logistics',
  'E-commerce',
  'Healthcare',
  'Education',
  'Construction',
  'Food & Beverage',
  'Technology',
  'Other',
];

export const businessSizes = [
  { value: 'micro', label: 'Micro (<< ₹5 Cr turnover)' },
  { value: 'small', label: 'Small (₹5-50 Cr turnover)' },
  { value: 'medium', label: 'Medium (₹50-250 Cr turnover)' },
  { value: 'large', label: 'Large (> ₹250 Cr turnover)' },
];
