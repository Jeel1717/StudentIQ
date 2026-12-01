"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { MODEL_METRICS } from "@/lib/studentData";

const ERROR_CHART_DATA = [
  {
    metric: "MAE",
    "Linear Regression": MODEL_METRICS[0].mae,
    "Decision Tree": MODEL_METRICS[1].mae,
  },
  {
    metric: "RMSE",
    "Linear Regression": MODEL_METRICS[0].rmse,
    "Decision Tree": MODEL_METRICS[1].rmse,
  },
  {
    metric: "MSE",
    "Linear Regression": MODEL_METRICS[0].mse,
    "Decision Tree": MODEL_METRICS[1].mse,
  },
];

const R2_CHART_DATA = [
  {
    metric: "R² Score",
    "Linear Regression": MODEL_METRICS[0].r2,
    "Decision Tree": MODEL_METRICS[1].r2,
  },
];

export function ErrorComparisonChart({ height = 280 }: { height?: number }) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={ERROR_CHART_DATA}
          margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
          barGap={8}
        >
          <defs>
            <pattern
              id="sageStripePattern"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="8" fill="#9FB3A2" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#859C89"
                strokeWidth="2.5"
              />
            </pattern>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#EAF1E9" vertical={false} />
          <XAxis
            dataKey="metric"
            tick={{ fill: "#252A27", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "#DCE5DC" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#858F87", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(242, 246, 240, 0.7)" }}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderColor: "#DCE5DC",
              borderRadius: "12px",
              fontSize: "12px",
              color: "#252A27",
              boxShadow: "0 4px 16px rgba(37, 42, 39, 0.06)",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: "#252A27" }}
            iconType="circle"
          />
          <Bar
            dataKey="Linear Regression"
            fill="#C9F45B"
            stroke="#252A27"
            strokeOpacity={0.18}
            radius={[8, 8, 8, 8]}
            maxBarSize={42}
          />
          <Bar
            dataKey="Decision Tree"
            fill="url(#sageStripePattern)"
            radius={[8, 8, 8, 8]}
            maxBarSize={42}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function R2ComparisonChart({ height = 280 }: { height?: number }) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={R2_CHART_DATA}
          margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
          barGap={14}
        >
          <defs>
            <pattern
              id="sageStripePatternR2"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="8" fill="#9FB3A2" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#859C89"
                strokeWidth="2.5"
              />
            </pattern>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#EAF1E9" vertical={false} />
          <XAxis
            dataKey="metric"
            tick={{ fill: "#252A27", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "#DCE5DC" }}
            tickLine={false}
          />
          <YAxis
            domain={[-0.25, 0.25]}
            tick={{ fill: "#858F87", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(242, 246, 240, 0.7)" }}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderColor: "#DCE5DC",
              borderRadius: "12px",
              fontSize: "12px",
              color: "#252A27",
              boxShadow: "0 4px 16px rgba(37, 42, 39, 0.06)",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: "#252A27" }}
            iconType="circle"
          />
          <Bar
            dataKey="Linear Regression"
            fill="#C9F45B"
            stroke="#252A27"
            strokeOpacity={0.18}
            radius={[8, 8, 0, 0]}
            maxBarSize={54}
          />
          <Bar
            dataKey="Decision Tree"
            fill="url(#sageStripePatternR2)"
            radius={[0, 0, 8, 8]}
            maxBarSize={54}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SemiCircularGauge({
  value,
  max,
  label,
  displayValue,
  sublabel,
}: {
  value: number;
  max: number;
  label: string;
  displayValue: string;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(max, value));
  const ratio = max > 0 ? clamped / max : 0;
  const radius = 64;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-44 h-26 flex items-end justify-center">
        <svg viewBox="0 0 160 92" className="w-full h-full overflow-visible">
          {/* Background track */}
          <path
            d="M 16 80 A 64 64 0 0 1 144 80"
            fill="none"
            stroke="#EAF1E9"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* Progress arc */}
          <path
            d="M 16 80 A 64 64 0 0 1 144 80"
            fill="none"
            stroke="#C9F45B"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute bottom-1 text-center">
          <p className="text-3xl font-extrabold tracking-tight text-[#252A27] leading-none">
            {displayValue}
          </p>
          {sublabel && (
            <p className="text-[11px] font-medium text-[#858F87] mt-1">
              {sublabel}
            </p>
          )}
        </div>
      </div>
      <p className="text-xs font-semibold text-[#858F87] mt-2">{label}</p>
    </div>
  );
}
