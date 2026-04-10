import DashboardLayout from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { integrations } from "@/lib/mock-data";

const Integrations = () => (
  <DashboardLayout>
    <div className="mb-6">
      <h1 className="text-xl font-semibold text-foreground">Integrations</h1>
      <p className="mt-1 text-sm text-muted-foreground">Manage your connected CRM and tools</p>
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {integrations.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass-card flex items-center justify-between p-5 transition-shadow hover:shadow-md"
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{item.icon}</span>
            <div>
              <p className="text-sm font-medium text-card-foreground">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
          </div>
          <div className="text-right">
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                item.status === "connected"
                  ? "bg-success/15 text-success"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {item.status === "connected" ? "Connected" : "Not Connected"}
            </span>
            {item.lastSync && (
              <p className="mt-1 text-[10px] text-muted-foreground">Synced {item.lastSync}</p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </DashboardLayout>
);

export default Integrations;
