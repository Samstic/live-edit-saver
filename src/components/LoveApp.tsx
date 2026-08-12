import { Suspense, lazy, useEffect, useState } from "react";

// The romantic experience uses browser-only APIs (audio, confetti, canvas),
// so it is loaded only after hydration.
const RomanticApp = lazy(() =>
  import("./RomanticApp").then((m) => ({ default: m.RomanticApp })),
);

function Loader() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#120a0f] text-pink-200">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-pink-500/40 border-t-amber-300 animate-spin" />
        <p className="text-xs tracking-wide">Loading your love letter…</p>
      </div>
    </div>
  );
}

export function LoveApp() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <Loader />;

  return (
    <Suspense fallback={<Loader />}>
      <RomanticApp />
    </Suspense>
  );
}
