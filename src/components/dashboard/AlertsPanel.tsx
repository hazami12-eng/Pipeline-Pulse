import { motion } from "framer-motion";
import { AlertTriangle, Clock } from "lucide-react";
import { alerts } from "@/lib/mock-data";

const AlertsPanel = () => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.55, duration: 0.35 }}
    className="glass-card p-5"
  >
    <h2 className="text-sm font-semibold text-card-foreground">Alerts</h2>
    <div className="mt-4 space-y-2">
      {alerts.map((alert) => (
        <div key={alert.id} className="flex items-center justify-between rounded-md border border-border p-3 transition-colors hover:bg-muted/50">
          <div className="flex items-center gap-3">
            {alert.type === "stuck" ? (
              <Clock className="h-4 w-4 text-warning" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-destructive" />
            )}
            <div>
              <p className="text-xs font-medium text-card-foreground">{alert.dealName}</p>
              <p className="text-[11px] text-muted-foreground">{alert.stage} · {alert.owner}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-card-foreground">${(alert.value / 1000).toFixed(0)}k</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                alert.type === "stuck"
                  ? "bg-warning/15 text-warning"
                  : "bg-destructive/15 text-destructive"
              }`}
            >
              {alert.daysInactive}d inactive
            </span>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export default AlertsPanel;
