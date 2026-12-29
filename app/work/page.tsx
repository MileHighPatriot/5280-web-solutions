import type { Metadata } from "next";
import Depth from "@/components/work/Depth";
import Button from "@/components/ui/Button";
import Skyline from "@/components/work/Skyline";
import { trades } from "@/data/industries";
import { listedProjects } from "@/data/projects";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Work",
  description: listedProjects.length
    ? "Projects by 5280 Web Solutions for contractors and the trades on Colorado's Front Range."
    : `New projects by 5280 Web Solutions go here. Until then, see example websites for ${trades.length} building trades, or plan your own.`,
  path: "/work/",
});

const lede = listedProjects.every((project) => project.client)
  ? "Every one of these is a real client’s site. Open one for the story behind it, or try it live."
  : listedProjects.some((project) => project.client)
    ? "Client sites, plus concept projects that show the design, speed, and features we build into every site. Each concept is a fictional business, created as a portfolio piece."
    : "These concept projects show the design, speed, and features we build into every site. Each is a fictional business, created as a portfolio piece. Real client work is added here as it launches.";

export default function WorkPage() {
  if (listedProjects.length)
    return (
      <>
        <Skyline title="The work, up close." lede={lede} projects={listedProjects} />
        <Depth projects={listedProjects} />
      </>
    );
  return (
    <>
    <Skyline
      title="New work goes here."
      lede="We aren&rsquo;t showing any projects right now. When there&rsquo;s new work to show, it takes one of these spots."
      projects={[]}
    >
      <Button href="/industries/">See example sites</Button>
      <Button href="/blueprint/" variant="outline">
        Plan yours
      </Button>
      <Button href="/examples/" variant="outline">
        See service examples
      </Button>
    </Skyline>
    <Depth projects={[]} />
    </>
  );
}
