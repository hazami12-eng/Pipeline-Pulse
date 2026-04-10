import { motion } from "framer-motion";
import { Sparkles, AlertTriangle, AlertCircle, CheckCircle, Info } from "lucide-react";
import { aiInsights } from "@/lib/mock-data";

const typeConfig = {
  warning: { icon: AlertTriangle, className: "text-warning" },
  critical: { icon: AlertCircle, className: "text-destructive" },
  success: { icon: CheckCircle, className: "text-success" },
  info: { icon: Info, className: "text-primary" },
};

const AiInsights = () => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5, duration: 0.35 }}
    className="glass-card p-5"
  >
    <div className="flex items-center gap-2">
      <Sparkles className="h-4 w-4 text-primary" />
      <h2 className="text-sm font-semibold text-card-foreground">AI Insights</h2>
    </div>
    <div className="mt-4 space-y-3">
      {aiInsights.map((insight) => {
        const config = typeConfig[insight.type];
        const Icon = config.icon;
        return (
          <div key={insight.id} className="flex gap-3 rounded-md border border-border bg-muted/50 p-3">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.className}`} />
            <div>
              <p className="text-xs font-semibold text-card-foreground">{insight.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{insight.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  </motion.div>
);

export default AiInsights;
