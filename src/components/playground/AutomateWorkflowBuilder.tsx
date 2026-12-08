"use client";

import React, { useState } from "react";
import { Dataset, ExecutionResult, Language, PipelineStep } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { toast } from "@/components/ui/Toast";
import {
  Database,
  SlidersHorizontal,
  Cpu,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Play,
  Workflow,
  Terminal,
  Sparkles,
  Copy,
  Code2,
} from "lucide-react";

interface AutomateWorkflowBuilderProps {
  presetId: string;
  presetName: string;
  activeLanguage: Language;
  playgroundCommand: string;
  dataset: Dataset;
  steps: PipelineStep[];
  isExecuting: boolean;
  lastResult: ExecutionResult;
  onRunWorkflow: () => void;
  onSyncToEditor?: () => void;
}

export function AutomateWorkflowBuilder({
  presetId,
  presetName,
  activeLanguage,
  playgroundCommand,
  dataset,
  steps,
  isExecuting,
  lastResult,
  onRunWorkflow,
  onSyncToEditor,
}: AutomateWorkflowBuilderProps) {
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyCommand = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(playgroundCommand);
      setCopiedCmd(true);
      toast.info("Copied Command", `Copied ${activeLanguage.toUpperCase()} command to clipboard.`);
      setTimeout(() => setCopiedCmd(false), 1800);
    }
  };

  const stageIcons = [
    <Database key="ingest" className="w-4 h-4 text-[#0284C7]" />,
    <SlidersHorizontal key="transform" className="w-4 h-4 text-indigo-600" />,
    <Cpu key="compute" className="w-4 h-4 text-purple-600" />,
    <BarChart3 key="output" className="w-4 h-4 text-emerald-600" />,
  ];

  const activeNode = steps[selectedNodeIdx] || steps[0];
  const allCompleted = steps.length > 0 && steps.every((s) => s.status === "completed");
  const totalDuration = steps.reduce((acc, s) => acc + (s.durationMs || 0), 0);

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-2xs overflow-hidden">
      {/* 1. Workflow Builder Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-sky-50 border border-sky-200 flex items-center justify-center text-[#0284C7]">
            <Workflow className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-slate-900">
                Visual Workflow Builder: {presetName}
              </h4>
              <Badge variant="info" size="sm">
                {activeLanguage.toUpperCase()} · {steps.length} Stages
              </Badge>
            </div>
            <p className="text-[11px] text-slate-500 font-mono">
              Source: {dataset.name} ({dataset.rowCount || dataset.data.length} rows × {dataset.columns.length} cols)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {allCompleted && (
            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed in {totalDuration}ms</span>
            </span>
          )}
          <Button
            variant="glow"
            size="xs"
            isLoading={isExecuting}
            onClick={onRunWorkflow}
            leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
          >
            {isExecuting ? "Processing Workflow..." : "Run Workflow"}
          </Button>
        </div>
      </div>

      {/* 2. Horizontal DAG Visual Pipeline Nodes */}
      <div className="p-4 bg-[#F8FAFC]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
          {steps.map((step, idx) => {
            const isSelected = idx === selectedNodeIdx;
            const isRunning = step.status === "running";
            const isDone = step.status === "completed";

            return (
              <div key={step.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedNodeIdx(idx)}
                  className={`w-full p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between bg-white ${
                    isRunning
                      ? "border-[#0284C7] ring-2 ring-sky-500/20 shadow-sm"
                      : isDone
                      ? isSelected
                        ? "border-emerald-500 ring-1 ring-emerald-500/30 shadow-xs"
                        : "border-emerald-200 hover:border-emerald-400"
                      : isSelected
                      ? "border-[#0078D4] ring-1 ring-[#0078D4]/30 shadow-xs"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="p-1.5 rounded-md bg-slate-50 border border-slate-200">
                      {stageIcons[idx % stageIcons.length]}
                    </div>

                    {isRunning ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[#0284C7] bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Running
                      </span>
                    ) : isDone ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3" />
                        {step.durationMs || 18}ms
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">
                        Ready
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-snug">
                      {step.title}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </button>

                {/* Directional Connector Arrow between nodes on desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:flex items-center justify-center -mr-3 ml-0.5 z-10 shrink-0 pointer-events-none">
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shadow-2xs ${
                        isDone
                          ? "bg-emerald-50 border-emerald-300 text-emerald-600"
                          : isRunning
                          ? "bg-sky-50 border-sky-300 text-[#0284C7]"
                          : "bg-white border-slate-200 text-slate-400"
                      }`}
                    >
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 3. Node Processing Inspector */}
        {activeNode && (
          <div className="mt-3 p-3 rounded-lg bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                <Terminal className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                <span className="font-semibold text-slate-800">{activeNode.title}</span>
                <span>•</span>
                <span className="truncate">{activeNode.description}</span>
              </div>
              {activeNode.codeSnippet && (
                <pre className="p-2 rounded bg-slate-900 text-sky-300 font-mono text-[11px] overflow-x-auto">
                  {activeNode.codeSnippet}
                </pre>
              )}
            </div>
          </div>
        )}

        {/* 4. Playground Command Beneath the Workflow (Synced to Active Language Tab) */}
        <div className="mt-3 p-3 rounded-lg bg-white border border-slate-200 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Code2 className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Playground Command ({activeLanguage.toUpperCase()})</span>
              <span className="text-[10px] font-mono text-slate-500 font-normal">
                Synced with {activeLanguage.toUpperCase()} functions
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="xs"
                onClick={handleCopyCommand}
                leftIcon={
                  copiedCmd ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3 text-slate-500" />
                  )
                }
              >
                {copiedCmd ? "Copied" : "Copy"}
              </Button>
              {onSyncToEditor && (
                <Button
                  variant="outline"
                  size="xs"
                  onClick={onSyncToEditor}
                  leftIcon={<Terminal className="w-3 h-3 text-[#0284C7]" />}
                >
                  Open in {activeLanguage.toUpperCase()} Editor
                </Button>
              )}
            </div>
          </div>

          <pre className="p-2.5 rounded-md bg-slate-900 text-sky-300 font-mono text-[11px] overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {playgroundCommand}
          </pre>
        </div>

        {/* 5. Generated Output Summary Strip */}
        {allCompleted && lastResult.status === "success" && (
          <div className="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-800">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>Output Generated ({activeLanguage.toUpperCase()} · {presetId}):</strong> {lastResult.rows.length} rows × {lastResult.columns.length} columns rendered in the Output Results Canvas below.
              </span>
            </div>
            <span className="text-[11px] font-mono text-emerald-700 font-semibold">
              {lastResult.executionTimeMs || 24}ms · Results Ready ↓
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

