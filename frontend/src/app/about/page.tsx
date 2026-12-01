import { BookOpen, Database, GitBranch, Scale, ShieldAlert } from "lucide-react";
import { DATASET_STATS } from "@/lib/studentData";

export default function AboutPage() {
  const metricDefinitions = [
    {
      name: "MAE (Mean Absolute Error)",
      detail:
        "The average absolute difference between predicted and actual G3 grades. An MAE of 3.40 means predictions are off by about 3.4 grade points on average.",
    },
    {
      name: "MSE (Mean Squared Error)",
      detail:
        "The average of squared prediction errors. Squaring penalizes larger mistakes more heavily than smaller ones.",
    },
    {
      name: "RMSE (Root Mean Squared Error)",
      detail:
        "The square root of MSE, bringing the error back to the original 0–20 grade scale while still highlighting larger errors.",
    },
    {
      name: "R² Score (Coefficient of Determination)",
      detail:
        "Measures how much of the variation in final grades the model explains. Values closer to 1.0 are stronger; negative values indicate worse performance than predicting the average grade.",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Purpose */}
      <section className="luxury-card rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#244B3B]">
          <BookOpen className="h-4 w-4 text-[#C4A66A]" />
          Project Purpose
        </div>
        <h2 className="font-serif-display text-3xl font-semibold text-[#244B3B]">
          Student Performance Prediction Using Machine Learning Algorithms
        </h2>
        <p className="text-sm sm:text-base text-[#333B36]/80 leading-relaxed max-w-3xl">
          StudentIQ is a college machine learning mini-project designed to
          estimate secondary-school students&apos; final Mathematics grade (
          <span className="font-semibold text-[#244B3B]">G3</span>) using
          demographic, family, study habit, and lifestyle attributes. By
          intentionally excluding prior exam grades (G1 and G2), the project
          focuses on early-stage indicators that educators and students can
          observe before major assessments take place.
        </p>
      </section>

      {/* Dataset & Methodology */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#244B3B]">
            <Database className="h-5 w-5 text-[#C4A66A]" />
            <h3 className="font-serif-display text-2xl font-semibold">
              The Dataset (395 Records)
            </h3>
          </div>
          <p className="text-sm text-[#333B36]/80 leading-relaxed">
            The project uses{" "}
            <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs font-medium text-[#244B3B]">
              {DATASET_STATS.sourceFile}
            </code>
            , containing{" "}
            <span className="font-semibold text-[#244B3B]">
              {DATASET_STATS.totalRecords} student records
            </span>{" "}
            and{" "}
            <span className="font-semibold text-[#244B3B]">
              {DATASET_STATS.totalColumns} columns
            </span>{" "}
            from two Portuguese secondary schools.
          </p>
          <ul className="space-y-2 text-sm text-[#333B36]/80 list-disc pl-5">
            <li>
              <span className="font-medium text-[#333B36]">Target (G3):</span>{" "}
              Final Mathematics grade on a 0 to 20 scale.
            </li>
            <li>
              <span className="font-medium text-[#333B36]">
                Excluded (G1, G2):
              </span>{" "}
              First and second period grades are removed so the model does not
              rely on previous exam scores.
            </li>
            <li>
              <span className="font-medium text-[#333B36]">
                30 Input Features:
              </span>{" "}
              A mix of numerical fields (age, absences, past failures) and
              categorical fields (school, parental jobs, study time, internet
              access).
            </li>
          </ul>
        </div>

        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#244B3B]">
            <GitBranch className="h-5 w-5 text-[#C4A66A]" />
            <h3 className="font-serif-display text-2xl font-semibold">
              Project Methodology
            </h3>
          </div>
          <ol className="space-y-2.5 text-sm text-[#333B36]/80 list-decimal pl-5 leading-relaxed">
            <li>
              Load the semicolon-separated CSV file using{" "}
              <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs">
                pandas
              </code>
              .
            </li>
            <li>
              Split data into{" "}
              <span className="font-medium text-[#333B36]">
                80% training (316)
              </span>{" "}
              and{" "}
              <span className="font-medium text-[#333B36]">
                20% testing (79)
              </span>{" "}
              with{" "}
              <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs">
                random_state=42
              </code>
              .
            </li>
            <li>
              Preprocess numerical features with median imputation and{" "}
              <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs">
                StandardScaler
              </code>
              , and categorical features with most-frequent imputation and{" "}
              <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs">
                OneHotEncoder
              </code>
              .
            </li>
            <li>
              Train both pipelines on the exact same split, compare MAE, MSE,
              RMSE, and R², and save the winning pipeline as{" "}
              <code className="rounded bg-[#F7F5EF] px-1.5 py-0.5 text-xs">
                best_model.pkl
              </code>
              .
            </li>
          </ol>
        </div>
      </section>

      {/* Algorithms in Simple Language */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="luxury-card rounded-2xl p-6 space-y-3">
          <span className="inline-block rounded-full bg-[#E8EEE8] px-3 py-1 text-xs font-semibold text-[#244B3B]">
            Algorithm 1
          </span>
          <h3 className="font-serif-display text-2xl font-semibold text-[#244B3B]">
            Linear Regression
          </h3>
          <p className="text-sm text-[#333B36]/80 leading-relaxed">
            Linear Regression learns a weighted combination of all student
            attributes to estimate the final grade. Each feature adds or
            subtracts a consistent amount based on its overall trend in the
            training data. Because it is simple and less prone to memorizing
            noise on small datasets, it achieved the best test performance here.
          </p>
        </div>

        <div className="luxury-card rounded-2xl p-6 space-y-3">
          <span className="inline-block rounded-full bg-[#C4A66A]/20 px-3 py-1 text-xs font-semibold text-[#244B3B]">
            Algorithm 2
          </span>
          <h3 className="font-serif-display text-2xl font-semibold text-[#244B3B]">
            Decision Tree Regressor
          </h3>
          <p className="text-sm text-[#333B36]/80 leading-relaxed">
            A Decision Tree Regressor splits students into smaller and smaller
            groups using a sequence of yes/no rules (for example, number of
            past failures or absences) and predicts the average grade of each
            group. While flexible, an unconstrained tree can easily memorize the
            316 training records and generalize poorly to unseen test students.
          </p>
        </div>
      </section>

      {/* Evaluation Metrics */}
      <section className="luxury-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 text-[#244B3B]">
          <Scale className="h-5 w-5 text-[#C4A66A]" />
          <h3 className="font-serif-display text-2xl font-semibold">
            Understanding the Evaluation Metrics
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {metricDefinitions.map((item) => (
            <div
              key={item.name}
              className="rounded-xl bg-[#F7F5EF] border border-[#244B3B]/10 p-4 space-y-1.5"
            >
              <p className="text-sm font-semibold text-[#244B3B]">{item.name}</p>
              <p className="text-xs sm:text-sm text-[#333B36]/80 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Limitations */}
      <section className="luxury-card rounded-2xl p-6 bg-[#E8EEE8]/55 border border-[#244B3B]/15 space-y-3">
        <div className="flex items-center gap-2.5 text-[#244B3B]">
          <ShieldAlert className="h-5 w-5 text-[#C4A66A]" />
          <h3 className="font-serif-display text-2xl font-semibold">
            Key Limitations
          </h3>
        </div>
        <ul className="space-y-2 text-sm text-[#333B36]/85 list-disc pl-5 leading-relaxed">
          <li>
            <span className="font-medium text-[#333B36]">
              Small sample size:
            </span>{" "}
            With 395 total records (79 in the test set), models have limited
            examples to learn complex patterns.
          </li>
          <li>
            <span className="font-medium text-[#333B36]">
              Excluding G1 and G2:
            </span>{" "}
            Removing prior exam grades makes the task realistic for early
            prediction, but naturally lowers R² because human academic outcomes
            depend on many unmeasured factors (teaching quality, test anxiety,
            personal events).
          </li>
          <li>
            <span className="font-medium text-[#333B36]">
              Context specificity:
            </span>{" "}
            Patterns learned from two Portuguese secondary schools may not
            generalize directly to other regions or grading systems without
            retraining.
          </li>
        </ul>
      </section>
    </div>
  );
}
