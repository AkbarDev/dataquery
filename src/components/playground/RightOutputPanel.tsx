"use client";

import React from "react";
import { OutputResultsCanvas } from "./OutputResultsCanvas";

export function RightOutputPanel() {
  return (
    <div className="h-full w-full flex flex-col bg-[#F4F6F9] text-slate-900 overflow-hidden border-l border-slate-200">
      <OutputResultsCanvas />
    </div>
  );
}
