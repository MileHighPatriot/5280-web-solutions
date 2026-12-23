/** A nav item in the bar along the top. The page you're on is underlined. */
export function navItem(active: boolean) {
  return `relative flex items-center gap-1.5 px-3 text-[1rem] font-medium whitespace-nowrap after:absolute after:inset-x-3 after:bottom-[calc(50%-1.05rem)] after:h-[3px] after:rounded-full after:bg-accent hover:after:block ${
    active ? "after:block" : "after:hidden"
  }`;
}
