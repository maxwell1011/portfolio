"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/content/site";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timezone,
  hour: "2-digit",
  minute: "2-digit",
});

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};
const snapshot = () => fmt.format(new Date());
const serverSnapshot = () => "--:--";

/** Live clock in Ghana (UTC+0), so overseas clients see the overlap. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return <span className={className}>{time} in Ghana · UTC+0</span>;
}
