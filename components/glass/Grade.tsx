import GlassWord from "@/components/glass/GlassWord";

/** The grade a website report ends in, in glass. It climbs from F to A. */
export default function Grade({ className }: { className?: string }) {
  return <GlassWord text="A" climb={["F", "D", "C", "B"]} dark tip={9} className={`glass-grade ${className ?? ""}`} />;
}
