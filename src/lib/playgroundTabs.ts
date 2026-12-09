import { Language } from "@/lib/types";

export interface PlaygroundTabConfig {
  id: Language;
  label: string;
  shortLabel: string;
  dotColor: string;
  href: string;
  stageRole: string;
  nextStage?: Language;
}

export const PLAYGROUND_TABS: PlaygroundTabConfig[] = [
  {
    id: "python",
    label: "Python (Pandas)",
    shortLabel: "Python",
    dotColor: "bg-blue-500",
    href: "/app/playground?tab=python",
    stageRole: "Ingest & Clean",
    nextStage: "sql",
  },
  {
    id: "sql",
    label: "DuckDB SQL",
    shortLabel: "DuckDB SQL",
    dotColor: "bg-[#0284C7]",
    href: "/app/playground?tab=sql",
    stageRole: "Query & Join",
    nextStage: "statistics",
  },
  {
    id: "statistics",
    label: "Statistics",
    shortLabel: "Statistics",
    dotColor: "bg-emerald-500",
    href: "/app/playground?tab=statistics",
    stageRole: "Hypothesis Tests",
    nextStage: "pyspark",
  },
  {
    id: "pyspark",
    label: "PySpark",
    shortLabel: "PySpark",
    dotColor: "bg-amber-500",
    href: "/app/playground?tab=pyspark",
    stageRole: "Distributed ETL",
    nextStage: "hadoop",
  },
  {
    id: "hadoop",
    label: "Hadoop",
    shortLabel: "Hadoop",
    dotColor: "bg-cyan-500",
    href: "/app/playground?tab=hadoop",
    stageRole: "Batch & HDFS",
    nextStage: "ml",
  },
  {
    id: "ml",
    label: "Machine Learning",
    shortLabel: "ML Models",
    dotColor: "bg-fuchsia-500",
    href: "/app/playground?tab=ml",
    stageRole: "Predict & Score",
    nextStage: "dax",
  },
  {
    id: "dax",
    label: "Power BI (DAX)",
    shortLabel: "Power BI",
    dotColor: "bg-purple-500",
    href: "/app/playground?tab=dax",
    stageRole: "BI Measures",
    nextStage: "python",
  },
];

export function getPlaygroundTab(id: Language): PlaygroundTabConfig {
  return PLAYGROUND_TABS.find((t) => t.id === id) ?? PLAYGROUND_TABS[0];
}
