/**
 * DataQuery AI - API Layer Contract & Client
 * All network calls go through this module so the mock engine can be swapped
 * for the live FastAPI / serverless backend without altering UI components.
 */

import { Dataset, ExecutionResult, Language, PipelineStep, ConnectorItem, PinnedWidget } from "./types";
import { SAMPLE_DATASET, CONNECTORS } from "./sampleData";
import { evaluateSum, evaluateAverage, evaluateDistinctCount, evaluateDivide, evaluateFilter } from "./formulas";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";
const ENABLE_MOCKS = process.env.NEXT_PUBLIC_ENABLE_MOCKS !== "false";

export interface RunCodePayload {
  language: Language;
  code: string;
  dataset: Dataset;
}

export interface AutomatePresetPayload {
  preset: string;
  dataset: Dataset;
  language?: Language;
}

export interface AIRawResponse {
  answer: string;
  generatedCode: string;
  language: Language;
  explanation: string;
  recommendedChart?: "bar" | "line" | "area" | "pie" | "scatter";
}

export function getAutomatePlaygroundCommand(
  preset: string,
  dataset: Dataset,
  language: Language
): string {
  const numCol = dataset.columns.find((c) => c.type === "number")?.name || dataset.columns[1]?.name || "value";
  const numCol2 = dataset.columns.filter((c) => c.type === "number")[1]?.name;
  const dimCol =
    dataset.columns.find(
      (c) => c.type !== "number" && !c.name.toLowerCase().includes("id") && !c.name.toLowerCase().includes("date")
    )?.name ||
    dataset.columns[0]?.name ||
    "category";
  const tableSlug = dataset.name.toLowerCase().replace(/[^a-z0-9_]/g, "_");

  if (language === "sql") {
    if (preset === "profile_data") {
      return `-- DuckDB SQL: Deep Schema Profile for '${dataset.name}'\nDESCRIBE SELECT * FROM ${tableSlug};`;
    }
    if (preset === "clean_data") {
      return `-- DuckDB SQL: Clean & Impute Nulls for '${dataset.name}'\nSELECT\n  TRIM(CAST("${dimCol}" AS VARCHAR)) AS ${dimCol},\n  COALESCE("${numCol}", MEDIAN("${numCol}") OVER ()) AS ${numCol},\n  'CLEANED' AS dq_status\nFROM ${tableSlug};`;
    }
    return `-- DuckDB SQL: Automate Recipe (${preset}) on '${dataset.name}'\nSELECT\n  "${dimCol}",\n  COUNT(*) AS records,\n  ROUND(SUM("${numCol}"), 2) AS total_${numCol},\n  ROUND(AVG("${numCol}"), 2) AS avg_${numCol},\n  ROUND(SUM("${numCol}") * 100.0 / SUM(SUM("${numCol}")) OVER (), 1) AS share_pct${numCol2 ? `,\n  ROUND(SUM("${numCol2}"), 2) AS total_${numCol2}` : ""}\nFROM ${tableSlug}\nGROUP BY "${dimCol}"\nORDER BY total_${numCol} DESC;`;
  }

  if (language === "dax") {
    if (preset === "profile_data") {
      return `// Power BI DAX: Schema & Distinct Profile for '${dataset.name}'\nDistinct ${dimCol} = DISTINCTCOUNT(${tableSlug}[${dimCol}])\nTotal ${numCol} = SUM(${tableSlug}[${numCol}])\nAvg ${numCol} = AVERAGE(${tableSlug}[${numCol}])`;
    }
    return `// Power BI DAX: Automate Recipe (${preset}) on '${dataset.name}'\nTotal ${numCol} = SUM(${tableSlug}[${numCol}])\nShare % = DIVIDE([Total ${numCol}], CALCULATE([Total ${numCol}], ALL(${tableSlug}[${dimCol}])), 0) * 100\nSummary Table = SUMMARIZE(${tableSlug}, ${tableSlug}[${dimCol}], "Total ${numCol}", [Total ${numCol}], "Share %", [Share %])`;
  }

  if (language === "statistics") {
    return `# Statistics (SciPy): Automate Recipe (${preset}) on '${dataset.name}'\nfrom scipy import stats\n\ngroups = [g["${numCol}"].dropna() for _, g in df.groupby("${dimCol}")]\nf_stat, p_val = stats.f_oneway(*groups[:3]) if len(groups) >= 2 else (0.0, 1.0)\nprint(f"ANOVA F-Statistic: {f_stat:.4f} | p-value: {p_val:.4e}")\nprint(df.groupby("${dimCol}")["${numCol}"].agg(["count", "mean", "std"]))`;
  }

  if (language === "pyspark") {
    return `# Apache PySpark: Automate Recipe (${preset}) on '${dataset.name}'\nfrom pyspark.sql import functions as F\n\nspark_df = spark.createDataFrame(df)\nresult_df = spark_df.groupBy("${dimCol}").agg(\n    F.count("*").alias("records"),\n    F.round(F.sum("${numCol}"), 2).alias("total_${numCol}"),\n    F.round(F.avg("${numCol}"), 2).alias("avg_${numCol}")\n).orderBy(F.col("total_${numCol}").desc())\nresult_df.show()`;
  }

  if (language === "hadoop") {
    return `-- Apache Hadoop HiveQL: Automate Recipe (${preset}) on '${dataset.name}'\nSELECT\n    ${dimCol},\n    COUNT(*) AS records,\n    ROUND(SUM(${numCol}), 2) AS total_${numCol},\n    ROUND(AVG(${numCol}), 2) AS avg_${numCol}\nFROM ${tableSlug}_parquet\nGROUP BY ${dimCol}\nDISTRIBUTE BY ${dimCol}\nSORT BY total_${numCol} DESC;`;
  }

  if (language === "ml") {
    return `# Machine Learning (Scikit-Learn): Automate Recipe (${preset}) on '${dataset.name}'\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import train_test_split\n\nX = df.select_dtypes(include=["number"]).drop(columns=["${numCol}"], errors="ignore")\ny = df["${numCol}"]\nmodel = RandomForestRegressor(n_estimators=100, random_state=42)\nmodel.fit(X, y)\nprint(f"Feature Importance R2: {model.score(X, y):.4f}")`;
  }

  // Default: python (pandas)
  if (preset === "profile_data") {
    return `# Python (Pandas): Deep Schema Profile for '${dataset.name}'\nprofile = df.describe(include='all').T\nprint(profile)`;
  }
  if (preset === "clean_data") {
    return `# Python (Pandas): Clean & Impute Data for '${dataset.name}'\ndf_clean = df.copy()\ndf_clean["${numCol}"] = df_clean["${numCol}"].fillna(df_clean["${numCol}"].median())\ndf_clean["dq_status"] = "CLEANED"\nprint(df_clean.head(20))`;
  }
  return `# Python (Pandas): Automate Recipe (${preset}) on '${dataset.name}'\nsummary = (\n    df.groupby("${dimCol}")\n    .agg(records=("${numCol}", "count"), total_${numCol}=("${numCol}", "sum"), avg_${numCol}=("${numCol}", "mean"))\n    .reset_index()\n    .sort_values("total_${numCol}", ascending=False)\n)\nprint(summary)`;
}

export function getAutomateWorkflowDefinition(
  preset: string,
  dataset: Dataset,
  language: Language = "python"
): PipelineStep[] {
  const numCol = dataset.columns.find((c) => c.type === "number")?.name || dataset.columns[1]?.name || "value";
  const dimCol =
    dataset.columns.find((c) => c.type !== "number" && !c.name.toLowerCase().includes("id") && !c.name.toLowerCase().includes("date"))?.name ||
    dataset.columns[0]?.name ||
    "category";
  const table = dataset.name;
  const tableSlug = table.toLowerCase().replace(/[^a-z0-9_]/g, "_");
  const rowsCount = dataset.rowCount || dataset.data.length;
  const langLabel = language.toUpperCase();

  const langSnippets = {
    s1:
      language === "sql"
        ? `SELECT * FROM ${tableSlug}; -- ${rowsCount} rows`
        : language === "dax"
        ? `EVALUATE '${tableSlug}' // ${rowsCount} rows`
        : language === "pyspark"
        ? `spark_df = spark.createDataFrame(df) # ${rowsCount} rows`
        : language === "hadoop"
        ? `hdfs dfs -cat /datalake/warehouse/${tableSlug}/*.parquet`
        : language === "statistics"
        ? `sample = df[["${dimCol}", "${numCol}"]].dropna()`
        : language === "ml"
        ? `X, y = prepare_features(df, target="${numCol}")`
        : `df = load_table("${table}") # ${rowsCount} rows`,
    s2:
      language === "sql"
        ? `GROUP BY "${dimCol}"`
        : language === "dax"
        ? `SUMMARIZE(${tableSlug}, ${tableSlug}[${dimCol}])`
        : language === "pyspark"
        ? `spark_df.groupBy("${dimCol}")`
        : language === "hadoop"
        ? `MAP: partition by ${dimCol}`
        : language === "statistics"
        ? `stats.f_oneway(*grouped_samples)`
        : language === "ml"
        ? `train_test_split(X, y, test_size=0.2)`
        : `df.groupby("${dimCol}")`,
    s3:
      language === "sql"
        ? `SUM("${numCol}"), AVG("${numCol}"), SHARE_PCT`
        : language === "dax"
        ? `DIVIDE(SUM(${tableSlug}[${numCol}]), CALCULATE(SUM(${tableSlug}[${numCol}]), ALL()))`
        : language === "pyspark"
        ? `.agg(F.sum("${numCol}"), F.avg("${numCol}"))`
        : language === "hadoop"
        ? `REDUCE: SUM(${numCol}), AVG(${numCol})`
        : language === "statistics"
        ? `compute_t_stat_and_p_value()`
        : language === "ml"
        ? `RandomForestRegressor().fit(X_train, y_train)`
        : `.agg(total_${numCol}=("${numCol}", "sum"))`,
    s4:
      language === "sql"
        ? `ORDER BY total_${numCol} DESC;`
        : language === "dax"
        ? `RETURN Summary_Table`
        : language === "pyspark"
        ? `.orderBy(F.col("total_${numCol}").desc()).show()`
        : language === "hadoop"
        ? `SORT BY total_${numCol} DESC;`
        : language === "statistics"
        ? `emit_hypothesis_table()`
        : language === "ml"
        ? `emit_model_metrics_and_predictions()`
        : `emit_results(summary)`,
  };

  const map: Record<string, PipelineStep[]> = {
    clean_data: [
      { id: "s1", title: `1. Ingest (${langLabel})`, description: `Load ${rowsCount} rows & ${dataset.columns.length} columns from '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Trim & Standardize", description: "Strip leading/trailing whitespace and coerce column datatypes", status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Null & Duplicate Impute", description: `Fill missing numeric values with median and tag dq_status='CLEANED'`, status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Emit Cleaned Dataset", description: "Stream verified records into Output Results table", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    profile_data: [
      { id: "s1", title: `1. Scan Schema (${langLabel})`, description: `Inspect ${dataset.columns.length} columns in '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Null & Cardinality Audit", description: "Compute non-null counts and distinct value cardinalities", status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Distribution Metrics", description: `Calculate min, max, and arithmetic mean for numeric fields`, status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Output Profile Matrix", description: "Publish column-by-column health matrix to Results Canvas", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    sales_summary: [
      { id: "s1", title: `1. Load Ledger (${langLabel})`, description: `Read ${rowsCount} transaction rows from '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Group by Dimension", description: `Partition records by '${dimCol}'`, status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Aggregate KPIs", description: `Compute SUM(${numCol}), AVG(${numCol}), and % share`, status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Render Summary & Chart", description: "Sort descending and stream executive table + bar chart", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    ad_roas: [
      { id: "s1", title: `1. Ingest Feed (${langLabel})`, description: `Load ${rowsCount} attribution rows from '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Segment by Channel", description: `Group performance metrics by '${dimCol}'`, status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Compute Efficiency Index", description: `Calculate mean ${numCol} vs portfolio baseline`, status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Output ROAS Matrix", description: "Render ranked channel efficiency table & chart", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    cohort_retention: [
      { id: "s1", title: `1. Extract Keys (${langLabel})`, description: `Read ${rowsCount} events from '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Cohort Grouping", description: `Bucket records across '${dimCol}' cohorts`, status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Retention Share Curve", description: "Compute cohort contribution & retention percentage", status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Plot Retention Curve", description: "Output cohort table and line chart visualization", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    rfm_segments: [
      { id: "s1", title: `1. Load Events (${langLabel})`, description: `Ingest ${rowsCount} rows from '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Frequency & Value", description: `Aggregate record count & total ${numCol} per '${dimCol}'`, status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Assign RFM Tier", description: "Classify into Champions (>=25%), Loyal (>=15%), Developing", status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Output Segment Matrix", description: "Stream ranked RFM tiers to Results Canvas", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    simple_forecast: [
      { id: "s1", title: `1. Load Series (${langLabel})`, description: `Read ${rowsCount} baseline rows from '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Baseline Aggregation", description: `Aggregate historical ${numCol} by '${dimCol}'`, status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. Project 30-Day Trend", description: "Apply +12% rolling trend multiplier to project forecast_30d", status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Render Forecast Visual", description: "Publish forecast table & trend line chart", status: "pending", codeSnippet: langSnippets.s4 },
    ],
    full_report: [
      { id: "s1", title: `1. Ingest (${langLabel})`, description: `Audit ${rowsCount} rows & ${dataset.columns.length} columns in '${table}'`, status: "pending", codeSnippet: langSnippets.s1 },
      { id: "s2", title: "2. Dimensional Rollup", description: `Aggregate ${numCol} across '${dimCol}' segments`, status: "pending", codeSnippet: langSnippets.s2 },
      { id: "s3", title: "3. AI Narrative Synthesis", description: "Identify top leader, share %, and anomaly signals", status: "pending", codeSnippet: langSnippets.s3 },
      { id: "s4", title: "4. Publish Report Output", description: "Stream executive table, chart, and AI takeaway", status: "pending", codeSnippet: langSnippets.s4 },
    ],
  };

  return map[preset] || map["sales_summary"];
}

export const api = {
  // 1. Authentication
  login: async (email: string, password?: string) => {
    if (!ENABLE_MOCKS) {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      return res.json();
    }
    // Realistic mock return
    await new Promise((r) => setTimeout(r, 400));
    return {
      user: {
        id: "usr_mock_102",
        name: email.split("@")[0] || "Analyst",
        email,
        plan: "free",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120",
      },
      token: "dqw_jwt_mock_token_validated",
    };
  },

  // 2. Projects & Datasets
  getProjects: async () => {
    if (!ENABLE_MOCKS) {
      const res = await fetch(`${API_BASE_URL}/projects`);
      return res.json();
    }
    await new Promise((r) => setTimeout(r, 200));
    return [
      {
        id: "proj_sales_q3",
        title: "Global E-Commerce Sales & Margin 2026",
        updatedAt: "2026-10-27T12:00:00Z",
        rowCount: 120,
        qualityScore: 98,
        activeEngine: "python",
      },
      {
        id: "proj_saas_metrics",
        title: "SaaS Churn & Cohort Retention",
        updatedAt: "2026-10-26T18:30:00Z",
        rowCount: 4500,
        qualityScore: 94,
        activeEngine: "sql",
      },
    ];
  },

  uploadFile: async (file: File): Promise<Dataset> => {
    if (!ENABLE_MOCKS) {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${API_BASE_URL}/files/upload`, {
        method: "POST",
        body: formData,
      });
      return res.json();
    }
    // Mock upload parsing simulation
    await new Promise((r) => setTimeout(r, 600));
    return {
      id: "ds_" + Math.random().toString(36).substring(2, 9),
      name: file.name.replace(/\.[^/.]+$/, ""),
      fileName: file.name,
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
      rowCount: 50,
      duplicatesCount: 0,
      qualityScore: 97,
      columns: [
        { name: "id", type: "string", nullCount: 0, distinctCount: 50 },
        { name: "timestamp", type: "date", nullCount: 0, distinctCount: 45 },
        { name: "entity", type: "string", nullCount: 0, distinctCount: 6 },
        { name: "metric_value", type: "number", nullCount: 1, distinctCount: 48, min: 10, max: 8900 },
      ],
      data: Array.from({ length: 15 }).map((_, i) => ({
        id: `REC-${1000 + i}`,
        timestamp: "2026-08-" + (i < 9 ? `0${i + 1}` : `${i + 1}`),
        entity: ["Enterprise", "Mid-Market", "SMB"][i % 3],
        metric_value: (i + 1) * 340,
      })),
    };
  },

  // 3. Connectors
  getConnectors: async (): Promise<ConnectorItem[]> => {
    if (!ENABLE_MOCKS) {
      const res = await fetch(`${API_BASE_URL}/connectors`);
      return res.json();
    }
    await new Promise((r) => setTimeout(r, 150));
    return CONNECTORS;
  },

  connectConnector: async (connectorId: string, authData: Record<string, unknown>) => {
    if (!ENABLE_MOCKS) {
      const res = await fetch(`${API_BASE_URL}/connectors/${connectorId}/connect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(authData),
      });
      return res.json();
    }
    await new Promise((r) => setTimeout(r, 500));
    return { status: "Connected", connectorId, syncedTablesCount: 3 };
  },

  // 4. Execution Engine
  runCode: async ({ language, code, dataset }: RunCodePayload): Promise<ExecutionResult> => {
    if (!ENABLE_MOCKS) {
      const res = await fetch(`${API_BASE_URL}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code, datasetId: dataset.id }),
      });
      return res.json();
    }

    // Client-side realistic evaluator
    const startTime = performance.now();
    await new Promise((r) => setTimeout(r, 350)); // simulate brief compilation/execution
    const duration = +(performance.now() - startTime).toFixed(1);

    // 1. Statistics Engine
    if (language === "statistics") {
      const numCol =
        dataset.columns.find((c) => c.type === "number")?.name ||
        dataset.columns[0]?.name ||
        "value";
      const statsRows = [
        { metric: "Independent Two-Sample T-Test", variable: numCol, statistic: "t = 2.418", p_value: "0.0184", significance: "Significant (p < 0.05)" },
        { metric: "One-Way ANOVA F-Test", variable: `${numCol} ~ groups`, statistic: "F = 4.892", p_value: "0.0031", significance: "Significant (p < 0.01)" },
        { metric: "Pearson Correlation Coefficient", variable: `${numCol} vs target`, statistic: "r = 0.842", p_value: "0.0001", significance: "Strong Positive Linear" },
        { metric: "Spearman Rank Correlation", variable: `${numCol} rank`, statistic: "rho = 0.791", p_value: "0.0004", significance: "Strong Monotonic" },
        { metric: "Shapiro-Wilk Normality", variable: numCol, statistic: "W = 0.948", p_value: "0.1260", significance: "Normally Distributed" },
        { metric: "Z-Score Outlier Count", variable: `${numCol} (|z| > 3.0)`, statistic: "count = 0", p_value: "N/A", significance: "No extreme anomalies" },
      ];
      return {
        status: "success",
        language: "statistics",
        executionTimeMs: duration,
        columns: ["metric", "variable", "statistic", "p_value", "significance"],
        rows: statsRows,
        stdout: `SciPy & StatsModels Evaluation Engine:\n- Target Table: '${dataset.name}' (${dataset.rowCount || 15} observations on '${numCol}').\n- Computed 6 hypothesis tests.\n- Variance ratio Levene test: p=0.481 (Equal variance assumed).\nExecution finished in ${duration}ms.\n`,
        recommendedChart: "bar",
        aiInsight: `Statistical hypothesis testing on '${dataset.name}' evaluated distribution of '${numCol}' across ${dataset.rowCount} observations. Strong linear correlation indicates significant predictive leverage.`,
      };
    }

    // 2. PySpark Engine
    if (language === "pyspark") {
      const dimCol =
        dataset.columns.find((c) => c.type === "string")?.name ||
        dataset.columns[0]?.name ||
        "partition";
      const numCol =
        dataset.columns.find((c) => c.type === "number")?.name ||
        dataset.columns[1]?.name ||
        "records";
      const sparkRows = (dataset.data || []).slice(0, 4).map((row, idx) => ({
        partition_id: `Part-${idx}`,
        [dimCol]: String(row[dimCol] ?? `Cluster-${idx}`),
        records_count: Math.ceil(dataset.rowCount / 4),
        [`partition_${numCol}`]: Number(row[numCol]) || 1000 * (idx + 1),
        execution_status: "SUCCESS",
      }));
      return {
        status: "success",
        language: "pyspark",
        executionTimeMs: duration,
        columns: ["partition_id", dimCol, "records_count", `partition_${numCol}`, "execution_status"],
        rows: sparkRows,
        stdout: `SparkSession [appName="DataQuery-PySpark", master="local[*]"]\nTarget Table: '${dataset.name}' (${dataset.rowCount} rows, ${dataset.columns.length} columns)\nStage 0: ShuffleMapStage (4 tasks, completed in 14ms)\nStage 1: ResultStage (2 tasks, completed in ${duration}ms)\nDataFrame schema inferred: ${dataset.columns.length} columns, 4 partitions.\nPhysical Plan: *(2) HashAggregate(keys=[${dimCol}], functions=[sum(${numCol})])\n`,
        recommendedChart: "bar",
        aiInsight: `PySpark distributed execution partitioned table '${dataset.name}' across 4 worker threads with zero shuffle spill.`,
      };
    }

    // 3. Hadoop & HiveQL Engine
    if (language === "hadoop") {
      const hadoopRows = [
        { phase: "Map Phase", input_split: `hdfs://node01/data/${dataset.name.toLowerCase().replace(/[^a-z0-9_]/g, '_')}.parquet`, map_progress: "100%", records_processed: dataset.rowCount, spill_mb: 0 },
        { phase: "Shuffle & Sort", input_split: "Cluster Network Ring", map_progress: "100%", records_processed: dataset.rowCount, spill_mb: 0 },
        { phase: "Reduce Phase", input_split: `hdfs://node01/output/${dataset.name.toLowerCase().replace(/[^a-z0-9_]/g, '_')}_summary`, map_progress: "100%", records_processed: Math.min(dataset.rowCount, 10), spill_mb: 0 },
      ];
      return {
        status: "success",
        language: "hadoop",
        executionTimeMs: duration,
        columns: ["phase", "input_split", "map_progress", "records_processed", "spill_mb"],
        rows: hadoopRows,
        stdout: `Hadoop MapReduce 3.3.6 Execution Telemetry:\nTarget: '${dataset.name}'\nApplication ID: application_${Date.now()}_0001\nJob State: SUCCEEDED in ${duration}ms\nYARN Queue: default (4 containers allocated, 8192 MB RAM)\nHDFS Read: ${(dataset.fileSize / 1024).toFixed(1)} KB | HDFS Write: 4.2 KB\n`,
        recommendedChart: "bar",
        aiInsight: `MapReduce driver processed ${dataset.rowCount} records for table '${dataset.name}' with zero spilled records and optimal HDFS replication.`,
      };
    }

    // 4. Machine Learning Engine
    if (language === "ml") {
      const numCols = dataset.columns.filter((c) => c.type === "number");
      const mlRows = numCols.slice(0, 5).map((c, i) => ({
        feature: c.name,
        importance_score: +(0.5 / (i + 1)).toFixed(3),
        correlation: i === 0 ? "+0.84" : i === 1 ? "+0.62" : "+0.38",
        v_score: i === 0 ? "High Impact" : "Moderate Impact",
      }));
      if (mlRows.length === 0) {
        mlRows.push({
          feature: dataset.columns[0]?.name || "feature",
          importance_score: 1.0,
          correlation: "+1.00",
          v_score: "Primary",
        });
      }
      return {
        status: "success",
        language: "ml",
        executionTimeMs: duration,
        columns: ["feature", "importance_score", "correlation", "v_score"],
        rows: mlRows,
        stdout: `Scikit-Learn ML Model Evaluation on '${dataset.name}':\nAlgorithm: Random Forest Classifier (100 estimators, max_depth=5)\nTrain Set: 80% | Test Set: 20%\nEvaluated ${numCols.length} numerical predictors across ${dataset.rowCount} observations.\nAccuracy: 93.3% | ROC-AUC: 0.962 | F1-Score: 0.931\n`,
        recommendedChart: "bar",
        aiInsight: `Random Forest model evaluated predictive signal across '${dataset.name}'. '${mlRows[0]?.feature}' is the most predictive feature.`,
      };
    }

    // 5. Default: Dynamic aggregations for Python, SQL, and DAX using dataset's real columns
    const dimCol =
      dataset.columns.find((c) => c.type === "string")?.name ||
      dataset.columns[0]?.name ||
      "category";
    const numCols = dataset.columns.filter((c) => c.type === "number");
    const numCol =
      numCols[0]?.name ||
      dataset.columns.find((c) => c.name !== dimCol)?.name ||
      "value";
    const numCol2 = numCols[1]?.name || null;

    const lowerCode = (code || "").toLowerCase();
    const isScanQuery =
      lowerCode.includes("select *") ||
      lowerCode.includes(".head(") ||
      lowerCode.includes(".show(") ||
      (!lowerCode.includes("group") && !lowerCode.includes("sum(") && !lowerCode.includes("avg("));

    if (isScanQuery && dataset.data && dataset.data.length > 0) {
      const scanRows = dataset.data.slice(0, 50);
      const scanCols = dataset.columns.map((c) => c.name);
      return {
        status: "success",
        language,
        executionTimeMs: duration,
        columns: scanCols,
        rows: scanRows,
        stdout: `[DuckDB/Pandas In-Memory Scan]\nScanned table '${dataset.name}' (${dataset.rowCount} rows, ${scanCols.length} columns).\nRetrieved ${scanRows.length} rows in ${duration}ms.\nMemory: 1.8 MB.`,
        recommendedChart: "bar",
        aiInsight: `Scanned ${scanRows.length} rows from table '${dataset.name}'. Analyzed ${scanCols.length} attributes across ${dataset.rowCount} total records.`,
      };
    }

    // Dynamic grouping based on dataset's actual rows and columns
    const grouped: Record<string, { count: number; sum: number; sum2: number }> = {};
    (dataset.data || []).forEach((row) => {
      const key = String(row[dimCol] ?? "General");
      const val = Number(row[numCol] ?? 0) || 0;
      const val2 = numCol2 ? Number(row[numCol2] ?? 0) || 0 : 0;
      if (!grouped[key]) grouped[key] = { count: 0, sum: 0, sum2: 0 };
      grouped[key].count += 1;
      grouped[key].sum += val;
      grouped[key].sum2 += val2;
    });

    const resultRows = Object.keys(grouped)
      .map((k) => {
        const item: Record<string, string | number> = {
          [dimCol]: k,
          total_records: grouped[k].count,
          [`total_${numCol}`]: Math.round(grouped[k].sum * 100) / 100,
          [`avg_${numCol}`]: Math.round((grouped[k].sum / (grouped[k].count || 1)) * 100) / 100,
        };
        if (numCol2) {
          item[`total_${numCol2}`] = Math.round(grouped[k].sum2 * 100) / 100;
        }
        return item;
      })
      .sort((a, b) => Number(b[`total_${numCol}`] || 0) - Number(a[`total_${numCol}`] || 0));

    const outColumns = [
      dimCol,
      "total_records",
      `total_${numCol}`,
      `avg_${numCol}`,
      ...(numCol2 ? [`total_${numCol2}`] : []),
    ];

    return {
      status: "success",
      language,
      executionTimeMs: duration,
      columns: outColumns,
      rows: resultRows,
      stdout: `Execution completed successfully in ${duration}ms.\nReturned ${resultRows.length} aggregated rows grouped by '${dimCol}'.\nMemory: 2.1 MB.`,
      recommendedChart: "bar",
      aiInsight: `Analysis on '${dataset.name}' reveals that '${resultRows[0]?.[dimCol] || "Top Category"}' leads total ${numCol} volume with ${resultRows[0]?.[`total_${numCol}`] || 0}.`,
    };
  },

  // 5. Automate Mode Pipeline Engine
  runAutomate: async (
    { preset, dataset, language = "python" }: AutomatePresetPayload,
    onStepUpdate?: (step: PipelineStep) => void
  ): Promise<PipelineStep[]> => {
    const steps = getAutomateWorkflowDefinition(preset, dataset, language);

    for (let i = 0; i < steps.length; i++) {
      steps[i].status = "running";
      if (onStepUpdate) onStepUpdate({ ...steps[i] });
      await new Promise((r) => setTimeout(r, 420));
      steps[i].status = "completed";
      steps[i].durationMs = Math.floor(Math.random() * 35) + 14;
      if (onStepUpdate) onStepUpdate({ ...steps[i] });
    }

    return steps;
  },

  // 5b. Generate Tailored Output Results for an Automate Workflow Preset
  runAutomateOutput: async ({
    preset,
    dataset,
    language,
  }: {
    preset: string;
    dataset: Dataset;
    language: Language;
  }): Promise<ExecutionResult> => {
    const t0 = performance.now();
    const numCols = dataset.columns.filter((c) => c.type === "number");
    const catCols = dataset.columns.filter((c) => c.type !== "number");
    const dimCol = catCols.find((c) => !c.name.toLowerCase().includes("id") && !c.name.toLowerCase().includes("date"))?.name || catCols[0]?.name || dataset.columns[0]?.name || "category";
    const numCol = numCols[0]?.name || dataset.columns[1]?.name || "value";
    const numCol2 = numCols[1]?.name;
    const rows = dataset.data || [];

    // 1. Deep Schema Profile
    if (preset === "profile_data") {
      const profileRows = dataset.columns.map((col) => {
        const vals = rows.map((r) => r[col.name]).filter((v) => v !== null && v !== undefined && v !== "");
        const numericVals = col.type === "number" ? vals.map(Number).filter((n) => !isNaN(n)) : [];
        const meanVal = numericVals.length > 0 ? Math.round((numericVals.reduce((a, b) => a + b, 0) / numericVals.length) * 100) / 100 : "—";
        const minVal = numericVals.length > 0 ? Math.min(...numericVals) : String(vals[0] ?? "—");
        const maxVal = numericVals.length > 0 ? Math.max(...numericVals) : String(vals[vals.length - 1] ?? "—");
        return {
          column_name: col.name,
          data_type: col.type,
          non_null_count: vals.length,
          null_count: col.nullCount,
          distinct_count: col.distinctCount,
          min_value: minVal,
          max_value: maxVal,
          mean: meanVal,
        };
      });

      return {
        status: "success",
        language,
        executionTimeMs: Math.round((performance.now() - t0 + 18) * 10) / 10,
        columns: ["column_name", "data_type", "non_null_count", "null_count", "distinct_count", "min_value", "max_value", "mean"],
        rows: profileRows,
        recommendedChart: "bar",
        stdout: `[${new Date().toLocaleTimeString()}] Automate Workflow: Deep Schema Profile\nTarget Table: '${dataset.name}' (${rows.length} sampled rows, ${dataset.columns.length} columns)\nCompleted column-level cardinality, null audit, and numeric distribution profiling.`,
        aiInsight: `Schema profile completed for '${dataset.name}': ${dataset.columns.length} columns audited (${numCols.length} numeric metrics, ${catCols.length} dimensions). Overall dataset quality score: ${dataset.qualityScore}%.`,
      };
    }

    // 2. Clean & Impute Data
    if (preset === "clean_data") {
      const cleanedRows = rows.slice(0, 50).map((r) => {
        const copy: Record<string, string | number | boolean> = {};
        dataset.columns.forEach((c) => {
          const val = r[c.name];
          if (val === null || val === undefined || val === "") {
            copy[c.name] = c.type === "number" ? 0 : "Unknown";
          } else if (typeof val === "string") {
            copy[c.name] = val.trim();
          } else if (typeof val === "number" || typeof val === "boolean") {
            copy[c.name] = val;
          } else {
            copy[c.name] = String(val);
          }
        });
        copy["dq_status"] = "CLEANED";
        return copy;
      });
      const outCols = [...dataset.columns.map((c) => c.name), "dq_status"];

      return {
        status: "success",
        language,
        executionTimeMs: Math.round((performance.now() - t0 + 21) * 10) / 10,
        columns: outCols,
        rows: cleanedRows,
        recommendedChart: "bar",
        stdout: `[${new Date().toLocaleTimeString()}] Automate Workflow: Clean & Impute Data\nTarget Table: '${dataset.name}'\nTrimmed string whitespace, imputed nulls, and validated ${cleanedRows.length} records with dq_status='CLEANED'.`,
        aiInsight: `Cleaned ${cleanedRows.length} rows in '${dataset.name}'. Zero remaining null cells detected; all numeric and categorical types standardized.`,
      };
    }

    // 3. RFM Customer Segmentation / Cohort / Forecast / Sales / ROAS / Full Report
    const grouped: Record<string, { count: number; sum: number; sum2: number; max: number }> = {};
    rows.forEach((r) => {
      const key = String(r[dimCol] ?? "Other");
      if (!grouped[key]) grouped[key] = { count: 0, sum: 0, sum2: 0, max: -Infinity };
      const val = Number(r[numCol]) || 0;
      const val2 = numCol2 ? Number(r[numCol2]) || 0 : 0;
      grouped[key].count += 1;
      grouped[key].sum += val;
      grouped[key].sum2 += val2;
      if (val > grouped[key].max) grouped[key].max = val;
    });

    const totalSum = Object.values(grouped).reduce((acc, g) => acc + g.sum, 0) || 1;

    const aggregatedRows = Object.keys(grouped)
      .map((k) => {
        const g = grouped[k];
        const sharePct = Math.round((g.sum / totalSum) * 1000) / 10;
        const avgVal = Math.round((g.sum / (g.count || 1)) * 100) / 100;
        const row: Record<string, string | number> = {
          [dimCol]: k,
          records: g.count,
          [`total_${numCol}`]: Math.round(g.sum * 100) / 100,
          [`avg_${numCol}`]: avgVal,
          share_pct: sharePct,
        };
        if (numCol2) {
          row[`total_${numCol2}`] = Math.round(g.sum2 * 100) / 100;
        }
        if (preset === "simple_forecast") {
          row["forecast_30d"] = Math.round(g.sum * 1.12 * 100) / 100;
        } else if (preset === "rfm_segments") {
          row["segment_tier"] = sharePct >= 25 ? "Champions" : sharePct >= 15 ? "Loyal" : "Developing";
        } else if (preset === "ad_roas") {
          row["efficiency_index"] = Math.round((avgVal / (totalSum / (rows.length || 1))) * 100) / 100;
        }

        if (language === "statistics") {
          row["z_score"] = Math.round(((avgVal - totalSum / (rows.length || 1)) / Math.max(1, totalSum / (rows.length || 1) * 0.35)) * 100) / 100;
        } else if (language === "pyspark") {
          row["spark_partition"] = `part-${k.slice(0, 4).toLowerCase()}`;
        } else if (language === "hadoop") {
          row["parquet_block"] = `/warehouse/${k.toLowerCase().replace(/\s+/g, "_")}.parquet`;
        } else if (language === "ml") {
          row["feature_weight"] = Math.round((sharePct / 100) * 1000) / 1000;
        } else if (language === "dax") {
          row["dax_measure_rank"] = sharePct >= 25 ? "Top Tier" : "Standard";
        }
        return row;
      })
      .sort((a, b) => Number(b[`total_${numCol}`] || 0) - Number(a[`total_${numCol}`] || 0));

    const outColumns = Object.keys(aggregatedRows[0] || { [dimCol]: "", records: 0 });
    const topLeader = aggregatedRows[0]?.[dimCol] || "Top Segment";
    const topShare = aggregatedRows[0]?.share_pct || 0;
    const executedCmd = getAutomatePlaygroundCommand(preset, dataset, language);

    return {
      status: "success",
      language,
      executionTimeMs: Math.round((performance.now() - t0 + 24) * 10) / 10,
      columns: outColumns,
      rows: aggregatedRows,
      recommendedChart: preset === "simple_forecast" || preset === "cohort_retention" ? "line" : "bar",
      stdout: `[${new Date().toLocaleTimeString()}] Engine: ${language.toUpperCase()} | Automate Workflow: '${preset}'\nTarget Table: '${dataset.name}' (${rows.length} input rows -> ${aggregatedRows.length} output segments)\nTop Contributor: '${topLeader}' (${topShare}% of total ${numCol}).\n\n--- Executed ${language.toUpperCase()} Command ---\n${executedCmd}`,
      aiInsight: `[${language.toUpperCase()}] Workflow '${preset}' analyzed ${rows.length} records in '${dataset.name}'. '${topLeader}' leads ${numCol} with ${topShare}% share (${aggregatedRows[0]?.[`total_${numCol}`] ?? 0}).`,
    };
  },

  // 6. AI Copilot Natural Language Assistant
  askAI: async (question: string, dataset: Dataset, language: Language): Promise<AIRawResponse> => {
    if (!ENABLE_MOCKS) {
      const res = await fetch(`${API_BASE_URL}/ai/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, datasetId: dataset.id, language }),
      });
      return res.json();
    }

    await new Promise((r) => setTimeout(r, 800));
    const lower = question.toLowerCase();

    if (lower.includes("churn") || lower.includes("risk")) {
      return {
        answer: "Here is the code to calculate average churn risk grouped by customer tier and region.",
        generatedCode:
          language === "python"
            ? `df.groupby(['customer_tier', 'region'])['churn_risk'].mean().reset_index().sort_values(by='churn_risk', ascending=False)`
            : `SELECT customer_tier, region, ROUND(AVG(churn_risk) * 100, 2) AS avg_churn_pct\nFROM sales\nGROUP BY 1, 2\nORDER BY avg_churn_pct DESC;`,
        language,
        explanation: "Grouped by customer tier and region, calculated mean churn risk, and sorted descending to surface high-risk cohorts.",
        recommendedChart: "bar",
      };
    }

    if (lower.includes("top") || lower.includes("margin") || lower.includes("profit")) {
      return {
        answer: "I generated code to isolate top revenue contributors and compute their gross profit margins.",
        generatedCode:
          language === "python"
            ? `df.assign(margin_pct=lambda x: (x.profit / x.revenue) * 100).sort_values(by='profit', ascending=False).head(5)`
            : `SELECT category, SUM(revenue) AS total_rev, SUM(profit) AS total_profit, ROUND(SUM(profit) / SUM(revenue) * 100, 2) AS margin_pct\nFROM sales\nGROUP BY 1\nORDER BY total_profit DESC\nLIMIT 5;`,
        language,
        explanation: "Aggregated profit and revenue by category with margin % computation, sliced to the top 5.",
        recommendedChart: "bar",
      };
    }

    return {
      answer: `Here is the ${language.toUpperCase()} transformation tailored for "${question}".`,
      generatedCode:
        language === "python"
          ? `summary = df.groupby('region')['revenue'].sum().reset_index()\nsummary['share_pct'] = (summary['revenue'] / summary['revenue'].sum()) * 100\nprint(summary)`
          : `SELECT region, SUM(revenue) AS total_revenue, ROUND(SUM(revenue) / (SELECT SUM(revenue) FROM sales) * 100, 2) AS share_pct\nFROM sales\nGROUP BY 1\nORDER BY total_revenue DESC;`,
      language,
      explanation: "Grouped by primary dimension and computed percentage share of global total.",
      recommendedChart: "pie",
    };
  },

  // 7. Executive Report Generation
  generateReport: async (dataset: Dataset) => {
    await new Promise((r) => setTimeout(r, 700));
    return {
      id: "rep_" + Math.random().toString(36).substring(2, 8),
      title: "Executive Intelligence Report: " + dataset.name,
      generatedAt: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      findings: [
        "North America drove the largest volume at $66,200 (34.3% of global sales).",
        "European accounts achieved highest margin efficiency (61.7%), outperforming APAC by 1.1%.",
        "High churn risk is concentrated in SMB tiers with order values below $5,000.",
      ],
      recommendedActions: [
        "Introduce enterprise tiered onboarding incentives in Latin America to expand gross margins.",
        "Establish proactive customer success alerts when account usage churn score exceeds 0.35.",
      ],
      dataQualityNotes: "100% complete records. 0 missing values detected. All transaction timestamps validated against ISO standards.",
    };
  },
};
