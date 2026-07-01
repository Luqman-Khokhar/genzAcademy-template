"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store/store";

/**
 * Created at module scope rather than during render: Redux seeds its init action with
 * Math.random(), which Cache Components rejects inside a prerendered render pass.
 * The store only holds UI state (toasts, sidebar) that is never written on the server,
 * so sharing the server-side instance between requests leaks nothing.
 */
const store = makeStore();

export function StoreProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
