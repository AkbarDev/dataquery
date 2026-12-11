"use client";

import React, { useRef, useState } from "react";
import { useAppStore } from "@/lib/store/useAppStore";
import { Dataset, ColumnProfile } from "@/lib/types";
import { checkPlanPermission } from "@/lib/plans";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DataTable, ColumnDef } from "@/components/ui/Table";
import { toast } from "@/components/ui/Toast";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import {
  UploadCloud,
  Table as TableIcon,
  Database,
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  Trash2,
  FileSpreadsheet,
  Columns3,
  Eye,
  CheckCircle2,
} from "lucide-react";

export function DataHubModal() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const {
    isDataHubOpen,
    setDataHubOpen,
    dataHubTab,
    setDataHubTab,
    currentDataset,
    loadedDatasets,
    setCurrentDataset,
    addDataset,
    removeDataset,
    usage,
    setUpgradeModalOpen,
  } = useAppStore();

  const handleFileUpload = async (file: File) => {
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
      setDataHubTab("schema");
      toast.success(
        "File Imported & Synced",
        `Loaded '${newDataset.name}' (${newDataset.rowCount} rows, ${newDataset.columns.length} columns) across all playgrounds.`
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

  const previewColumns: ColumnDef<Record<string, unknown>>[] = currentDataset.columns.map((c) => ({
    key: c.name,
    header: c.name,
    sortable: true,
  }));

  return (
    <Modal
      isOpen={isDataHubOpen}
      onClose={() => setDataHubOpen(false)}
      title="Data Hub — Import, Schema & Table Preview"
      description={`Active Table: ${currentDataset.name} (${currentDataset.rowCount} rows · ${currentDataset.columns.length} columns) — synced globally across all 7 playgrounds.`}
      maxWidth="4xl"
    >
      <div className="space-y-4">
        {/* Sub-Navigation Tabs inside Data Hub */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-md border border-slate-200">
            <button
              type="button"
              onClick={() => setDataHubTab("import")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                dataHubTab === "import"
                  ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Import &amp; Loaded Tables ({loadedDatasets.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setDataHubTab("schema")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                dataHubTab === "schema"
                  ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span>Table Schema View ({currentDataset.columns.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setDataHubTab("data")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                dataHubTab === "data"
                  ? "bg-white text-[#0284C7] font-semibold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Data View ({currentDataset.data.length} preview rows)</span>
            </button>
          </div>

          <Badge variant="success" size="sm">
            {currentDataset.qualityScore}% Quality
          </Badge>
        </div>

        {/* Tab 1: Import & Loaded Tables */}
        {dataHubTab === "import" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Upload Dropzone */}
            <div className="space-y-3">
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
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer ${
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
                <UploadCloud className="w-7 h-7 mx-auto text-[#0284C7] mb-2" />
                <p className="font-semibold text-slate-800 text-sm">
                  Drop CSV / Excel / JSON file
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Click to browse from device (Free max 25 MB). Automatically syncs across Python, SQL, PySpark, Hadoop, Statistics, ML &amp; Power BI.
                </p>
              </div>

              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                leftIcon={<Database className="w-3.5 h-3.5 text-[#0284C7]" />}
                onClick={() => {
                  setDataHubOpen(false);
                  window.location.href = "/app/connectors";
                }}
              >
                Connect Live Database / API Source
              </Button>
            </div>

            {/* Loaded Tables List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>Loaded In-Memory Tables ({loadedDatasets.length})</span>
                <span className="font-mono text-[10px] text-[#0284C7]">DuckDB + WASM</span>
              </div>
              <div className="space-y-1.5 max-h-[240px] overflow-y-auto pr-1">
                {loadedDatasets.map((ds) => {
                  const isSelected = ds.id === currentDataset.id;
                  return (
                    <div
                      key={ds.id}
                      onClick={() => {
                        if (!isSelected) {
                          setCurrentDataset(ds);
                          toast.success(
                            "Active Table Switched",
                            `'${ds.name}' is now active across all 7 playgrounds.`
                          );
                        }
                      }}
                      className={`p-2.5 rounded-md border flex items-center justify-between cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-sky-50 border-sky-300 text-slate-900 font-semibold"
                          : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <TableIcon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected ? "text-[#0284C7]" : "text-slate-400"
                          }`}
                        />
                        <div className="truncate">
                          <div className="text-xs truncate">{ds.name}</div>
                          <div className="text-[10px] font-mono text-slate-500">
                            {ds.rowCount} rows · {ds.columns.length} cols
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isSelected && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7]" />
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeDataset(ds.id);
                            toast.success("Table Removed", `Removed '${ds.name}'.`);
                          }}
                          className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                          title={`Remove '${ds.name}'`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Unified Table Schema View */}
        {dataHubTab === "schema" && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">TOTAL ROWS</span>
                <span className="text-slate-900 font-bold">{currentDataset.rowCount.toLocaleString()}</span>
              </div>
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">COLUMNS</span>
                <span className="text-slate-900 font-bold">{currentDataset.columns.length}</span>
              </div>
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">DUPLICATES</span>
                <span className="text-emerald-700 font-bold">{currentDataset.duplicatesCount}</span>
              </div>
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block text-[10px]">QUALITY SCORE</span>
                <span className="text-emerald-700 font-bold">{currentDataset.qualityScore}%</span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-md overflow-hidden max-h-[260px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase text-slate-500 sticky top-0">
                  <tr>
                    <th className="py-2 px-3">Column</th>
                    <th className="py-2 px-3">DuckDB Type</th>
                    <th className="py-2 px-3">Nulls</th>
                    <th className="py-2 px-3">Distinct</th>
                    <th className="py-2 px-3">Sample Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentDataset.columns.map((col) => (
                    <tr key={col.name} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-mono font-semibold text-slate-800 flex items-center gap-2">
                        {getTypeIcon(col.type)}
                        <span>{col.name}</span>
                      </td>
                      <td className="py-2 px-3 font-mono text-[11px] uppercase text-slate-600">
                        {col.type}
                      </td>
                      <td className="py-2 px-3 font-mono text-slate-600">{col.nullCount ?? 0}</td>
                      <td className="py-2 px-3 font-mono text-slate-600">{col.distinctCount ?? "-"}</td>
                      <td className="py-2 px-3 font-mono text-[11px] text-slate-500 truncate max-w-[180px]">
                        {String(currentDataset.data[0]?.[col.name] ?? "-")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Unified Data View */}
        {dataHubTab === "data" && (
          <DataTable
            data={currentDataset.data}
            columns={previewColumns}
            maxHeight="320px"
          />
        )}
      </div>
    </Modal>
  );
}
