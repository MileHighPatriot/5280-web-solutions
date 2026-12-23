import type { Metadata } from "next";
import Skyline from "@/components/work/Skyline";
import { listedProjects } from "@/data/projects";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Work",
  description:
    "Website projects by 5280 Web Solutions: fast, phone-first sites built to win local customers for Front Range small businesses.",
  path: "/work/",
});

const lede = listedProjects.some((project) => project.client)
  ? "Client sites, plus concept projects that show the design, speed, and features we build into every site. Each concept is a fictional business, created as a portfolio piece."
  : "These concept projects show the design, speed, and features we build into every site. Each is a fictional business, created as a portfolio piece. Real client work is added here as it launches.";

export default function WorkPage() {
  return <Skyline title="The work, up close." lede={lede} projects={listedProjects} />;
}
