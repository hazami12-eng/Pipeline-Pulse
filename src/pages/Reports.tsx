import DashboardLayout from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { FileText, Download, Loader2 } from "lucide-react";
import { reports } from "@/lib/mock-data";

const Reports = () => (
  <DashboardLayout>
    <div className="mb-6">
      <h1 className="text-xl font-semibold text-foreground">Reports</h1>
      <p className="mt-1 text-sm text-muted-foreground">Auto-generated weekly pipeline reports</p>
    </div>
    <div className="space-y-2">
      {reports.map((report, i) => (
        <motion.div
          key={report.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="glass-card flex items-center justify-between p-4 transition-shadow hover:shadow-md"
        >
          <div className="flex items-center gap-3">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-card-foreground">{report.title}</p>
              <p className="text-xs text-muted-foreground">{report.type} · {report.date}</p>
            </div>
          </div>
          {report.status === "ready" ? (
            <button className="flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20">
              <Download className="h-3 w-3" />
              Download
            </button>
          ) : (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" />
              Generating...
            </span>
          )}
        </motion.div>
      ))}
    </div>
  </DashboardLayout>
);

export default Reports;
