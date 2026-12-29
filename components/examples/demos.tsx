import type { ComponentType } from "react";
import FenceEstimator from "@/components/examples/FenceEstimator";
import { CaseStudy, LogoAndPrint, Marketing, ProjectVideo } from "@/components/examples/finished";
import { Automation, Lumber, Software } from "@/components/examples/office";
import PavilionDesigner from "@/components/examples/PavilionDesigner";
import { Care, Google, NewWebsite, Redesign } from "@/components/examples/websites";

/** What each example page shows, by its slug (data/examples.ts). */
export const demos: Record<string, ComponentType> = {
  "new-website": NewWebsite,
  "website-redesign": Redesign,
  "website-care": Care,
  "google-setup": Google,
  "fence-estimator": FenceEstimator,
  "pavilion-designer": PavilionDesigner,
  "project-case-study": CaseStudy,
  "marketing-package": Marketing,
  "lumber-comparison": Lumber,
  "invoice-automation": Automation,
  "job-board": Software,
  "logo-and-print": LogoAndPrint,
  "project-video": ProjectVideo,
};
