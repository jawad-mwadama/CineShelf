import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.tsx";
import SideRays from "../@/components/SideRays";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* siderays */}
      <div className="overflow-hidden bg-zinc-950">
        <SideRays
          rayColor1="#f97316"
          rayColor2="#8b9cff"
          origin="top-left"
          speed={2.5}
          intensity={2}
          spread={2.4}
          density={5}
          followMouse
          blend={0.6}
          sharpness={0.5}
          tilt={0}
          falloff={1.2}
          glow={1}
          saturation={1}
          dust={0}
          mouseInfluence={0.5}
          intro
          lightMode={false}
          opacity={50}
          style={{ position: "fixed", inset: 0 }}
          className="z-1"
        />
        <App />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);
