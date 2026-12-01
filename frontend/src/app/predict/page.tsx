"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  DEFAULT_STUDENT_FORM,
  FORM_SECTIONS,
  STUDENT_FEATURE_FIELDS,
  StudentFormValues,
} from "@/lib/studentData";
import { SemiCircularGauge } from "@/components/ModelComparisonChart";

interface PredictionApiResponse {
  predicted_g3: number;
  scale: string;
  model: string;
}

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");
const API_URL = `${API_BASE_URL}/predict`;

export default function PredictPage() {
  const [formValues, setFormValues] =
    useState<StudentFormValues>(DEFAULT_STUDENT_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [predictionResult, setPredictionResult] =
    useState<PredictionApiResponse | null>(null);

  const handleFieldChange = (
    key: keyof StudentFormValues,
    value: string | number
  ) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    for (const field of STUDENT_FEATURE_FIELDS) {
      const val = formValues[field.key];
      if (field.type === "number") {
        const num = Number(val);
        if (val === ("" as unknown as number) || Number.isNaN(num)) {
          nextErrors[field.key] = `Please enter a valid number for ${field.label}.`;
        } else if (field.min !== undefined && num < field.min) {
          nextErrors[field.key] = `Minimum allowed value is ${field.min}.`;
        } else if (field.max !== undefined && num > field.max) {
          nextErrors[field.key] = `Maximum allowed value is ${field.max}.`;
        }
      } else if (!val) {
        nextErrors[field.key] = `Please select ${field.label}.`;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPayload = () => ({
    school: formValues.school,
    sex: formValues.sex,
    age: Number(formValues.age),
    address: formValues.address,
    famsize: formValues.famsize,
    Pstatus: formValues.Pstatus,
    Medu: Number(formValues.Medu),
    Fedu: Number(formValues.Fedu),
    Mjob: formValues.Mjob,
    Fjob: formValues.Fjob,
    reason: formValues.reason,
    guardian: formValues.guardian,
    traveltime: Number(formValues.traveltime),
    studytime: Number(formValues.studytime),
    failures: Number(formValues.failures),
    schoolsup: formValues.schoolsup,
    famsup: formValues.famsup,
    paid: formValues.paid,
    activities: formValues.activities,
    nursery: formValues.nursery,
    higher: formValues.higher,
    internet: formValues.internet,
    romantic: formValues.romantic,
    famrel: Number(formValues.famrel),
    freetime: Number(formValues.freetime),
    goout: Number(formValues.goout),
    Dalc: Number(formValues.Dalc),
    Walc: Number(formValues.Walc),
    health: Number(formValues.health),
    absences: Number(formValues.absences),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validateForm()) {
      setPredictionResult(null);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildPayload()),
      });

      if (!response.ok) {
        let detail = `Server responded with status ${response.status}.`;
        try {
          const errData = await response.json();
          if (typeof errData?.detail === "string") {
            detail = errData.detail;
          }
        } catch {
          // Keep default status message when body is not JSON
        }
        throw new Error(detail);
      }

      const data: PredictionApiResponse = await response.json();
      setPredictionResult(data);
    } catch (err) {
      setPredictionResult(null);
      if (err instanceof TypeError) {
        setApiError(
          `Could not connect to the StudentIQ backend at ${API_BASE_URL}. Please make sure the FastAPI server is running.`
        );
      } else if (err instanceof Error) {
        setApiError(err.message);
      } else {
        setApiError("An unexpected error occurred while predicting performance.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormValues(DEFAULT_STUDENT_FORM);
    setErrors({});
    setApiError(null);
    setPredictionResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Scope Notice */}
      <div className="bento-card p-5 bg-white flex items-start gap-3.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F6F0] text-[#252A27] shrink-0">
          <Info className="h-4 w-4" />
        </div>
        <div className="text-sm text-[#858F87] space-y-1">
          <p className="font-bold text-[#252A27]">
            30 Input Features • G1 &amp; G2 Excluded
          </p>
          <p className="text-xs sm:text-sm leading-relaxed">
            Every field maps directly to{" "}
            <code className="rounded-md bg-[#F2F6F0] px-1.5 py-0.5 text-xs font-medium text-[#252A27]">
              data/student-mat.csv
            </code>
            . Previous exam grades (G1, G2) and target grade (G3) are excluded.
            Predictions are computed live by{" "}
            <code className="rounded-md bg-[#F2F6F0] px-1.5 py-0.5 text-xs font-medium text-[#252A27]">
              best_model.pkl
            </code>{" "}
            via FastAPI.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Form Column */}
        <form onSubmit={handleSubmit} className="xl:col-span-2 space-y-5" noValidate>
          {FORM_SECTIONS.map((section, idx) => {
            const fields = STUDENT_FEATURE_FIELDS.filter(
              (f) => f.section === section.id
            );

            return (
              <section key={section.id} className="bento-card p-6 space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-[#DCE5DC] pb-3.5">
                  <div>
                    <h2 className="text-lg font-bold text-[#252A27]">
                      {section.title}
                    </h2>
                    <p className="text-xs text-[#858F87] mt-0.5">
                      {section.description}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F2F6F0] border border-[#DCE5DC] px-2.5 py-0.5 text-[11px] font-semibold text-[#858F87]">
                    Section {idx + 1}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fields.map((field) => {
                    const errorMsg = errors[field.key];
                    const inputId = `field-${field.key}`;

                    return (
                      <div key={field.key} className="space-y-1.5">
                        <label
                          htmlFor={inputId}
                          className="block text-xs font-semibold text-[#252A27]"
                        >
                          {field.label}
                          <span className="ml-1.5 font-normal text-[#858F87]">
                            ({field.key})
                          </span>
                        </label>

                        {field.type === "select" ? (
                          <select
                            id={inputId}
                            value={String(formValues[field.key])}
                            onChange={(e) =>
                              handleFieldChange(field.key, e.target.value)
                            }
                            className={`w-full rounded-xl border bg-[#F2F6F0] px-3.5 py-2.5 text-sm text-[#252A27] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                              errorMsg
                                ? "border-red-500 focus:ring-red-200"
                                : "border-[#DCE5DC] focus:border-[#252A27] focus:ring-[#C9F45B]/50"
                            }`}
                          >
                            {field.options?.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={inputId}
                            type="number"
                            min={field.min}
                            max={field.max}
                            placeholder={field.placeholder}
                            value={formValues[field.key]}
                            onChange={(e) =>
                              handleFieldChange(
                                field.key,
                                e.target.value === ""
                                  ? ("" as unknown as number)
                                  : Number(e.target.value)
                              )
                            }
                            className={`w-full rounded-xl border bg-[#F2F6F0] px-3.5 py-2.5 text-sm text-[#252A27] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                              errorMsg
                                ? "border-red-500 focus:ring-red-200"
                                : "border-[#DCE5DC] focus:border-[#252A27] focus:ring-[#C9F45B]/50"
                            }`}
                          />
                        )}

                        {errorMsg ? (
                          <p className="flex items-center gap-1 text-xs text-red-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errorMsg}
                          </p>
                        ) : (
                          <p className="text-[11px] text-[#858F87]">
                            {field.helper}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Form Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DC] bg-white px-5 py-2.5 text-sm font-semibold text-[#252A27] hover:bg-[#F2F6F0] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4 text-[#858F87]" />
              Reset Defaults
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9F45B] px-7 py-3 text-sm font-bold text-[#252A27] shadow-xs hover:brightness-95 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Predicting...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Predict Performance
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results Card Column */}
        <aside className="xl:sticky xl:top-24 space-y-5">
          <div className="bento-card p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#252A27]">
                Prediction Result
              </h3>
              <span className="rounded-full bg-[#C9F45B] px-3 py-0.5 text-[11px] font-bold text-[#252A27]">
                Live Model
              </span>
            </div>

            {isLoading ? (
              <div className="rounded-2xl bg-[#F2F6F0] border border-[#DCE5DC] p-8 text-center space-y-3">
                <Loader2 className="h-7 w-7 animate-spin text-[#252A27] mx-auto" />
                <p className="text-sm font-bold text-[#252A27]">
                  Calculating Prediction...
                </p>
                <p className="text-xs text-[#858F87]">
                  Sending 30 student attributes to the trained pipeline.
                </p>
              </div>
            ) : apiError ? (
              <div className="rounded-2xl bg-red-50 border border-red-200 p-5 space-y-2">
                <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Prediction Request Failed
                </div>
                <p className="text-xs text-red-700/90 leading-relaxed">
                  {apiError}
                </p>
              </div>
            ) : predictionResult ? (
              <div className="space-y-5">
                <div className="rounded-2xl bg-[#F2F6F0] border border-[#DCE5DC] p-5 flex flex-col items-center">
                  <SemiCircularGauge
                    value={predictionResult.predicted_g3}
                    max={20}
                    displayValue={predictionResult.predicted_g3.toFixed(2)}
                    sublabel="out of 20"
                    label="Predicted Final Math Grade (G3)"
                  />
                </div>

                <div className="rounded-2xl bg-[#F2F6F0] border border-[#DCE5DC] p-4 space-y-1.5 text-xs text-[#858F87]">
                  <p className="flex items-center gap-1.5 font-bold text-[#252A27]">
                    <CheckCircle2 className="h-4 w-4 text-[#252A27]" />
                    Prediction Complete
                  </p>
                  <p className="leading-relaxed">
                    Computed using{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#252A27]">
                      {predictionResult.model}
                    </code>{" "}
                    (Linear Regression pipeline) on a {predictionResult.scale}{" "}
                    grade scale.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#F2F6F0] border border-dashed border-[#DCE5DC] p-6 text-center space-y-2">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#C9F45B] text-[#252A27]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="text-sm font-bold text-[#252A27]">
                  Ready to Predict
                </p>
                <p className="text-xs text-[#858F87] leading-relaxed">
                  Review or adjust the 30 student attributes and click{" "}
                  <span className="font-semibold text-[#252A27]">
                    Predict Performance
                  </span>{" "}
                  to get a live G3 grade estimate.
                </p>
              </div>
            )}

            {/* Estimate Disclaimer */}
            <div className="border-t border-[#DCE5DC] pt-4">
              <p className="text-xs text-[#858F87] leading-relaxed">
                <span className="font-semibold text-[#252A27]">
                  Important Disclaimer:
                </span>{" "}
                A machine learning grade prediction is a statistical estimate
                based on historical patterns, not a guarantee of a student&apos;s
                actual academic outcome.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
