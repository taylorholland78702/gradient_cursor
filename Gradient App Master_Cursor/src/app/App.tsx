import { lazy, Suspense } from "react";

const InteractiveGradient = lazy(() =>
  import("./components/InteractiveGradient").then((m) => ({ default: m.InteractiveGradient }))
);

export default function App() {
  return (
    <div className="size-full flex items-center justify-center">
      <Suspense
        fallback={
          <div
            className="size-full min-h-[100dvh] bg-[#060e20] animate-pulse"
            aria-busy="true"
            aria-label="Loading"
          />
        }
      >
        <InteractiveGradient />
      </Suspense>
    </div>
  );
}
