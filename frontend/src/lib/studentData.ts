export interface ModelMetric {
  id: "linear_regression" | "decision_tree";
  name: string;
  shortName: string;
  mae: number;
  mse: number;
  rmse: number;
  r2: number;
  isBest: boolean;
  summary: string;
}

export const DATASET_STATS = {
  totalRecords: 395,
  totalColumns: 33,
  inputFeatures: 30,
  excludedFeatures: ["G1", "G2"],
  targetVariable: "G3",
  targetScale: "0 – 20",
  trainCount: 316,
  testCount: 79,
  splitRatio: "80% Train / 20% Test",
  randomState: 42,
  sourceFile: "data/student-mat.csv",
};

export const MODEL_METRICS: ModelMetric[] = [
  {
    id: "linear_regression",
    name: "Linear Regression",
    shortName: "Linear Regression",
    mae: 3.3953,
    mse: 17.6037,
    rmse: 4.1957,
    r2: 0.1415,
    isBest: true,
    summary:
      "Achieves lower prediction error across MAE, MSE, and RMSE and positive explained variance (R² = 0.1415), making it the stronger model on this dataset without prior exam grades.",
  },
  {
    id: "decision_tree",
    name: "Decision Tree Regressor",
    shortName: "Decision Tree",
    mae: 3.6329,
    mse: 23.4051,
    rmse: 4.8379,
    r2: -0.1414,
    isBest: false,
    summary:
      "Captures non-linear splits but overfits the 316-student training split, leading to higher test error and a negative R² score (-0.1414) on unseen records.",
  },
];

export type FieldType = "select" | "number";

export interface FieldOption {
  value: string;
  label: string;
}

export interface StudentFeatureField {
  key: keyof StudentFormValues;
  label: string;
  type: FieldType;
  section: "personal" | "family" | "study" | "lifestyle";
  helper: string;
  options?: FieldOption[];
  min?: number;
  max?: number;
  placeholder?: string;
}

export interface StudentFormValues {
  // Personal Information (7)
  school: string;
  sex: string;
  age: number;
  address: string;
  reason: string;
  guardian: string;
  romantic: string;
  // Family Background (8)
  famsize: string;
  Pstatus: string;
  Medu: string;
  Fedu: string;
  Mjob: string;
  Fjob: string;
  famrel: string;
  famsup: string;
  // Study Habits & Academics (8)
  studytime: string;
  failures: number;
  schoolsup: string;
  paid: string;
  higher: string;
  internet: string;
  nursery: string;
  absences: number;
  // Lifestyle & Wellbeing (7)
  traveltime: string;
  activities: string;
  freetime: string;
  goout: string;
  Dalc: string;
  Walc: string;
  health: string;
}

export const DEFAULT_STUDENT_FORM: StudentFormValues = {
  school: "GP",
  sex: "F",
  age: 17,
  address: "U",
  reason: "course",
  guardian: "mother",
  romantic: "no",
  famsize: "GT3",
  Pstatus: "T",
  Medu: "3",
  Fedu: "2",
  Mjob: "services",
  Fjob: "other",
  famrel: "4",
  famsup: "yes",
  studytime: "2",
  failures: 0,
  schoolsup: "no",
  paid: "no",
  higher: "yes",
  internet: "yes",
  nursery: "yes",
  absences: 4,
  traveltime: "1",
  activities: "yes",
  freetime: "3",
  goout: "3",
  Dalc: "1",
  Walc: "2",
  health: "4",
};

export const FORM_SECTIONS: {
  id: "personal" | "family" | "study" | "lifestyle";
  title: string;
  description: string;
}[] = [
  {
    id: "personal",
    title: "Personal Information",
    description: "Core demographic attributes and school enrollment context.",
  },
  {
    id: "family",
    title: "Family Background",
    description: "Household structure, parental education, and family support.",
  },
  {
    id: "study",
    title: "Study Habits & Academics",
    description: "Weekly study commitment, past academic history, and attendance.",
  },
  {
    id: "lifestyle",
    title: "Lifestyle & Wellbeing",
    description: "Commute time, extracurriculars, social habits, and health.",
  },
];

const YES_NO_OPTIONS: FieldOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const EDUCATION_LEVEL_OPTIONS: FieldOption[] = [
  { value: "0", label: "0 — None" },
  { value: "1", label: "1 — Primary (4th grade)" },
  { value: "2", label: "2 — 5th to 9th grade" },
  { value: "3", label: "3 — Secondary education" },
  { value: "4", label: "4 — Higher education" },
];

const JOB_OPTIONS: FieldOption[] = [
  { value: "teacher", label: "Teacher" },
  { value: "health", label: "Health care" },
  { value: "services", label: "Civil services / Admin" },
  { value: "at_home", label: "At home" },
  { value: "other", label: "Other" },
];

const SCALE_1_TO_5_OPTIONS: FieldOption[] = [
  { value: "1", label: "1 — Very low" },
  { value: "2", label: "2 — Low" },
  { value: "3", label: "3 — Moderate" },
  { value: "4", label: "4 — High" },
  { value: "5", label: "5 — Very high" },
];

export const STUDENT_FEATURE_FIELDS: StudentFeatureField[] = [
  // Personal Information
  {
    key: "school",
    label: "School",
    type: "select",
    section: "personal",
    helper: "Student's enrolled secondary school.",
    options: [
      { value: "GP", label: "GP — Gabriel Pereira" },
      { value: "MS", label: "MS — Mousinho da Silveira" },
    ],
  },
  {
    key: "sex",
    label: "Sex",
    type: "select",
    section: "personal",
    helper: "Student's gender recorded in dataset.",
    options: [
      { value: "F", label: "Female (F)" },
      { value: "M", label: "Male (M)" },
    ],
  },
  {
    key: "age",
    label: "Age",
    type: "number",
    section: "personal",
    helper: "Student age in years (15 to 22).",
    min: 15,
    max: 22,
    placeholder: "e.g. 17",
  },
  {
    key: "address",
    label: "Home Address Type",
    type: "select",
    section: "personal",
    helper: "Urban or rural residential area.",
    options: [
      { value: "U", label: "Urban (U)" },
      { value: "R", label: "Rural (R)" },
    ],
  },
  {
    key: "reason",
    label: "Reason for Choosing School",
    type: "select",
    section: "personal",
    helper: "Primary reason for selecting this school.",
    options: [
      { value: "course", label: "Course preference" },
      { value: "home", label: "Close to home" },
      { value: "reputation", label: "School reputation" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "guardian",
    label: "Primary Guardian",
    type: "select",
    section: "personal",
    helper: "Person primarily responsible for the student.",
    options: [
      { value: "mother", label: "Mother" },
      { value: "father", label: "Father" },
      { value: "other", label: "Other" },
    ],
  },
  {
    key: "romantic",
    label: "Romantic Relationship",
    type: "select",
    section: "personal",
    helper: "Whether the student is in a romantic relationship.",
    options: YES_NO_OPTIONS,
  },

  // Family Background
  {
    key: "famsize",
    label: "Family Size",
    type: "select",
    section: "family",
    helper: "Number of people in the household.",
    options: [
      { value: "GT3", label: "Greater than 3 (GT3)" },
      { value: "LE3", label: "3 or fewer (LE3)" },
    ],
  },
  {
    key: "Pstatus",
    label: "Parent Cohabitation Status",
    type: "select",
    section: "family",
    helper: "Whether parents live together or apart.",
    options: [
      { value: "T", label: "Living together (T)" },
      { value: "A", label: "Apart (A)" },
    ],
  },
  {
    key: "Medu",
    label: "Mother's Education",
    type: "select",
    section: "family",
    helper: "Highest education level completed by mother.",
    options: EDUCATION_LEVEL_OPTIONS,
  },
  {
    key: "Fedu",
    label: "Father's Education",
    type: "select",
    section: "family",
    helper: "Highest education level completed by father.",
    options: EDUCATION_LEVEL_OPTIONS,
  },
  {
    key: "Mjob",
    label: "Mother's Occupation",
    type: "select",
    section: "family",
    helper: "Mother's employment sector.",
    options: JOB_OPTIONS,
  },
  {
    key: "Fjob",
    label: "Father's Occupation",
    type: "select",
    section: "family",
    helper: "Father's employment sector.",
    options: JOB_OPTIONS,
  },
  {
    key: "famrel",
    label: "Family Relationship Quality",
    type: "select",
    section: "family",
    helper: "Quality of family relationships (1–5).",
    options: SCALE_1_TO_5_OPTIONS,
  },
  {
    key: "famsup",
    label: "Family Educational Support",
    type: "select",
    section: "family",
    helper: "Extra educational support provided by family.",
    options: YES_NO_OPTIONS,
  },

  // Study Habits & Academics
  {
    key: "studytime",
    label: "Weekly Study Time",
    type: "select",
    section: "study",
    helper: "Hours spent studying outside class per week.",
    options: [
      { value: "1", label: "1 — Less than 2 hours" },
      { value: "2", label: "2 — 2 to 5 hours" },
      { value: "3", label: "3 — 5 to 10 hours" },
      { value: "4", label: "4 — More than 10 hours" },
    ],
  },
  {
    key: "failures",
    label: "Past Class Failures",
    type: "number",
    section: "study",
    helper: "Number of past class failures (0 to 3).",
    min: 0,
    max: 3,
    placeholder: "0 – 3",
  },
  {
    key: "schoolsup",
    label: "School Educational Support",
    type: "select",
    section: "study",
    helper: "Extra academic support provided by the school.",
    options: YES_NO_OPTIONS,
  },
  {
    key: "paid",
    label: "Extra Paid Classes",
    type: "select",
    section: "study",
    helper: "Extra paid Mathematics tutoring classes.",
    options: YES_NO_OPTIONS,
  },
  {
    key: "higher",
    label: "Wants Higher Education",
    type: "select",
    section: "study",
    helper: "Whether the student plans to pursue higher education.",
    options: YES_NO_OPTIONS,
  },
  {
    key: "internet",
    label: "Home Internet Access",
    type: "select",
    section: "study",
    helper: "Availability of internet access at home.",
    options: YES_NO_OPTIONS,
  },
  {
    key: "nursery",
    label: "Attended Nursery School",
    type: "select",
    section: "study",
    helper: "Whether the student attended nursery school.",
    options: YES_NO_OPTIONS,
  },
  {
    key: "absences",
    label: "School Absences",
    type: "number",
    section: "study",
    helper: "Total number of school absences (0 to 75).",
    min: 0,
    max: 75,
    placeholder: "0 – 75",
  },

  // Lifestyle & Wellbeing
  {
    key: "traveltime",
    label: "Home-to-School Travel Time",
    type: "select",
    section: "lifestyle",
    helper: "One-way commute time to school.",
    options: [
      { value: "1", label: "1 — Less than 15 min" },
      { value: "2", label: "2 — 15 to 30 min" },
      { value: "3", label: "3 — 30 min to 1 hour" },
      { value: "4", label: "4 — More than 1 hour" },
    ],
  },
  {
    key: "activities",
    label: "Extra-curricular Activities",
    type: "select",
    section: "lifestyle",
    helper: "Participation in clubs, sports, or activities.",
    options: YES_NO_OPTIONS,
  },
  {
    key: "freetime",
    label: "Free Time After School",
    type: "select",
    section: "lifestyle",
    helper: "Amount of free time after school (1–5).",
    options: SCALE_1_TO_5_OPTIONS,
  },
  {
    key: "goout",
    label: "Going Out With Friends",
    type: "select",
    section: "lifestyle",
    helper: "Frequency of socializing with friends (1–5).",
    options: SCALE_1_TO_5_OPTIONS,
  },
  {
    key: "Dalc",
    label: "Workday Alcohol Consumption",
    type: "select",
    section: "lifestyle",
    helper: "Self-reported workday consumption (1–5).",
    options: SCALE_1_TO_5_OPTIONS,
  },
  {
    key: "Walc",
    label: "Weekend Alcohol Consumption",
    type: "select",
    section: "lifestyle",
    helper: "Self-reported weekend consumption (1–5).",
    options: SCALE_1_TO_5_OPTIONS,
  },
  {
    key: "health",
    label: "Current Health Status",
    type: "select",
    section: "lifestyle",
    helper: "Self-reported general health status (1–5).",
    options: SCALE_1_TO_5_OPTIONS,
  },
];
