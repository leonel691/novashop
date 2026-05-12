"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatPrice } from "@/lib/utils";

export type SalesPoint = { label: string; revenue: number; orders: number };

export function AdminSalesChart({ data }: { data: SalesPoint[] }) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f766e" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#0f766e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 40px rgb(0 0 0 / 0.08)",
            }}
            formatter={(value: unknown, name: string) => {
              if (name === "revenue" && typeof value === "number")
                return [formatPrice(value, "XAF"), "Chiffre d’affaires"];
              if (name === "orders" && typeof value === "number")
                return [value, "Commandes"];
              return [String(value ?? ""), name];
            }}
            labelStyle={{ fontWeight: 600, color: "#111827" }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#0f766e"
            strokeWidth={2}
            fill="url(#fillRevenue)"
            name="revenue"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
