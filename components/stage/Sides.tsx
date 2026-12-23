/**
 * What makes a flat thing look solid when it turns: its outline again, a little further back each
 * time. Put it first inside something with the class `solid` (app/styles/stage.css), which sets how
 * deep it goes (--deep) and the color of its sides (--side).
 */
export default function Sides() {
  return (
    <span className="sides" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
