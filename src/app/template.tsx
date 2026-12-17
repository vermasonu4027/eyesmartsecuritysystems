import { ViewTransition } from "react";

/**
 * Templates remount on every navigation, so this <ViewTransition> runs its enter/exit
 * crossfade on route changes (150ms, see globals.css). Browsers without View Transitions
 * simply switch pages instantly; reduced-motion users get no animation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition>{children}</ViewTransition>;
}
