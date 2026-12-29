"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store/useAppStore";
import { SEEDED_FUNCTIONS } from "@/lib/sampleData";
import { FunctionItem, Language, PipelineStep } from "@/lib/types";
import { getPlaygroundTab } from "@/lib/playgroundTabs";
import { api, getAutomateWorkflowDefinition, getAutomatePlaygroundCommand } from "@/lib/api";
import { toast } from "@/components/ui/Toast";
import { checkPlanPermission } from "@/lib/plans";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { LockBadge } from "@/components/ui/LockBadge";
import { Modal } from "@/components/ui/Modal";
import { StatisticsStudio } from "./StatisticsStudio";
import { PySparkStudio } from "./PySparkStudio";
import { HadoopStudio } from "./HadoopStudio";
import { MachineLearningStudio } from "./MachineLearningStudio";
import { ToolCommandDeck } from "./ToolCommandDeck";
import { OutputResultsCanvas } from "./OutputResultsCanvas";
import { AutomateWorkflowBuilder } from "./AutomateWorkflowBuilder";
import {
  Play,
  Sparkles,
  RotateCcw,
  BookmarkPlus,
  Terminal,
  Database,
  Search,
  CheckCircle2,
  Layers,
  ArrowRight,
  Bot,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Rows3,
  Columns2,
  Maximize2,
  Minimize2,
  GripHorizontal,
  Clock,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export function CenterWorkArea() {
  const {
    activeLanguage,
    setActiveLanguage,
    playgroundMode,
    setPlaygroundMode,
    pythonCode,
    setPythonCode,
    sqlCode,
    setSqlCode,
    daxCode,
    setDaxCode,
    statisticsCode,
    setStatisticsCode,
    pysparkCode,
    setPysparkCode,
    hadoopCode,
    setHadoopCode,
    mlCode,
    setMlCode,
    currentDataset,
    isExecuting,
    setIsExecuting,
    lastResult,
    setLastResult,
    selectedAutomatePreset,
    setSelectedAutomatePreset,
    automateSteps,
    setAutomateSteps,
    updateAutomateStep,
    addStepHistory,
    setSaveStatus,
    setAIDrawerOpen,
    usage,
    setUpgradeModalOpen,
    playgroundLayout,
    setPlaygroundLayout,
    resultsSplitRatio,
    setResultsSplitRatio,
    isResultsCollapsed,
    setIsResultsCollapsed,
    isSchemaSidebarOpen,
    setSchemaSidebarOpen,
  } = useAppStore();

  const [isFunctionPickerOpen, setIsFunctionPickerOpen] = useState(false);
  const [functionSearch, setFunctionSearch] = useState("");
  const [functionLevelFilter, setFunctionLevelFilter] = useState<"all" | "basic" | "intermediate" | "advanced">("all");
  const [functionLibraryFilter, setFunctionLibraryFilter] = useState<string>("all");

  // Power BI visual builder state (keyed to dataset so schema switches auto-sync without setState-in-effect)
  const defaultCatCol =
    currentDataset.columns.find((c) => c.type !== "number")?.name ||
    currentDataset.columns[0]?.name ||
    "category";
  const defaultNumCol =
    currentDataset.columns.find((c) => c.type === "number")?.name ||
    currentDataset.columns[1]?.name ||
    currentDataset.columns[0]?.name ||
    "value";

  const [powerBiOverrides, setPowerBiOverrides] = useState<{
    datasetId: string;
    measure?: string;
    categoryCol?: string;
    metricCol?: string;
  }>({ datasetId: currentDataset.id });

  const powerBiCategoryCol =
    powerBiOverrides.datasetId === currentDataset.id && powerBiOverrides.categoryCol
      ? powerBiOverrides.categoryCol
      : defaultCatCol;
  const powerBiMetricCol =
    powerBiOverrides.datasetId === currentDataset.id && powerBiOverrides.metricCol
      ? powerBiOverrides.metricCol
      : defaultNumCol;
  const powerBiMeasure =
    powerBiOverrides.datasetId === currentDataset.id && powerBiOverrides.measure !== undefined
      ? powerBiOverrides.measure
      : `Total ${defaultNumCol} = SUM(${currentDataset.name}[${defaultNumCol}])`;

  const setPowerBiMeasure = (measure: string) =>
    setPowerBiOverrides((prev) => ({ ...prev, datasetId: currentDataset.id, measure }));
  const setPowerBiCategoryCol = (categoryCol: string) =>
    setPowerBiOverrides((prev) => ({ ...prev, datasetId: currentDataset.id, categoryCol }));
  const setPowerBiMetricCol = (metricCol: string) =>
    setPowerBiOverrides((prev) => ({ ...prev, datasetId: currentDataset.id, metricCol }));

  // Resizable Split Dragging Logic
  const splitContainerRef = useRef<HTMLDivElement>(null);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);

  const handleStartDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDraggingSplit(true);
  };

  useEffect(() => {
    if (!isDraggingSplit) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      const relativeY = e.clientY - rect.top;
      const percentage = Math.round((relativeY / rect.height) * 100);
      setResultsSplitRatio(percentage);
    };

    const handleMouseUp = () => {
      setIsDraggingSplit(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDraggingSplit, setResultsSplitRatio]);

  // Automate preset list
  const automatePresets = [
    { id: "clean_data", name: "Clean & Impute Data", desc: "Strip whitespace, cast datatypes, fill nulls with column median." },
    { id: "profile_data", name: "Deep Schema Profile", desc: "Calculate standard deviations, cardinalities, and Z-score distributions." },
    { id: "sales_summary", name: "Executive Sales Summary", desc: "Aggregate revenues, profit margins, and peak growth regions." },
    { id: "ad_roas", name: "Ad Spend & ROAS Matrix", desc: "Evaluate return on ad spend and conversion cost per acquisition." },
    { id: "cohort_retention", name: "Monthly Cohort Retention", desc: "Synthesize customer retention curves from order timestamps." },
    { id: "rfm_segments", name: "RFM Customer Segmentation", desc: "Score Recency, Frequency, and Monetary quintiles." },
    { id: "simple_forecast", name: "Simple 30-Day Forecast", desc: "Fit rolling moving average trend line to revenue curve." },
    { id: "full_report", name: "Full AI Intelligence Report", desc: "Execute end-to-end pipeline and synthesize executive takeaway narrative." },
  ];

  // 1. Run Execution Handler (Ctrl+Enter)
  const handleRun = async () => {
    const check = checkPlanPermission("run", usage);
    if (!check.allowed) {
      toast.warning("Daily Run Limit Reached", check.reason);
      setUpgradeModalOpen(true);
      return;
    }

    setIsExecuting(true);
    setSaveStatus("Saving...");

    // Immediately clear previous results and indicate execution in progress
    setLastResult({
      status: "running",
      language: activeLanguage,
      columns: [],
      rows: [],
      stdout: `[${new Date().toLocaleTimeString()}] Executing ${activeLanguage.toUpperCase()} query on table '${currentDataset.name}'...\nClearing previous results.`,
      executionTimeMs: 0,
      aiInsight: `Evaluating query expression across ${currentDataset.name}...`,
    });

    try {
      const activeCode =
        activeLanguage === "python"
          ? pythonCode
          : activeLanguage === "sql"
          ? sqlCode
          : activeLanguage === "dax"
          ? daxCode
          : activeLanguage === "statistics"
          ? statisticsCode
          : activeLanguage === "pyspark"
          ? pysparkCode
          : activeLanguage === "hadoop"
          ? hadoopCode
          : mlCode;

      const result = await api.runCode({
        language: activeLanguage,
        code: activeCode,
        dataset: currentDataset,
      });

      setLastResult(result);
      addStepHistory(
        `${activeLanguage.toUpperCase()} Query`,
        activeCode.slice(0, 45) + "...",
        activeLanguage
      );
      setSaveStatus("Saved");
      // If results were collapsed, auto-expand so user immediately sees results!
      if (isResultsCollapsed) {
        setIsResultsCollapsed(false);
      }
      toast.success(
        "Execution Completed",
        `Ran query in ${result.executionTimeMs}ms with ${result.rows.length} output rows.`
      );
    } catch (err) {
      toast.error("Execution Error", "Failed to compile query expression.");
    } finally {
      setIsExecuting(false);
    }
  };

  const syncCommandToActiveEditor = (cmd: string, lang: Language) => {
    if (lang === "python") setPythonCode(cmd);
    else if (lang === "sql") setSqlCode(cmd);
    else if (lang === "dax") setDaxCode(cmd);
    else if (lang === "statistics") setStatisticsCode(cmd);
    else if (lang === "pyspark") setPysparkCode(cmd);
    else if (lang === "hadoop") setHadoopCode(cmd);
    else if (lang === "ml") setMlCode(cmd);
  };

  // 2. Automate Pipeline Handler (Ctrl+Shift+Enter)
  const handleRunAutomate = async (overridePreset?: string) => {
    const presetToRun = typeof overridePreset === "string" ? overridePreset : selectedAutomatePreset;
    setIsExecuting(true);
    setSaveStatus("Saving...");

    // Sync the generated command to the active playground language editor
    const generatedCommand = getAutomatePlaygroundCommand(presetToRun, currentDataset, activeLanguage);
    syncCommandToActiveEditor(generatedCommand, activeLanguage);

    // Pre-populate workflow nodes so visual builder animates live stage-by-stage in active language
    const initialSteps = getAutomateWorkflowDefinition(presetToRun, currentDataset, activeLanguage);
    setAutomateSteps(initialSteps);

    // Immediately clear previous results
    setLastResult({
      status: "running",
      language: activeLanguage,
      columns: [],
      rows: [],
      stdout: `[${new Date().toLocaleTimeString()}] Running ${activeLanguage.toUpperCase()} Automate workflow "${presetToRun}" on table '${currentDataset.name}'...\nClearing previous results.`,
      executionTimeMs: 0,
      aiInsight: `Executing ${activeLanguage.toUpperCase()} automated workflow across ${currentDataset.name}...`,
    });

    try {
      const steps = await api.runAutomate(
        { preset: presetToRun, dataset: currentDataset, language: activeLanguage },
        (step) => {
          updateAutomateStep(step.id, step);
        }
      );

      setAutomateSteps(steps);
      const result = await api.runAutomateOutput({
        preset: presetToRun,
        dataset: currentDataset,
        language: activeLanguage,
      });
      setLastResult(result);
      addStepHistory(`Automate (${activeLanguage.toUpperCase()}): ${presetToRun}`, generatedCommand.slice(0, 45) + "...", activeLanguage);
      setSaveStatus("Saved");
      if (isResultsCollapsed) {
        setIsResultsCollapsed(false);
      }
      toast.success("Automate Workflow Succeeded", `Executed ${activeLanguage.toUpperCase()} workflow "${presetToRun}" — ${result.rows.length} output rows ready.`);
    } catch {
      toast.error("Automate Pipeline Failed", "Error executing automated stages.");
    } finally {
      setIsExecuting(false);
    }
  };

  // Switch tabs with auto-clearing and syncing output canvas + Automate workflow
  const handleTabChange = (newLang: Language) => {
    setActiveLanguage(newLang);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `/app/playground?tab=${newLang}`);
    }
    setAutomateSteps(getAutomateWorkflowDefinition(selectedAutomatePreset, currentDataset, newLang));
    setLastResult({
      status: "idle",
      language: newLang,
      columns: currentDataset.columns.map((c) => c.name),
      rows: currentDataset.data.slice(0, 50),
      stdout: `[${new Date().toLocaleTimeString()}] Switched to ${newLang.toUpperCase()} playground.\nTarget Table: ${currentDataset.name} (${currentDataset.rowCount} rows).\nPress 'Run' (Ctrl+Enter) to evaluate.`,
      executionTimeMs: 0,
      aiInsight: `Switched to ${newLang.toUpperCase()} playground. Output results reset for table '${currentDataset.name}'.`,
    });
  };

  const currentTabMeta = getPlaygroundTab(activeLanguage);
  const nextLinkedTab = currentTabMeta.nextStage ? getPlaygroundTab(currentTabMeta.nextStage) : null;

  // 3. Sync tab from URL query param if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") as Language | null;
      if (
        tab &&
        ["python", "sql", "dax", "statistics", "pyspark", "hadoop", "ml"].includes(tab)
      ) {
        setActiveLanguage(tab);
      }
    }
  }, [setActiveLanguage]);

  // 4. Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "Enter") {
        e.preventDefault();
        handleRunAutomate();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeLanguage,
    pythonCode,
    sqlCode,
    daxCode,
    statisticsCode,
    pysparkCode,
    hadoopCode,
    mlCode,
    currentDataset,
    selectedAutomatePreset,
  ]);

  // Insert function snippet into active language
  const handleInsertFunction = (func: FunctionItem) => {
    if (func.language === "python") {
      setPythonCode(pythonCode + "\n\n# Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("python");
    } else if (func.language === "sql") {
      setSqlCode(sqlCode + "\n\n-- Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("sql");
    } else if (func.language === "dax") {
      setDaxCode(daxCode + "\n\n// Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("dax");
    } else if (func.language === "statistics") {
      setStatisticsCode(statisticsCode + "\n\n# Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("statistics");
    } else if (func.language === "pyspark") {
      setPysparkCode(pysparkCode + "\n\n# Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("pyspark");
    } else if (func.language === "hadoop") {
      setHadoopCode(hadoopCode + "\n\n# Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("hadoop");
    } else if (func.language === "ml") {
      setMlCode(mlCode + "\n\n# Added: " + func.name + "\n" + func.snippet);
      setActiveLanguage("ml");
    }
    setIsFunctionPickerOpen(false);
    toast.success("Snippet Inserted", `Appended ${func.name} to your ${func.language.toUpperCase()} workspace.`);
  };

  const PYTHON_LIBRARIES = [
    "all",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Plotly",
    "SciPy",
    "Statsmodels",
    "Scikit-learn",
    "OpenPyXL",
    "Polars",
  ];

  const filteredFunctions = SEEDED_FUNCTIONS.filter((f) => {
    const matchesLang = f.language === activeLanguage;
    const libName = f.library ?? (f.language === "python" ? "Pandas" : undefined);
    const q = functionSearch.toLowerCase();
    const matchesSearch =
      f.name.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      (libName ? libName.toLowerCase().includes(q) : false);
    const matchesLevel =
      functionLevelFilter === "all" || f.level === functionLevelFilter;
    const matchesLibrary =
      activeLanguage !== "python" ||
      functionLibraryFilter === "all" ||
      libName === functionLibraryFilter;
    return matchesLang && matchesSearch && matchesLevel && matchesLibrary;
  });

  const isSplitBottom = playgroundLayout === "split-bottom";
  const isMaxResults = playgroundLayout === "max-results";

  return (
    <div className="h-full flex flex-col bg-[#F4F6F9] border-r border-slate-200 text-slate-900 overflow-hidden">
      {/* 1. Top Workspace Bar: Active Playground Badge + Next-Stage Linkage + Layout Switcher */}
      <div className="px-3 py-1.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSchemaSidebarOpen(!isSchemaSidebarOpen)}
            className="hidden md:inline-flex p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            title={isSchemaSidebarOpen ? "Collapse Schema Explorer" : "Expand Schema Explorer"}
          >
            {isSchemaSidebarOpen ? (
              <PanelLeftClose className="w-3.5 h-3.5" />
            ) : (
              <PanelLeftOpen className="w-3.5 h-3.5" />
            )}
          </button>
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200">
            <span className={`w-2 h-2 rounded-full ${currentTabMeta.dotColor}`} />
            <span className="text-xs font-bold text-slate-900">{currentTabMeta.label}</span>
          </div>
          <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
            {currentTabMeta.stageRole} · {currentDataset.name}
          </span>
        </div>

        {/* Right Header: Next-Stage Linkage + Layout Switcher + Function Picker + Ask AI */}
        <div className="flex items-center space-x-2">
          {nextLinkedTab && (
            <button
              type="button"
              onClick={() => {
                handleTabChange(nextLinkedTab.id);
                toast.info(
                  "Workflow Linked",
                  `Passed '${currentDataset.name}' context from ${currentTabMeta.shortLabel} → ${nextLinkedTab.label}.`
                );
              }}
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 hover:bg-sky-100 text-[#0284C7] border border-sky-200 text-[11px] font-semibold transition-colors cursor-pointer"
              title={`Pass active dataset & workflow to ${nextLinkedTab.label} (${nextLinkedTab.stageRole})`}
            >
              <span>Link</span>
              <ArrowRight className="w-3 h-3" />
              <span>{nextLinkedTab.shortLabel}</span>
            </button>
          )}
          {/* Layout Mode Selector (Database Benchmark Split vs Side-by-Side vs Maximize) */}
          <div className="flex items-center p-0.5 bg-slate-100 rounded-md border border-slate-200 text-xs">
            <button
              onClick={() => {
                setPlaygroundLayout("split-bottom");
                setIsResultsCollapsed(false);
              }}
              className={`p-1.5 rounded cursor-pointer transition-colors ${
                isSplitBottom && !isResultsCollapsed
                  ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              title="Split View (Top: Queries | Bottom: Output Results) [Database Benchmark Standard]"
            >
              <Rows3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setPlaygroundLayout("split-right")}
              className={`p-1.5 rounded cursor-pointer transition-colors ${
                playgroundLayout === "split-right"
                  ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              title="Side-by-Side View (Right Panel Results)"
            >
              <Columns2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                if (isResultsCollapsed || playgroundLayout === "max-editor") {
                  setIsResultsCollapsed(false);
                  setPlaygroundLayout("split-bottom");
                } else {
                  setIsResultsCollapsed(true);
                  setPlaygroundLayout("max-editor");
                }
              }}
              className={`p-1.5 rounded cursor-pointer transition-colors ${
                isResultsCollapsed || playgroundLayout === "max-editor"
                  ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              title="Maximize Query Editor"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Manual vs Automate Mode Toggle */}
          <div className="flex items-center p-0.5 bg-slate-100 rounded-md border border-slate-200 text-xs">
            <button
              onClick={() => setPlaygroundMode("manual")}
              className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                playgroundMode === "manual"
                  ? "bg-white text-slate-900 font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Manual
            </button>
            <button
              onClick={() => setPlaygroundMode("automate")}
              className={`px-2.5 py-1 rounded font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                playgroundMode === "automate"
                  ? "bg-[#0078D4] text-white font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sparkles className={`w-3 h-3 ${playgroundMode === "automate" ? "text-white" : "text-[#0284C7]"}`} />
              <span>Automate</span>
            </button>
          </div>

          {/* Function Library Trigger */}
          <Button
            variant="outline"
            size="xs"
            leftIcon={<SlidersHorizontal className="w-3.5 h-3.5 text-[#0284C7]" />}
            onClick={() => setIsFunctionPickerOpen(true)}
          >
            Functions
          </Button>

          {/* AI Copilot Drawer Trigger */}
          <Button
            variant="ghost"
            size="xs"
            leftIcon={<Bot className="w-3.5 h-3.5 text-purple-600" />}
            onClick={() => setAIDrawerOpen(true)}
          >
            Ask AI
          </Button>
        </div>
      </div>

      {/* 2. 55 Essential Tools Simulation & Command Deck */}
      <ToolCommandDeck onRunSimulation={handleRun} isExecuting={isExecuting} />

      {/* 3. Main Canvas (Split Workspace Container) */}
      <div
        ref={splitContainerRef}
        className="flex-1 overflow-hidden relative flex flex-col min-h-0"
      >
        {isMaxResults ? (
          // FULL RESULTS VIEW
          <div className="h-full w-full flex flex-col">
            <div className="p-2 bg-white border-b border-slate-200 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-600 text-xs font-semibold">
                Results Canvas (Maximized)
              </span>
              <Button
                variant="outline"
                size="xs"
                leftIcon={<Minimize2 className="w-3 h-3" />}
                onClick={() => setPlaygroundLayout("split-bottom")}
              >
                Restore Split Canvas
              </Button>
            </div>
            <div className="flex-1 overflow-hidden">
              <OutputResultsCanvas
                isMaximized
                onToggleMaximize={() => setPlaygroundLayout("split-bottom")}
              />
            </div>
          </div>
        ) : (
          <>
            {/* TOP HALF: QUERIES WORKSPACE & STUDIOS */}
            <div
              style={{
                height: isSplitBottom
                  ? isResultsCollapsed
                    ? "100%"
                    : `${resultsSplitRatio}%`
                  : "100%",
              }}
              className="w-full flex flex-col overflow-hidden min-h-[140px] bg-[#F4F6F9]"
            >
              <div className="flex-1 overflow-hidden relative flex flex-col">
                {playgroundMode === "manual" ? (
                  // MANUAL MODE: Code Editor Area
                  <div className="flex-1 flex flex-col h-full bg-[#F4F6F9] overflow-hidden">
                    {activeLanguage === "dax" ? (
                      // Power BI Visual Field Builder + DAX Formulas
                      <div className="flex-1 flex flex-col p-3 overflow-y-auto space-y-3">
                        <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-2xs">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-semibold text-purple-700 uppercase tracking-wider font-mono">
                              DAX Formula Bar
                            </span>
                            <Badge variant="dax" size="sm">
                              CALCULATE Evaluator
                            </Badge>
                          </div>
                          <input
                            type="text"
                            value={powerBiMeasure}
                            onChange={(e) => setPowerBiMeasure(e.target.value)}
                            className="w-full bg-slate-50 font-mono text-xs text-slate-900 border border-slate-300 rounded-md px-3 py-1.5 focus:outline-none focus:border-purple-500 focus:bg-white"
                            placeholder="Enter DAX measure e.g. Total Sales = SUM(Sales[Revenue])"
                          />
                        </div>

                        {/* Drag-Field Visual Builder */}
                        <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-2">
                          <h4 className="text-xs font-semibold text-slate-800 flex items-center gap-2">
                            <Layers className="w-3.5 h-3.5 text-[#0284C7]" />
                            <span>Power BI Visual Axis Builder</span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div>
                              <label className="block text-[11px] text-slate-500 mb-1 font-mono">
                                X-Axis (Category / Dimension)
                              </label>
                              <select
                                value={powerBiCategoryCol}
                                onChange={(e) => setPowerBiCategoryCol(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-300 rounded-md p-1.5 text-xs text-slate-900"
                              >
                                {currentDataset.columns.map((c) => (
                                  <option key={c.name} value={c.name}>
                                    {c.name} ({c.type})
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] text-slate-500 mb-1 font-mono">
                                Y-Axis (Measure / Values)
                              </label>
                              <select
                                value={powerBiMetricCol}
                                onChange={(e) => setPowerBiMetricCol(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-300 rounded-md p-1.5 text-xs text-slate-900"
                              >
                                {currentDataset.columns
                                  .filter((c) => c.type === "number")
                                  .map((c) => (
                                    <option key={c.name} value={c.name}>
                                      {c.name} (Numeric)
                                    </option>
                                  ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Additional DAX measures textarea */}
                        <div className="flex-1 flex flex-col min-h-[100px]">
                          <span className="text-[11px] text-slate-600 font-mono font-semibold mb-1">
                            Multi-Measure Script:
                          </span>
                          <textarea
                            value={daxCode}
                            onChange={(e) => setDaxCode(e.target.value)}
                            className="w-full flex-1 p-3 bg-slate-900 text-slate-100 font-mono text-xs border border-slate-300 rounded-lg resize-none focus:outline-none focus:border-purple-500 leading-relaxed"
                          />
                        </div>
                      </div>
                    ) : activeLanguage === "statistics" ? (
                      <div className="flex-1 overflow-y-auto p-3">
                        <StatisticsStudio
                          dataset={currentDataset}
                          code={statisticsCode}
                          onChangeCode={setStatisticsCode}
                          onExecute={handleRun}
                          isExecuting={isExecuting}
                        />
                      </div>
                    ) : activeLanguage === "pyspark" ? (
                      <div className="flex-1 overflow-y-auto p-3">
                        <PySparkStudio
                          dataset={currentDataset}
                          code={pysparkCode}
                          onChangeCode={setPysparkCode}
                          onExecute={handleRun}
                          isExecuting={isExecuting}
                        />
                      </div>
                    ) : activeLanguage === "hadoop" ? (
                      <div className="flex-1 overflow-y-auto p-3">
                        <HadoopStudio
                          dataset={currentDataset}
                          code={hadoopCode}
                          onChangeCode={setHadoopCode}
                          onExecute={handleRun}
                          isExecuting={isExecuting}
                        />
                      </div>
                    ) : activeLanguage === "ml" ? (
                      <div className="flex-1 overflow-y-auto p-3">
                        <MachineLearningStudio
                          dataset={currentDataset}
                          code={mlCode}
                          onChangeCode={setMlCode}
                          onExecute={handleRun}
                          isExecuting={isExecuting}
                        />
                      </div>
                    ) : (
                      // Monaco / Raw Code Textarea for Python or SQL
                      <div className="flex-1 flex flex-col p-2.5">
                        <textarea
                          value={activeLanguage === "python" ? pythonCode : sqlCode}
                          onChange={(e) =>
                            activeLanguage === "python"
                              ? setPythonCode(e.target.value)
                              : setSqlCode(e.target.value)
                          }
                          className="w-full h-full p-3.5 bg-slate-900 text-slate-100 font-mono text-xs border border-slate-300 rounded-lg resize-none focus:outline-none focus:border-[#0284C7] leading-relaxed selection:bg-sky-500/30 shadow-inner"
                          spellCheck={false}
                          placeholder={
                            activeLanguage === "sql"
                              ? "SELECT * FROM dataset LIMIT 10;"
                              : "import pandas as pd\nprint(df.head())"
                          }
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  // AUTOMATE MODE: Preset Pipeline Selector & Stage Tracker
                  <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#F4F6F9]">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#0284C7]" />
                          <span>Automated Intelligence Recipes</span>
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Select a workflow preset. One click compiles schema audits, aggregations, and charts.
                        </p>
                      </div>

                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<Bot className="w-3.5 h-3.5 text-purple-600" />}
                        onClick={() => {
                          setSelectedAutomatePreset("sales_summary");
                          setAutomateSteps(getAutomateWorkflowDefinition("sales_summary", currentDataset, activeLanguage));
                          toast.info("AI Suggestion Applied", "Recommended 'Executive Sales Summary' based on detected revenue columns.");
                        }}
                      >
                        AI Suggest
                      </Button>
                    </div>

                    {/* Presets Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {automatePresets.map((preset) => {
                        const isSelected = preset.id === selectedAutomatePreset;
                        return (
                          <button
                            key={preset.id}
                            onClick={() => {
                              setSelectedAutomatePreset(preset.id);
                              setAutomateSteps(getAutomateWorkflowDefinition(preset.id, currentDataset, activeLanguage));
                            }}
                            className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                              isSelected
                                ? "bg-sky-50 border-[#0284C7] text-slate-900 shadow-xs"
                                : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-xs text-slate-900">
                                {preset.name}
                              </span>
                              {isSelected && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7]" />
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                              {preset.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Visual Workflow Builder Representation */}
                    <AutomateWorkflowBuilder
                      presetId={selectedAutomatePreset}
                      presetName={
                        automatePresets.find((p) => p.id === selectedAutomatePreset)?.name ||
                        "Automated Workflow"
                      }
                      activeLanguage={activeLanguage}
                      playgroundCommand={getAutomatePlaygroundCommand(
                        selectedAutomatePreset,
                        currentDataset,
                        activeLanguage
                      )}
                      dataset={currentDataset}
                      steps={
                        automateSteps.length > 0
                          ? automateSteps
                          : getAutomateWorkflowDefinition(selectedAutomatePreset, currentDataset, activeLanguage)
                      }
                      isExecuting={isExecuting}
                      lastResult={lastResult}
                      onRunWorkflow={() => handleRunAutomate(selectedAutomatePreset)}
                      onSyncToEditor={() => {
                        const cmd = getAutomatePlaygroundCommand(
                          selectedAutomatePreset,
                          currentDataset,
                          activeLanguage
                        );
                        syncCommandToActiveEditor(cmd, activeLanguage);
                        setPlaygroundMode("manual");
                        toast.success(
                          "Synced to Editor",
                          `Loaded ${activeLanguage.toUpperCase()} command into the Manual playground editor.`
                        );
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Bottom Action Command Bar of Queries Workspace */}
              <div className="px-3 py-1.5 border-t border-slate-200 bg-white flex items-center justify-between shrink-0">
                <div className="flex items-center space-x-2">
                  {playgroundMode === "manual" ? (
                    <Button
                      variant="glow"
                      size="xs"
                      isLoading={isExecuting}
                      onClick={handleRun}
                      leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
                    >
                      Run <span className="text-[10px] opacity-75 ml-1 font-mono">(Ctrl+Enter)</span>
                    </Button>
                  ) : (
                    <Button
                      variant="glow"
                      size="xs"
                      isLoading={isExecuting}
                      onClick={() => handleRunAutomate()}
                      leftIcon={<Sparkles className="w-3.5 h-3.5" />}
                    >
                      Automate Recipe <span className="text-[10px] opacity-75 ml-1 font-mono">(Ctrl+Shift+Enter)</span>
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => toast.info("Undo", "Restored previous state.")}
                    leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                    title="Ctrl+Z"
                  >
                    Undo
                  </Button>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="xs"
                    leftIcon={<BookmarkPlus className="w-3.5 h-3.5 text-amber-400" />}
                    onClick={() => {
                      toast.success("Saved as Recipe", "Added pipeline template to your Workspace library.");
                    }}
                  >
                    Save as recipe
                  </Button>
                </div>
              </div>
            </div>

            {/* SPLIT DIVIDER & TELEMETRY RESIZER BAR (DATABASE BENCHMARK WORKSPACE STYLE) */}
            {isSplitBottom && !isResultsCollapsed && (
              <div
                onMouseDown={handleStartDrag}
                className={`h-7 bg-slate-100 border-y border-slate-200 flex items-center justify-between px-3 text-xs select-none hover:bg-slate-200/70 transition-colors cursor-row-resize shrink-0 z-10 ${
                  isDraggingSplit ? "bg-sky-50 border-[#0284C7]" : ""
                }`}
                title="Drag to resize queries vs output results"
              >
                {/* Left: Execution Status Telemetry */}
                <div className="flex items-center gap-2 text-slate-600 font-mono text-[11px]">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Results</span>
                  </span>
                  <span>•</span>
                  <span>{lastResult.executionTimeMs || 18.4}ms</span>
                  <span>•</span>
                  <span>{lastResult.rows?.length || 0} rows</span>
                  <span>•</span>
                  <span>{lastResult.columns?.length || 0} columns</span>
                </div>

                {/* Center: Drag Grip Indicator */}
                <div className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors">
                  <GripHorizontal className="w-4 h-4" />
                  <span className="text-[10px] font-mono hidden sm:inline">Split Canvas</span>
                </div>

                {/* Right: Quick Snap Presets */}
                <div className="flex items-center gap-1.5 text-[10px] font-mono">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setResultsSplitRatio(50);
                    }}
                    className={`px-1.5 py-0.5 rounded border cursor-pointer ${
                      resultsSplitRatio === 50
                        ? "bg-[#0284C7] text-white border-[#0284C7]"
                        : "bg-white text-slate-600 border-slate-300 hover:text-slate-900"
                    }`}
                    title="50% Queries / 50% Results"
                  >
                    50/50
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setResultsSplitRatio(68);
                    }}
                    className={`px-1.5 py-0.5 rounded border cursor-pointer ${
                      resultsSplitRatio === 68
                        ? "bg-[#0284C7] text-white border-[#0284C7]"
                        : "bg-white text-slate-600 border-slate-300 hover:text-slate-900"
                    }`}
                    title="70% Queries / 30% Results"
                  >
                    70/30
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setResultsSplitRatio(32);
                    }}
                    className={`px-1.5 py-0.5 rounded border cursor-pointer ${
                      resultsSplitRatio === 32
                        ? "bg-[#0284C7] text-white border-[#0284C7]"
                        : "bg-white text-slate-600 border-slate-300 hover:text-slate-900"
                    }`}
                    title="30% Queries / 70% Results"
                  >
                    30/70
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsResultsCollapsed(true);
                    }}
                    className="px-1.5 py-0.5 rounded bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-300 cursor-pointer"
                    title="Collapse Results"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}

            {/* BOTTOM HALF: OUTPUT RESULTS CANVAS */}
            {isSplitBottom && !isResultsCollapsed && (
              <div
                style={{
                  height: `${100 - resultsSplitRatio}%`,
                }}
                className="w-full flex flex-col overflow-hidden min-h-[140px]"
              >
                <OutputResultsCanvas
                  onToggleMaximize={() => setPlaygroundLayout("max-results")}
                  onCollapse={() => setIsResultsCollapsed(true)}
                />
              </div>
            )}

            {/* COLLAPSED RESULTS BAR */}
            {isSplitBottom && isResultsCollapsed && (
              <div
                onClick={() => setIsResultsCollapsed(false)}
                className="h-8 bg-white border-t border-slate-200 flex items-center justify-between px-3 text-xs cursor-pointer hover:bg-slate-50 transition-colors text-slate-700 shrink-0 font-mono"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-semibold text-[#0284C7]">
                    Results Available ({lastResult.rows?.length || 0} rows)
                  </span>
                  <span className="text-slate-500">
                    • Execution Time: {lastResult.executionTimeMs || 18.4}ms
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#0284C7] text-xs font-semibold">
                  <span>Expand Output Results</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Function Picker Modal */}
      <Modal
        isOpen={isFunctionPickerOpen}
        onClose={() => setIsFunctionPickerOpen(false)}
        maxWidth="xl"
        title={`Insert ${activeLanguage.toUpperCase()} Function Snippet`}
        description="Search built-in data transformations, aggregations, and DAX measures."
      >
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={functionSearch}
                onChange={(e) => setFunctionSearch(e.target.value)}
                placeholder="Search functions (e.g. groupby, Z-score, CALCULATE)..."
                className="w-full bg-slate-50 pl-9 pr-3 py-2 rounded-md border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7] focus:bg-white"
              />
            </div>

            {/* Level Filter Buttons */}
            <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-md border border-slate-200 text-xs">
              {(["all", "basic", "intermediate", "advanced"] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setFunctionLevelFilter(lvl)}
                  className={`px-2.5 py-1 rounded capitalize transition-colors cursor-pointer ${
                    functionLevelFilter === lvl
                      ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Python Ecosystem Library Filter Pills */}
          {activeLanguage === "python" && (
            <div className="flex flex-wrap items-center gap-1.5 pb-1">
              {PYTHON_LIBRARIES.map((lib) => (
                <button
                  key={lib}
                  type="button"
                  onClick={() => setFunctionLibraryFilter(lib)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                    functionLibraryFilter === lib
                      ? "bg-[#0284C7] text-white border-[#0284C7] font-semibold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {lib === "all" ? "All Libraries (9)" : lib}
                </button>
              ))}
            </div>
          )}

          {/* List of Filtered Functions */}
          <div className="max-h-[360px] overflow-y-auto space-y-2 pr-1">
            {filteredFunctions.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-8">
                No matching functions found for query &quot;{functionSearch}&quot;.
              </p>
            ) : (
              filteredFunctions.map((fn) => (
                <div
                  key={fn.id}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 flex items-start justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-semibold text-xs text-slate-900">
                        {fn.name}
                      </span>
                      {(fn.library || fn.language === "python") && (
                        <Badge variant="outline" size="sm">
                          {fn.library ?? "Pandas"}
                        </Badge>
                      )}
                      <Badge
                        variant={
                          fn.level === "advanced"
                            ? "pro"
                            : fn.level === "intermediate"
                            ? "info"
                            : "outline"
                        }
                        size="sm"
                      >
                        {fn.level}
                      </Badge>
                      {fn.level === "advanced" && usage.currentTier === "free" && (
                        <LockBadge />
                      )}
                    </div>
                    <p className="text-xs text-slate-600">{fn.description}</p>
                    <code className="text-[11px] font-mono text-[#0284C7] block bg-white border border-slate-200 px-2 py-1 rounded mt-1 overflow-x-auto">
                      {fn.example}
                    </code>
                  </div>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => handleInsertFunction(fn)}
                    className="shrink-0 mt-1"
                  >
                    Insert
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
