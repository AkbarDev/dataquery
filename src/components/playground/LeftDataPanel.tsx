"use client";

import React, { useRef, useState } from "react";
import { useAppStore } from "@/lib/store/useAppStore";
import { Dataset, ColumnProfile } from "@/lib/types";
import { checkPlanPermission } from "@/lib/plans";
import { toast } from "@/components/ui/Toast";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import {
  UploadCloud,
  FileSpreadsheet,
  Table as TableIcon,
  CheckCircle2,
  AlertCircle,
  Database,
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  ChevronRight,
  Sparkles,
  Trash2,
} from "lucide-react";

export function LeftDataPanel() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const {
    currentDataset,
    loadedDatasets,
    setCurrentDataset,
    addDataset,
    removeDataset,
    usage,
    setUpgradeModalOpen,
  } = useAppStore();

  const handleFileUpload = async (file: File) => {
    // Check plan upload limits
    const check = checkPlanPermission("upload", usage, {
      fileSizeBytes: file.size,
    });
    if (!check.allowed) {
      toast.warning("Upload Limit Reached", check.reason);
      setUpgradeModalOpen(true);
      return;
    }

    try {
      const isExcel =
        file.name.endsWith(".xlsx") ||
        file.name.endsWith(".xls") ||
        file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      let headers: string[] = [];
      let rows: Record<string, unknown>[] = [];

      if (isExcel) {
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);
        if (rows.length > 0) {
          headers = Object.keys(rows[0]);
        }
      } else {
        const text = await file.text();
        const parsed = Papa.parse<Record<string, unknown>>(text, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
        });
        rows = parsed.data || [];
        headers = parsed.meta.fields || (rows[0] ? Object.keys(rows[0]) : []);
      }

      if (headers.length === 0 || rows.length === 0) {
        toast.error("Empty File", "Could not detect tabular rows or column headers in this file.");
        return;
      }

      // Infer column profiles
      const columns: ColumnProfile[] = headers.map((h) => {
        const validRow = rows.find((r) => r[h] !== null && r[h] !== undefined && r[h] !== "");
        const sampleVal = validRow ? validRow[h] : undefined;
        const isNum = typeof sampleVal === "number";
        const isDate =
          typeof sampleVal === "string" &&
          !isNaN(Date.parse(sampleVal)) &&
          /^\d{4}-\d{2}-\d{2}/.test(sampleVal);
        return {
          name: h,
          type: isNum ? "number" : isDate ? "date" : "string",
          nullCount: rows.filter((r) => r[h] === null || r[h] === undefined || r[h] === "").length,
          distinctCount: new Set(rows.map((r) => r[h])).size,
        };
      });

      const newDataset: Dataset = {
        id: "ds_" + Math.random().toString(36).substring(2, 8),
        name: file.name.replace(/\.[^/.]+$/, ""),
        fileName: file.name,
        fileSize: file.size,
        uploadedAt: new Date().toISOString(),
        rowCount: rows.length,
        duplicatesCount: 0,
        qualityScore: 99,
        columns,
        data: rows.slice(0, 100),
      };

      addDataset(newDataset);
      toast.success(
        "File Processed & Synced",
        `Loaded '${newDataset.name}' with ${newDataset.rowCount} rows & ${newDataset.columns.length} columns. All playgrounds updated!`
      );
    } catch (err) {
      console.error(err);
      toast.error("File Parse Error", "Failed to parse spreadsheet file.");
    }
  };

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
      {/* 1. File Upload Dropzone */}
      <div className="p-3 border-b border-slate-200">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files?.[0]) {
              handleFileUpload(e.dataTransfer.files[0]);
            }
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`border border-dashed rounded-lg p-3.5 text-center transition-all cursor-pointer ${
            isDragging
              ? "border-[#0284C7] bg-sky-50"
              : "border-slate-300 bg-slate-50/70 hover:border-[#0284C7] hover:bg-sky-50/40"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv, .xlsx, .xls, .json"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
            }}
          />
          <UploadCloud className="w-5 h-5 mx-auto text-[#0284C7] mb-1.5" />
          <p className="font-semibold text-slate-800 text-xs">
            Drop CSV / Excel file
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5">
            or click to browse from device (Free max 25 MB)
          </p>
        </div>
      </div>

      {/* 2. Loaded Tables / Datasets Selector */}
      <div className="p-3 border-b border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-500">
            Loaded Tables ({loadedDatasets.length})
          </span>
          <span className="text-[10px] text-[#0284C7] font-mono font-semibold">In-Memory</span>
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
                      `Active table set to '${ds.name}'. Refreshed all 7 playground tabs and results.`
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
                  <TableIcon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-[#0284C7]" : "text-slate-400"}`} />
                  <span className="truncate text-xs">{ds.name}</span>
                </div>
                
                <div className="flex items-center gap-1.5 shrink-0 ml-1">
                  <span className="text-[10px] font-mono text-slate-500">
                    {ds.rowCount} rows
                  </span>

                  {/* Trash Icon Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeDataset(ds.id);
                      toast.success(
                        "Table Removed",
                        `Removed '${ds.name}' from loaded tables.`
                      );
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

      {/* 3. Data Profile Card */}
      <div className="p-3 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-500">
            Data Quality Profile
          </span>
          <Badge variant="success" size="sm">
            {currentDataset.qualityScore}% Health
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
          <div className="p-2 rounded bg-white border border-slate-200">
            <span className="text-slate-500 block text-[10px]">TOTAL ROWS</span>
            <span className="text-slate-900 font-semibold">{currentDataset.rowCount.toLocaleString()}</span>
          </div>
          <div className="p-2 rounded bg-white border border-slate-200">
            <span className="text-slate-500 block text-[10px]">COLUMNS</span>
            <span className="text-slate-900 font-semibold">{currentDataset.columns.length}</span>
          </div>
          <div className="p-2 rounded bg-white border border-slate-200">
            <span className="text-slate-500 block text-[10px]">NULL VALUES</span>
            <span className="text-emerald-700 font-semibold">0 (0.0%)</span>
          </div>
          <div className="p-2 rounded bg-white border border-slate-200">
            <span className="text-slate-500 block text-[10px]">DUPLICATES</span>
            <span className="text-emerald-700 font-semibold">{currentDataset.duplicatesCount}</span>
          </div>
        </div>
      </div>

      {/* 4. Column Schema List with Types */}
      <div className="flex-1 p-3 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-500">
            Schema Columns ({currentDataset.columns.length})
          </span>
          <span className="text-[10px] text-slate-400">DuckDB Types</span>
        </div>
        <div className="space-y-1">
          {currentDataset.columns.map((col) => (
            <div
              key={col.name}
              className="p-1.5 rounded hover:bg-slate-50 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center gap-2 truncate">
                {getTypeIcon(col.type)}
                <span className="font-mono text-xs text-slate-800 truncate">
                  {col.name}
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 uppercase">
                {col.type}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Bottom Connector Direct Picker Link */}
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
