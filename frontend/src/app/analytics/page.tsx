import { Award, CheckCircle2 } from "lucide-react";
import { DATASET_STATS, MODEL_METRICS } from "@/lib/studentData";
import {
  ErrorComparisonChart,
  R2ComparisonChart,
} from "@/components/ModelComparisonChart";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* Best Model Highlight Banner */}
      <section className="luxury-card rounded-2xl p-6 sm:p-7 bg-white border-l-4 border-l-[#244B3B]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#244B3B]">
              <Award className="h-4 w-4 text-[#C4A66A]" />
              Current Best Performing Model
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#244B3B]">
              Linear Regression (best_model.pkl)
            </h2>
            <p className="text-sm text-[#333B36]/80 max-w-2xl">
              Evaluated on {DATASET_STATS.testCount} unseen test records (20% of
              the {DATASET_STATS.totalRecords}-student dataset,{" "}
              <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs">
                random_state={DATASET_STATS.randomState}
              </code>
              ) with G1 and G2 excluded.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 rounded-xl bg-[#E8EEE8] px-4 py-3 border border-[#244B3B]/10">
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#244B3B]/75">
                R² Score
              </p>
              <p className="font-serif-display text-2xl font-semibold text-[#244B3B]">
                0.1415
              </p>
            </div>
            <div className="h-8 w-px bg-[#244B3B]/15" />
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#244B3B]/75">
                RMSE
              </p>
              <p className="font-serif-display text-2xl font-semibold text-[#244B3B]">
                4.1957
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Model Comparison Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MODEL_METRICS.map((model) => (
          <div
            key={model.id}
            className={`luxury-card luxury-card-hover rounded-2xl p-6 space-y-5 ${model.isBest ? "ring-1 ring-[#C4A66A]/60" : ""
              }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#244B3B]">
                  {model.name}
                </h3>
                <p className="text-xs text-[#333B36]/65 mt-0.5">
                  Scikit-learn Pipeline with ColumnTransformer
                </p>
              </div>
              {model.isBest ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#244B3B] px-3 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#C4A66A]" />
                  Best Model
                </span>
              ) : (
                <span className="rounded-full bg-[#F7F5EF] border border-[#244B3B]/15 px-3 py-1 text-xs font-medium text-[#333B36]/75">
                  Baseline Comparison
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#F7F5EF] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#333B36]/60">
                  MAE
                </p>
                <p className="font-serif-display text-xl font-semibold text-[#244B3B] mt-1">
                  {model.mae.toFixed(4)}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F5EF] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#333B36]/60">
                  MSE
                </p>
                <p className="font-serif-display text-xl font-semibold text-[#244B3B] mt-1">
                  {model.mse.toFixed(4)}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F5EF] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#333B36]/60">
                  RMSE
                </p>
                <p className="font-serif-display text-xl font-semibold text-[#244B3B] mt-1">
                  {model.rmse.toFixed(4)}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F5EF] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#333B36]/60">
                  R² Score
                </p>
                <p className="font-serif-display text-xl font-semibold text-[#244B3B] mt-1">
                  {model.r2.toFixed(4)}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#333B36]/80 leading-relaxed">
              {model.summary}
            </p>
          </div>
        ))}
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="font-serif-display text-2xl font-semibold text-[#244B3B]">
              Error Metrics (MAE, RMSE, MSE)
            </h3>
            <p className="text-xs text-[#333B36]/65 mt-0.5">
              Lower values represent smaller average prediction errors
            </p>
          </div>
          <ErrorComparisonChart height={290} />
        </div>

        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="font-serif-display text-2xl font-semibold text-[#244B3B]">
              Goodness-of-Fit (R² Score)
            </h3>
            <p className="text-xs text-[#333B36]/65 mt-0.5">
              Higher R² indicates better variance explanation; negative values
              perform worse than predicting the mean
            </p>
          </div>
          <R2ComparisonChart height={290} />
        </div>
      </section>

      {/* Exact Metrics Table */}
      <section className="luxury-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-[#244B3B]/10">
          <h3 className="font-serif-display text-2xl font-semibold text-[#244B3B]">
            Evaluation Summary Table
          </h3>
          <p className="text-xs text-[#333B36]/65 mt-0.5">
            Exact metrics recorded from{" "}
            <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5">
              train_model.py
            </code>
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F5EF] text-xs uppercase tracking-wider text-[#333B36]/70">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Model</th>
                <th className="px-6 py-3.5 font-semibold text-right">MAE</th>
                <th className="px-6 py-3.5 font-semibold text-right">MSE</th>
                <th className="px-6 py-3.5 font-semibold text-right">RMSE</th>
                <th className="px-6 py-3.5 font-semibold text-right">
                  R² Score
                </th>
                <th className="px-6 py-3.5 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#244B3B]/10">
              {MODEL_METRICS.map((model) => (
                <tr key={model.id} className="hover:bg-[#F7F5EF]/60">
                  <td className="px-6 py-4 font-medium text-[#244B3B]">
                    {model.name}
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums">
                    {model.mae.toFixed(4)}
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums">
                    {model.mse.toFixed(4)}
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums">
                    {model.rmse.toFixed(4)}
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums font-medium">
                    {model.r2.toFixed(4)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {model.isBest ? (
                      <span className="inline-flex rounded-full bg-[#E8EEE8] px-2.5 py-0.5 text-xs font-semibold text-[#244B3B]">
                        Best Model
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full bg-[#F7F5EF] px-2.5 py-0.5 text-xs text-[#333B36]/70">
                        Evaluated
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
