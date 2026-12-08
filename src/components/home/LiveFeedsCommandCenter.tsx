"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AllFeedsResponse, LiveFeedBundle, LiveFeedId } from "@/lib/liveFeeds";
import { useAppStore } from "@/lib/store/useAppStore";
import { KPICard } from "@/components/ui/KPICard";
import { ChartCard } from "@/components/ui/ChartCard";
import { DataTable, ColumnDef } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
} from "recharts";
import {
  Database,
  RefreshCw,
  Sparkles,
  Play,
  Clock,
  TrendingUp,
  Coins,
  CloudSun,
  Globe,
  Code2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

type RefreshIntervalOption = "60000" | "300000" | "900000" | "3600000" | "86400000";

export function LiveFeedsCommandCenter() {
  const router = useRouter();
  const { ingestLiveFeeds } = useAppStore();

  const [feedsData, setFeedsData] = useState<AllFeedsResponse | null>(null);
  const [selectedFeedId, setSelectedFeedId] = useState<LiveFeedId>("crypto");
  const [intervalMs, setIntervalMs] = useState<RefreshIntervalOption>("300000");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [showSqlFor, setShowSqlFor] = useState<Record<string, boolean>>({});
  const [syncCount, setSyncCount] = useState<number>(0);

  const loadFeeds = useCallback(async (manual = false) => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/feeds?source=all", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as AllFeedsResponse;
        setFeedsData(json);
        setSyncCount((c) => c + 1);
        if (manual) {
          toast.success(
            "DuckDB Live Feeds Synced",
            `Ingested ${json.feeds.length} API tables into '${json.databaseName}'.`
          );
        }
      }
    } catch {
      if (manual) {
        toast.error("Feed Sync Warning", "Could not reach one or more upstream APIs.");
      }
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  // Initial load + interval polling
  useEffect(() => {
    let cancelled = false;
    const fetchInitial = async () => {
      try {
        const res = await fetch("/api/feeds?source=all", { cache: "no-store" });
        if (res.ok && !cancelled) {
          const json = (await res.json()) as AllFeedsResponse;
          setFeedsData(json);
          setSyncCount((c) => c + 1);
        }
      } catch {
        // Silent initial retry fallback
      }
    };
    void fetchInitial();

    const ms = Number(intervalMs);
    const timer = setInterval(() => {
      void loadFeeds(false);
    }, ms);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [intervalMs, loadFeeds]);

  const feeds = feedsData?.feeds || [];
  const activeFeed: LiveFeedBundle | undefined =
    feeds.find((f) => f.id === selectedFeedId) || feeds[0];

  const handleOpenInPlayground = (focusId?: string) => {
    if (feeds.length === 0) return;
    const allDatasets = feeds.map((f) => f.dataset);
    ingestLiveFeeds(allDatasets, focusId);
    toast.success(
      "DuckDB Database Loaded",
      `Synced all 4 live tables into 'dataquery_live' in Playground.`
    );
    router.push("/app/playground?tab=sql");
  };

  const feedIcons: Record<LiveFeedId, React.ReactNode> = {
    fx: <TrendingUp className="w-4 h-4 text-[#0284C7]" />,
    crypto: <Coins className="w-4 h-4 text-amber-600" />,
    weather: <CloudSun className="w-4 h-4 text-emerald-600" />,
    macro: <Globe className="w-4 h-4 text-indigo-600" />,
  };

  const activeTableColumns: ColumnDef<Record<string, unknown>>[] = activeFeed
    ? activeFeed.dataset.columns
        .filter((c) => c.name !== "ingested_at")
        .map((c) => ({
          key: c.name,
          header: c.name,
          align: c.type === "number" ? "right" : "left",
        }))
    : [];

  return (
    <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto w-full">
      <div className="space-y-6">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-[#0284C7]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Multi-API Ingestion → DuckDB SQL (`dataquery_live`)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Real-Time Analytics &amp; Daily Data Feeds
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Live data ingested from 4 keyless public APIs (ECB Forex, CoinLore Crypto, Open-Meteo Weather, World Bank Macro) into structured DuckDB SQL tables with real-time insights.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              isLoading={isRefreshing}
              onClick={() => loadFeeds(true)}
              leftIcon={<RefreshCw className="w-3.5 h-3.5 text-[#0284C7]" />}
            >
              Refresh Feeds
            </Button>
            <Button
              variant="glow"
              size="sm"
              onClick={() => handleOpenInPlayground(activeFeed?.dataset.id)}
              leftIcon={<Database className="w-3.5 h-3.5" />}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Query All 4 Tables in DuckDB
            </Button>
          </div>
        </div>

        {/* 1. Top Telemetry & Interval Control Ribbon */}
        <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          {/* 4 Live Feed Status Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {feeds.map((feed) => {
              const isSelected = feed.id === (activeFeed?.id || "crypto");
              return (
                <button
                  key={feed.id}
                  onClick={() => setSelectedFeedId(feed.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-sky-50 border-[#0284C7] text-slate-900 font-semibold shadow-2xs"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{feed.tableName}</span>
                  <span className="text-[10px] font-mono text-slate-500">
                    ({feed.dataset.rowCount})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interval Selector & Last Synced Telemetry */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-500 font-mono text-[11px]">Poll Interval:</span>
              <select
                value={intervalMs}
                onChange={(e) => setIntervalMs(e.target.value as RefreshIntervalOption)}
                className="bg-slate-50 border border-slate-300 rounded-md px-2 py-1 text-xs text-slate-900 font-mono focus:outline-none focus:border-[#0284C7]"
              >
                <option value="60000">Every 1 min</option>
                <option value="300000">Every 5 min</option>
                <option value="900000">Every 15 min</option>
                <option value="3600000">Hourly</option>
                <option value="86400000">Daily (24h)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {feedsData?.syncedAt
                  ? `Synced ${new Date(feedsData.syncedAt).toLocaleTimeString()} (#${syncCount})`
                  : "Syncing..."}
              </span>
            </div>
          </div>
        </div>

        {/* 2. 4-Card Cross-Feed KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {feeds.map((feed) => (
            <KPICard
              key={feed.id}
              title={`${feed.kpi.label} · ${feed.provider}`}
              value={feed.kpi.value}
              change={feed.kpi.change}
              changePeriod={feed.kpi.subtitle}
              icon={feedIcons[feed.id]}
            />
          ))}
        </div>

        {/* 3. 2x2 BI Visual Charts Grid (All 4 API Feeds) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {feeds.map((feed) => {
            const isSqlOpen = Boolean(showSqlFor[feed.id]);
            const chartRows =
              feed.id === "crypto"
                ? feed.dataset.data.slice(0, 8)
                : feed.id === "weather"
                ? feed.dataset.data.slice(0, 4)
                : feed.id === "macro"
                ? feed.dataset.data.slice(0, 5)
                : feed.dataset.data;

            const xKey =
              feed.id === "fx"
                ? "target_currency"
                : feed.id === "crypto"
                ? "symbol"
                : feed.id === "weather"
                ? "city"
                : "country_code";

            const yKey =
              feed.id === "fx"
                ? "exchange_rate"
                : feed.id === "crypto"
                ? "market_cap_b"
                : feed.id === "weather"
                ? "temp_max_c"
                : "gdp_trillion_usd";

            const barColor =
              feed.id === "fx"
                ? "#0284C7"
                : feed.id === "crypto"
                ? "#D97706"
                : feed.id === "weather"
                ? "#059669"
                : "#4F46E5";

            return (
              <ChartCard
                key={feed.id}
                title={feed.title}
                subtitle={`DuckDB Table: ${feedsData?.databaseName || "dataquery_live"}.${feed.tableName} · ${feed.refreshSchedule}`}
                className="flex flex-col"
              >
                <div className="w-full space-y-3">
                  {/* Toolbar inside ChartCard */}
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 text-xs">
                    <Badge variant="outline" size="sm">
                      {feed.provider}
                    </Badge>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setShowSqlFor((prev) => ({ ...prev, [feed.id]: !prev[feed.id] }))
                        }
                        className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-[10px] flex items-center gap-1 cursor-pointer"
                      >
                        <Code2 className="w-3 h-3 text-[#0284C7]" />
                        <span>{isSqlOpen ? "Show Chart" : "Inspect DuckDB SQL"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenInPlayground(feed.dataset.id)}
                        className="px-2 py-1 rounded bg-sky-50 hover:bg-sky-100 text-[#0284C7] border border-sky-200 font-semibold text-[10px] flex items-center gap-1 cursor-pointer"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>Playground</span>
                      </button>
                    </div>
                  </div>

                  {isSqlOpen ? (
                    <div className="space-y-2 text-left">
                      <pre className="p-2.5 rounded-md bg-slate-900 text-sky-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
                        {feed.sqlSchema}
                      </pre>
                      <pre className="p-2.5 rounded-md bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
                        {feed.analyticalSql}
                      </pre>
                    </div>
                  ) : (
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        {feed.id === "weather" ? (
                          <AreaChart data={chartRows} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                            <XAxis dataKey={xKey} stroke="#64748b" fontSize={11} tickLine={false} />
                            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                            <RechartsTooltip
                              contentStyle={{
                                backgroundColor: "#ffffff",
                                borderColor: "#e2e8f0",
                                borderRadius: "8px",
                                fontSize: "12px",
                              }}
                            />
                            <Area
                              type="monotone"
                              dataKey={yKey}
                              stroke={barColor}
                              fill={barColor}
                              fillOpacity={0.18}
                            />
                          </AreaChart>
                        ) : (
                          <BarChart data={chartRows} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                            <XAxis dataKey={xKey} stroke="#64748b" fontSize={11} tickLine={false} />
                            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                            <RechartsTooltip
                              contentStyle={{
                                backgroundColor: "#ffffff",
                                borderColor: "#e2e8f0",
                                borderRadius: "8px",
                                fontSize: "12px",
                              }}
                            />
                            <Bar dataKey={yKey} fill={barColor} radius={[4, 4, 0, 0]} />
                          </BarChart>
                        )}
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </ChartCard>
            );
          })}
        </div>

        {/* 4. Real-Time AI Insights + Live DuckDB Table Preview */}
        {activeFeed && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Real-Time AI Insights across all 4 feeds */}
            <div className="p-5 rounded-lg bg-white border border-slate-200 border-t-2 border-t-amber-500 shadow-2xs space-y-3 text-left">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Real-Time Multi-Feed AI Insights</span>
                </div>
                <Badge variant="info" size="sm">Live</Badge>
              </div>
              <div className="space-y-2.5 text-xs">
                {feeds.map((f) => (
                  <div
                    key={f.id}
                    className={`p-2.5 rounded-md border ${
                      f.id === activeFeed.id
                        ? "bg-sky-50/70 border-sky-200"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold text-[#0284C7] uppercase mb-0.5">
                      {f.tableName}
                    </div>
                    <p className="text-slate-700 leading-relaxed text-[11px]">{f.aiInsight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Live DuckDB SQL Table Explorer */}
            <div className="lg:col-span-2 p-5 rounded-lg bg-white border border-slate-200 shadow-2xs space-y-3 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-mono">
                    SELECT * FROM dataquery_live.{activeFeed.tableName}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Showing {activeFeed.dataset.rowCount} live rows · {activeFeed.dataset.columns.length} columns · 100% Quality
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="xs"
                  onClick={() => handleOpenInPlayground(activeFeed.dataset.id)}
                  leftIcon={<Play className="w-3 h-3 fill-current" />}
                >
                  Analyze {activeFeed.tableName} in Playground
                </Button>
              </div>

              <DataTable
                data={activeFeed.dataset.data}
                columns={activeTableColumns}
                maxHeight="280px"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
