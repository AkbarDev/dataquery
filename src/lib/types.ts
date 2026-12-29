export type Language =
  | "python"
  | "sql"
  | "dax"
  | "statistics"
  | "pyspark"
  | "hadoop"
  | "ml";

export type FunctionLevel = "basic" | "intermediate" | "advanced";

export type MLTask =
  | "classification"
  | "regression"
  | "clustering"
  | "dimensionality_reduction"
  | "deep_learning"
  | "time_series"
  | "association_rules";

export type MLAlgorithmId =
  | "logistic_regression"
  | "linear_regression"
  | "gradient_boosting"
  | "pca"
  | "decision_tree"
  | "neural_networks"
  | "random_forest"
  | "dbscan"
  | "svm"
  | "hierarchical_clustering"
  | "naive_bayes"
  | "arima"
  | "knn"
  | "kmeans"
  | "apriori"
  | "xgboost";

export interface MLAlgorithmInfo {
  id: MLAlgorithmId;
  name: string;
  simpleExplanation: string; // The exact text from the infographic
  learningType?: "Supervised Learning" | "Unsupervised Learning" | "Semi-supervised Learning" | "Reinforcement Learning";
  detailedMeaning?: string;
  useCases?: string[];
  pros?: string[];
  cons?: string[];
  task: MLTask;
  categoryLabel: string;
  badgeVariant: "python" | "sql" | "dax" | "statistics" | "pyspark" | "hadoop" | "ml" | "pro" | "info" | "warning" | "success" | "danger";
  checkSuitability: (dataset: Dataset, targetCol: string, selectedFeatures: string[]) => {
    isSuitable: boolean;
    reason: string;
  };
  sampleSnippet: string;
}

export interface MLModelEvaluation {
  modelName: string;
  task: MLTask;
  targetColumn: string;
  featureColumns: string[];
  metricPrimary: { name: string; value: number };
  precision?: number;
  recall?: number;
  f1Score?: number;
  confusionMatrix?: { tp: number; fp: number; fn: number; tn: number };
  featureImportance: { feature: string; importance: number }[];
  trainTestSplit: number;
}

export interface StatTestResult {
  testName: string;
  statistic: number;
  pValue: number;
  significant: boolean;
  alpha: number;
  conclusion: string;
}

export interface ColumnProfile {
  name: string;
  type: "string" | "number" | "date" | "boolean";
  nullCount: number;
  distinctCount: number;
  min?: number | string;
  max?: number | string;
}

export interface Dataset {
  id: string;
  name: string;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  rowCount: number;
  columns: ColumnProfile[];
  data: Record<string, unknown>[];
  qualityScore: number; // 0 - 100
  duplicatesCount: number;
}

export interface PipelineStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "running" | "completed" | "error";
  durationMs?: number;
  codeSnippet?: string;
}

export interface ExecutionResult {
  status: "idle" | "running" | "success" | "error";
  language: Language;
  executionTimeMs?: number;
  columns: string[];
  rows: Record<string, unknown>[];
  stdout?: string;
  errorMessage?: string;
  recommendedChart?: "bar" | "line" | "area" | "pie" | "scatter";
  aiInsight?: string;
}

export interface FunctionItem {
  id: string;
  name: string;
  language: Language;
  level: FunctionLevel;
  library?: string;
  description: string;
  example: string;
  snippet: string;
}

export interface PinnedWidget {
  id: string;
  title: string;
  type: "kpi" | "chart";
  chartType?: "bar" | "line" | "area" | "pie" | "scatter";
  value?: string | number;
  change?: number;
  data: Record<string, unknown>[];
  xKey?: string;
  yKey?: string;
  pinnedAt: string;
}

export interface ConnectorItem {
  id: string;
  name: string;
  category: "Files & Storage" | "Databases" | "Apps & Marketing" | "Custom";
  icon: string;
  status: "Connected" | "Needs auth" | "Error" | "Coming soon";
  description: string;
}

export type ToolDomain =
  | "data_scientist"
  | "data_analyst"
  | "data_engineer"
  | "all_three"
  | "ds_da"
  | "ds_de"
  | "da_de";

export interface ToolCommand {
  name: string;
  syntax: string;
  description: string;
  codeSnippet: string;
  outputPreview?: string;
}

export interface EssentialTool {
  id: string;
  name: string;
  category: "Data Scientist" | "Data Analyst" | "Data Engineer" | "All Disciplines" | "DS & DA" | "DS & DE" | "DA & DE";
  domain: ToolDomain;
  description: string;
  iconName: string;
  playgroundTab: Language;
  primaryTags: string[];
  functions: ToolCommand[];
}

