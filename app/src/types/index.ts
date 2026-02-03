export interface FinancialMetric {
  label: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  prefix?: string;
  suffix?: string;
}

export interface CashFlowData {
  month: string;
  inflow: number;
  outflow: number;
  net: number;
}

export interface ExpenseCategory {
  name: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface RevenueStream {
  source: string;
  amount: number;
  growth: number;
}

export interface RiskAssessment {
  category: string;
  level: 'low' | 'medium' | 'high' | 'critical';
  score: number;
  description: string;
  recommendation: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: 'cost' | 'revenue' | 'cashflow' | 'risk';
  potentialSavings?: number;
}

export interface FinancialProduct {
  id: string;
  name: string;
  provider: string;
  type: 'loan' | 'credit' | 'insurance' | 'investment';
  interestRate?: string;
  amount?: string;
  tenure?: string;
  features: string[];
  eligibility: string;
}

export interface TaxComplianceItem {
  section: string;
  description: string;
  status: 'compliant' | 'pending' | 'non-compliant';
  dueDate?: string;
  amount?: number;
}

export interface IndustryBenchmark {
  metric: string;
  yourValue: number;
  industryAvg: number;
  topQuartile: number;
  unit: string;
}

export interface BusinessProfile {
  id: string;
  name: string;
  industry: string;
  size: 'micro' | 'small' | 'medium' | 'large';
  annualRevenue: number;
  employees: number;
  location: string;
  gstin?: string;
}

export interface HealthScore {
  overall: number;
  liquidity: number;
  profitability: number;
  efficiency: number;
  solvency: number;
}

export interface ForecastData {
  period: string;
  predicted: number;
  optimistic: number;
  pessimistic: number;
}

export interface UploadedDocument {
  id: string;
  name: string;
  type: 'csv' | 'xlsx' | 'pdf';
  size: number;
  uploadDate: Date;
  status: 'processing' | 'completed' | 'error';
  extractedData?: any;
}

export type Language = 'en' | 'hi';

export interface Translation {
  [key: string]: string | Translation;
}
