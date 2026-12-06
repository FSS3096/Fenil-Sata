import { ReactNode, useCallback, useMemo, useState } from "react";
import { LensContext } from "./lensContext";
import { LensId, lenses, lensFromSearch } from "./lenses";

/** Holds the active lens and keeps ?for= in the address bar so the link can be shared as it is. */
export function LensProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<LensId>(() => lensFromSearch(window.location.search));

  const setLens = useCallback((next: LensId) => {
    setId(next);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("for", next);
      url.searchParams.delete("lens");
      window.history.replaceState(null, "", url);
    } catch {
      /* the address bar is optional */
    }
  }, []);

  const value = useMemo(() => ({ lens: lenses[id], setLens }), [id, setLens]);

  return <LensContext.Provider value={value}>{children}</LensContext.Provider>;
}
