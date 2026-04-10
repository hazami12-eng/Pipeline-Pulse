import { motion } from "framer-motion";
import { pipelineStages } from "@/lib/mock-data";

const healthColors = {
  healthy: "bg-success/15 text-success border-success/30",
  warning: "bg-warning/15 text-warning border-warning/30",
  critical: "bg-destructive/15 text-destructive border-destructive/30",
};

const barColors = {
  healthy: "bg-success",
  warning: "bg-warning",
  critical: "bg-destructive",
};

const maxDeals = Math.max(...pipelineStages.map((s) => s.deals));

const PipelineView = () => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.35 }}
    className="glass-card p-5"
  >
    <h2 className="text-sm font-semibold text-card-foreground">Pipeline Stages</h2>
    <div className="mt-4 space-y-3">
      {pipelineStages.map((stage, i) => (
        <div key={stage.name} className="flex items-center gap-4">
          <span className="w-24 shrink-0 text-xs font-medium text-muted-foreground">{stage.name}</span>
          <div className="relative flex-1">
            <div className="h-7 w-full rounded-md bg-muted" />
            <motion.div
              className={`absolute inset-y-0 left-0 rounded-md ${barColors[stage.health]}`}
              initial={{ width: 0 }}
              animate={{ width: `${(stage.deals / maxDeals) * 100}%` }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.5, ease: "easeOut" }}
            />
            <span className="absolute inset-y-0 left-2 flex items-center text-xs font-medium text-card-foreground">
              {stage.deals} deals
            </span>
          </div>
          <span className="w-20 shrink-0 text-right text-xs font-medium text-muted-foreground">
            ${(stage.value / 1000).toFixed(0)}k
          </span>
          <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${healthColors[stage.health]}`}>
            {stage.health}
          </span>
        </div>
      ))}
    </div>
  </motion.div>
);

export default PipelineView;
