import { createContext, useContext } from "react";
import { DEFAULT_LENS, Lens, LensId, lenses } from "./lenses";

export type LensContextValue = {
  lens: Lens;
  setLens: (id: LensId) => void;
};

export const LensContext = createContext<LensContextValue>({
  lens: lenses[DEFAULT_LENS],
  setLens: () => {}
});

export function useLens() {
  return useContext(LensContext);
}
