import type { ServiceId } from "@/data/services";

/**
 * What the sample next to each service is, by the service's id (data/services.ts). They're all made up
 * to show the idea, and this is where each one says so.
 */
export const shown: Partial<Record<ServiceId, string>> = {
  estimators: "a made-up deck estimator, with made-up numbers and a stock photo",
  configurators: "a small example we made for this page",
  "case-studies": "a made-up project page, with a stock photo",
  "marketing-packages": "a made-up sales sheet, PDF case study, and post, each for a different made-up job, with stock photos",
  "lumber-comparison": "a made-up comparison, with made-up suppliers and prices",
  automation: "one example of a task",
  "custom-software": "a made-up job board",
};
