import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  Cpu,
  Database,
  Target,
} from "lucide-react";
import { DATASET_STATS, MODEL_METRICS } from "@/lib/studentData";
import {
  ErrorComparisonChart,
  SemiCircularGauge,
} from "@/components/ModelComparisonChart";

export default function DashboardPage() {
  const bestModel = MODEL_METRICS[0];

  const statCards = [
    {
      label: "Dataset Size",
      value: `${DATASET_STATS.totalRecords}`,
      detail: `${DATASET_STATS.totalColumns} columns • 30 inputs`,
      icon: Database,
      highlight: true,
    },
    {
      label: "Algorithms",
      value: "2",
      detail: "Linear Regression & Tree",
      icon: Cpu,
      highlight: false,
    },
    {
      label: "Target Grade",
      value: DATASET_STATS.targetVariable,
      detail: `Final Math (${DATASET_STATS.targetScale})`,
      icon: Target,
      highlight: false,
    },
    {
      label: "Best R² Score",
      value: bestModel.r2.toFixed(4),
      detail: `${bestModel.shortName} • RMSE ${bestModel.rmse.toFixed(2)}`,
      icon: Award,
      highlight: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Bento Row: Welcome Hero + Semi-Circular Split Gauge */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bento-card p-6 sm:p-7 lg:col-span-2 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F6F0] border border-[#DCE5DC] px-3 py-1 text-xs font-semibold text-[#252A27]">
              <span className="h-2 w-2 rounded-full bg-[#C9F45B]" />
              StudentIQ EdTech Analytics
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#252A27] leading-snug">
              Predict Final Mathematics Grades Early &amp; Clearly
            </h2>
            <p className="text-sm text-[#858F87] leading-relaxed max-w-2xl">
              StudentIQ analyzes demographic, family, study, and lifestyle
              attributes to estimate a student&apos;s final Mathematics grade (
              <span className="font-semibold text-[#252A27]">G3</span>) without
              relying on prior exam scores (G1 and G2).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/predict"
              className="inline-flex items-center gap-2 rounded-full bg-[#C9F45B] px-5 py-2.5 text-sm font-bold text-[#252A27] hover:brightness-95 transition-all shadow-xs"
            >
              Predict Student Grade
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/analytics"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2F6F0] border border-[#DCE5DC] px-5 py-2.5 text-sm font-semibold text-[#252A27] hover:bg-[#E3EBE2] transition-colors"
            >
              <BarChart3 className="h-4 w-4 text-[#858F87]" />
              Model Analytics
            </Link>
          </div>
        </div>

        {/* Semi-circular gauge card */}
        <div className="bento-card p-6 flex flex-col items-center justify-between text-center">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-semibold text-[#858F87]">
              Training Split
            </span>
            <span className="rounded-full bg-[#F2F6F0] border border-[#DCE5DC] px-2.5 py-0.5 text-[11px] font-semibold text-[#252A27]">
              random_state=42
            </span>
          </div>

          <div className="py-3">
            <SemiCircularGauge
              value={DATASET_STATS.trainCount}
              max={DATASET_STATS.totalRecords}
              displayValue="80%"
              sublabel={`${DATASET_STATS.trainCount} / ${DATASET_STATS.totalRecords} rows`}
              label="316 Train • 79 Test Records"
            />
          </div>

          <p className="text-xs text-[#858F87]">
            Evaluated on {DATASET_STATS.testCount} unseen test students
          </p>
        </div>
      </section>

      {/* Bento Metric Cards */}
      <section aria-label="Dataset and model summary">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bento-card bento-card-hover p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#858F87]">
                    {card.label}
                  </span>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      card.highlight
                        ? "bg-[#C9F45B] text-[#252A27]"
                        : "bg-[#F2F6F0] text-[#252A27]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-extrabold tracking-tight text-[#252A27]">
                    {card.value}
                  </p>
                  <p className="text-xs text-[#858F87] mt-1">{card.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Bento Row: Chart + Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bento-card p-6 lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-[#252A27]">
                Model Error Comparison
              </h3>
              <p className="text-xs text-[#858F87]">
                Lower error values indicate better performance on the test split
              </p>
            </div>
            <span className="self-start sm:self-auto rounded-full bg-[#F2F6F0] border border-[#DCE5DC] px-3 py-1 text-xs font-semibold text-[#252A27]">
              MAE • RMSE • MSE
            </span>
          </div>

          <ErrorComparisonChart height={270} />
        </div>

        <div className="bento-card p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#C9F45B] px-3 py-0.5 text-[11px] font-bold text-[#252A27]">
              Winning Pipeline
            </span>
            <h3 className="text-lg font-bold text-[#252A27]">
              {bestModel.name}
            </h3>
            <p className="text-sm text-[#858F87] leading-relaxed">
              Outperforms Decision Tree Regressor across every evaluation metric
              when predicting final grades from non-exam student attributes.
            </p>
            <div className="rounded-xl bg-[#F2F6F0] border border-[#DCE5DC] p-4 grid grid-cols-2 gap-3">
              <div>
                <p className="text-[11px] font-medium text-[#858F87]">MAE</p>
                <p className="text-base font-bold text-[#252A27]">
                  {bestModel.mae.toFixed(4)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#858F87]">MSE</p>
                <p className="text-base font-bold text-[#252A27]">
                  {bestModel.mse.toFixed(4)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#858F87]">RMSE</p>
                <p className="text-base font-bold text-[#252A27]">
                  {bestModel.rmse.toFixed(4)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#858F87]">R²</p>
                <p className="text-base font-bold text-[#252A27]">
                  {bestModel.r2.toFixed(4)}
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/predict"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9F45B] px-4 py-2.5 text-sm font-bold text-[#252A27] hover:brightness-95 transition-all"
          >
            Launch Predictor
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
