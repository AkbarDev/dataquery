"use client";

import React from "react";
import { useAppStore } from "@/lib/store/useAppStore";
import { toast } from "@/components/ui/Toast";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  UploadCloud,
  Table as TableIcon,
  Database,
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  ChevronRight,
  Trash2,
  Eye,
  Columns3,
} from "lucide-react";

export function LeftDataPanel() {
  const {
    currentDataset,
    loadedDatasets,
    setCurrentDataset,
    removeDataset,
    setDataHubOpen,
    setDataHubTab,
  } = useAppStore();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "number":
        return <Hash className="w-3.5 h-3.5 text-emerald-600" />;
      case "date":
        return <Calendar className="w-3.5 h-3.5 text-purple-600" />;
      case "boolean":
        return <ToggleLeft className="w-3.5 h-3.5 text-amber-600" />;
      default:
        return <Type className="w-3.5 h-3.5 text-[#0284C7]" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border-r border-slate-200 text-xs text-slate-700 overflow-y-auto">
      {/* 1. Compact Data Hub Trigger (Replaces Duplicate Upload Dropzone) */}
      <div className="p-3 border-b border-slate-200 bg-slate-50/60 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-500">
            Schema Explorer
          </span>
          <Badge variant="success" size="sm">
            {currentDataset.qualityScore}% Health
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setDataHubTab("import");
              setDataHubOpen(true);
            }}
            className="flex flex-col items-center justify-center gap-1 p-2 rounded-md bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-[#0284C7] transition-colors cursor-pointer"
            title="Import CSV / Excel / JSON"
          >
            <UploadCloud className="w-3.5 h-3.5 text-[#0284C7]" />
            <span className="text-[10px] font-semibold">Import</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setDataHubTab("schema");
              setDataHubOpen(true);
            }}
            className="flex flex-col items-center justify-center gap-1 p-2 rounded-md bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-[#0284C7] transition-colors cursor-pointer"
            title="Open Unified Table Schema View"
          >
            <Columns3 className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-[10px] font-semibold">Schema</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setDataHubTab("data");
              setDataHubOpen(true);
            }}
            className="flex flex-col items-center justify-center gap-1 p-2 rounded-md bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-[#0284C7] transition-colors cursor-pointer"
            title="Open Unified Data View"
          >
            <Eye className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[10px] font-semibold">Data View</span>
          </button>
        </div>
      </div>

      {/* 2. Loaded Tables / Datasets Selector */}
      <div className="p-3 border-b border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-500">
            Loaded Tables ({loadedDatasets.length})
          </span>
          <span className="text-[10px] text-[#0284C7] font-mono font-semibold">Synced</span>
        </div>
        <div className="space-y-1">
          {loadedDatasets.map((ds) => {
            const isSelected = ds.id === currentDataset.id;
            return (
              <div
                key={ds.id}
                onClick={() => {
                  if (!isSelected) {
                    setCurrentDataset(ds);
                    toast.success(
                      "Table Switched & Synced",
                      `Active table set to '${ds.name}'. All playgrounds updated.`
                    );
                  }
                }}
                className={`w-full text-left p-2 rounded-md flex items-center justify-between transition-colors group cursor-pointer ${
                  isSelected
                    ? "bg-sky-50 border border-sky-200 text-slate-900 font-semibold"
                    : "hover:bg-slate-50 text-slate-600 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2 truncate min-w-0 flex-1">
                  <TableIcon
                    className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-[#0284C7]" : "text-slate-400"}`}
                  />
                  <span className="truncate text-xs">{ds.name}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 ml-1">
                  <span className="text-[10px] font-mono text-slate-500">
                    {ds.rowCount}r
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeDataset(ds.id);
                      toast.success("Table Removed", `Removed '${ds.name}' from loaded tables.`);
                    }}
                    className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 opacity-70 group-hover:opacity-100 transition-all cursor-pointer"
                    title={`Delete '${ds.name}'`}
                    aria-label={`Delete ${ds.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Compact Column Schema List (Click to Copy Column Name) */}
      <div className="flex-1 p-3 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-500">
            Columns ({currentDataset.columns.length})
          </span>
          <span className="text-[10px] text-slate-400">Click to copy</span>
        </div>
        <div className="space-y-1">
          {currentDataset.columns.map((col) => (
            <button
              type="button"
              key={col.name}
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.clipboard) {
                  navigator.clipboard.writeText(col.name);
                  toast.info("Copied Column", `Copied '${col.name}' to clipboard.`);
                }
              }}
              className="w-full p-1.5 rounded hover:bg-slate-50 flex items-center justify-between group transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2 truncate">
                {getTypeIcon(col.type)}
                <span className="font-mono text-xs text-slate-800 truncate">{col.name}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 uppercase">{col.type}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Bottom Connector Direct Picker Link */}
      <div className="p-3 border-t border-slate-200 bg-slate-50">
        <Button
          variant="secondary"
          size="xs"
          className="w-full justify-between"
          leftIcon={<Database className="w-3.5 h-3.5 text-[#0284C7]" />}
          rightIcon={<ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
          onClick={() => {
            window.location.href = "/connectors";
          }}
        >
          Add Live Data Connector
        </Button>
      </div>
    </div>
  );
}
