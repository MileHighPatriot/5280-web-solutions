import GlassWord from "@/components/glass/GlassWord";

/** The grade a website report ends in, in glass. It climbs from F to A. `day` is for a bright room. */
export default function Grade({ className, day = false }: { className?: string; day?: boolean }) {
  return (
    <GlassWord text="A" climb={["F", "D", "C", "B"]} dark={!day} tip={9} className={`glass-grade ${className ?? ""}`} />
  );
}
