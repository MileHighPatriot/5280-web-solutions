import Moved, { movedMeta } from "@/components/Moved";

/** A demo page lived here, for one of the old concept projects. */
export const metadata = movedMeta("/work/");

export default function OldDemo() {
  return <Moved to="/work/" label="Go to the Work page" />;
}
