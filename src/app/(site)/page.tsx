import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PauseOffscreen } from "@/components/ui/PauseOffscreen";
import { Hero } from "@/components/home/Hero";
import { CoursesSection } from "@/components/home/CoursesSection";
import { About } from "@/components/home/About";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { PortalSection } from "@/components/home/PortalSection";
import { Location } from "@/components/home/Location";
import { CourseGridSkeleton } from "@/components/courses/CourseGridSkeleton";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Suspense fallback={<CourseGridSkeleton className="mx-auto max-w-310 px-6 pt-30 pb-10" />}>
          <CoursesSection />
        </Suspense>
        <About />
        <FacilitiesSection />
        <PortalSection />
        <Location />
      </main>
      <SiteFooter />
      <PauseOffscreen />
    </>
  );
}
