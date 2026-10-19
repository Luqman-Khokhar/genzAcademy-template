import type { Metadata } from "next";
import { Suspense } from "react";
import { DiplomaPortal } from "@/components/diploma/DiplomaPortal";
import { DiplomaHeader } from "@/components/diploma/DiplomaHeader";
import { CompactFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Diploma portal",
  description: "View, print and verify a GenZ Academy diploma by student ID.",
};

export default function DiplomaPage() {
  return (
    <>
      <DiplomaHeader />
      <Suspense fallback={<div className="skeleton h-90" role="status" aria-label="Loading diploma portal" />}>
        <DiplomaPortal />
      </Suspense>
      <CompactFooter />
    </>
  );
}
