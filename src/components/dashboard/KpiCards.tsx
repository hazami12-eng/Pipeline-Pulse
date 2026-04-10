import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Target, Clock, AlertTriangle, BarChart3 } from "lucide-react";
import { kpiData } from "@/lib/mock-data";

const cards = [
  {
    title: "Total Deals",
    value: kpiData.totalDeals,
    change: kpiData.totalDealsChange,
    icon: BarChart3,
    format: (v: number) => v.toString(),
  },
  {
    title: "Conversion Rate",
    value: kpiData.conversionRate,
    change: kpiData.conversionRateChange,
    icon: Target,
    format: (v: number) => `${v}%`,
  },
  {
    title: "Avg Deal Duration",
    value: kpiData.avgDealDuration,
    change: kpiData.avgDealDurationChange,
    icon: Clock,
    format: (v: number) => `${v} days`,
    invertChange: true,
  },
  {
    title: "Stuck Deals",
    value: kpiData.stuckDeals,
    change: kpiData.stuckDealsChange,
    icon: AlertTriangle,
    format: (v: number) => v.toString(),
    invertChange: true,
  },
];

const KpiCards = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {cards.map((card, i) => {
      const isPositive = card.invertChange ? card.change < 0 : card.change > 0;
      return (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.35 }}
          className="glass-card p-5 transition-shadow hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{card.title}</span>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="mt-3 flex items-end gap-2">
            <span className="text-2xl font-semibold text-card-foreground">{card.format(card.value)}</span>
            <span className={`mb-0.5 flex items-center gap-0.5 text-xs font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
              {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {Math.abs(card.change)}%
            </span>
          </div>
        </motion.div>
      );
    })}
  </div>
);

export default KpiCards;
