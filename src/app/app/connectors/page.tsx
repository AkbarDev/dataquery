"use client";

import React from "react";
import { AppNav } from "@/components/layout/AppNav";
import ConnectorsPage from "@/app/connectors/page";

export default function WorkspaceConnectorsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-slate-900">
      <AppNav />
      <div className="flex-1">
        <ConnectorsPage />
      </div>
    </div>
  );
}
