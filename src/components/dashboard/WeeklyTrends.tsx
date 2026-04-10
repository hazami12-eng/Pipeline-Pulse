import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { weeklyTrends } from "@/lib/mock-data";

const WeeklyTrends = () => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4, duration: 0.35 }}
    className="glass-card p-5"
  >
    <h2 className="text-sm font-semibold text-card-foreground">Weekly Trends</h2>
    <div className="mt-4 h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={weeklyTrends}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="week" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
          <Line type="monotone" dataKey="created" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Created" />
          <Line type="monotone" dataKey="closed" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} name="Closed" />
          <Line type="monotone" dataKey="conversion" stroke="hsl(var(--warning))" strokeWidth={2} dot={false} name="Conv. %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export default WeeklyTrends;
