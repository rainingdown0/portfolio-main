// Animated underline: sweeps in from the left on hover, out to the right on
// unhover. The trick is switching transform-origin instantly (origin is not in
// the transition list) while scale-x animates — the switch is invisible because
// it happens at scale 0 (hover start) and at full width (unhover start).
export const underlineHover =
  "relative inline-block leading-none after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out group-hover:after:origin-left group-hover:after:scale-x-100";
