import { DollarSign, TrendingUp, Megaphone, Target } from 'lucide-react';
import './KpiCards.css';

interface KpiData {
  totalRevenue: number;
  averageRoi: number;
  totalCampaigns: number;
  conversionRate: number;
}

const formatCurrency = (n: number) =>
  '₹' + (n >= 1_000_000 ? (n / 1_000_000).toFixed(1) + 'M' : n.toLocaleString('en-IN'));

export default function KpiCards({ data }: { data: KpiData }) {
  const cards = [
    {
      label: 'Total Revenue',
      value: formatCurrency(data.totalRevenue),
      change: '+12.5%',
      icon: <DollarSign size={24} />,
      variant: 'revenue',
    },
    {
      label: 'Average ROI',
      value: `${data.averageRoi}x`,
      change: '+0.6x',
      icon: <TrendingUp size={24} />,
      variant: 'roi',
    },
    {
      label: 'Total Campaigns',
      value: data.totalCampaigns.toString(),
      change: '+18 this month',
      icon: <Megaphone size={24} />,
      variant: 'campaigns',
    },
    {
      label: 'Conversion Rate',
      value: `${data.conversionRate}%`,
      change: '+0.8%',
      icon: <Target size={24} />,
      variant: 'conversion',
    },
  ];

  return (
    <div className="kpi-row">
      {cards.map((c) => (
        <div key={c.label} className="card kpi-card">
          <div className={`kpi-icon-wrapper ${c.variant}`}>{c.icon}</div>
          <div className="kpi-info">
            <span className="kpi-label">{c.label}</span>
            <span className="kpi-value">{c.value}</span>
            <span className="kpi-change">↑ {c.change}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
