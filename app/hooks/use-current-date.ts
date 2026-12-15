"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

function subscribe(callback: () => void) {
  const intervalId = window.setInterval(callback, 60_000);
  return () => window.clearInterval(intervalId);
}

function getCurrentDate() {
  return formatter.format(new Date());
}

function getServerDate() {
  return "";
}

export function useCurrentDate() {
  return useSyncExternalStore(subscribe, getCurrentDate, getServerDate);
}
