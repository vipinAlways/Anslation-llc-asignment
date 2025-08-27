import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import Loader from "./components/Loader.tsx";

const LazyComponent = lazy(() => import("./App.tsx"));
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense
      fallback={
        <div className="h-screen w-full text-xl flex items-center justify-center   text-black">
          <Loader />
        </div>
      }
    >
      <LazyComponent />
      <footer className="bg-black text-white min-h-20">
        <Loader />
      </footer>
    </Suspense>
  </StrictMode>
);
