"use client";

import React from "react";
import { PublicNav } from "@/components/layout/PublicNav";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { CareerMatrixSection } from "@/components/home/CareerMatrixSection";

export default function EcosystemPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-slate-900 font-sans">
      <PublicNav />
      <main className="flex-1">
        <CareerMatrixSection />
      </main>
      <PublicFooter />
    </div>
  );
}
