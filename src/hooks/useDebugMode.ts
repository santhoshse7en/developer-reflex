"use client";

import { useEffect, useState } from "react";

export function useDebugMode() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Reading window.location can't happen during SSR; doing this in lazy
    // useState init instead would make the client's first render diverge
    // from the server-rendered HTML and trigger a hydration mismatch.
    const params = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (params.get("debug") === "true") setEnabled(true);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "d") {
        setEnabled((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return enabled;
}
