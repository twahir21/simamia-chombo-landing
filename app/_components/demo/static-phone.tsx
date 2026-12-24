"use client";

import { PhoneFrame } from "./phone";
import { AppHeader, CurrentScreen, TabBar } from "./screens";
import { initialState, type DemoStart } from "./state";

const nothing = () => {};

/** One still screen of the app, for illustrations. Not interactive and hidden from screen readers. */
export function StaticPhone({ start, className }: { start?: DemoStart; className?: string }) {
  const state = initialState(start);
  return (
    <div inert aria-hidden="true" className={className}>
      <PhoneFrame>
        <AppHeader />
        <div className="min-h-0 flex-1 overflow-hidden">
          <CurrentScreen state={state} dispatch={nothing} />
        </div>
        <TabBar tab={state.tab} />
      </PhoneFrame>
    </div>
  );
}
