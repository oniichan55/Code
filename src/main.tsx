import "./index.css";

import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";

import { enableMSW } from "./api/mocks/index.ts";
import { ThemeProvider } from "./provider/ThemeProvider";
import { Router } from "./router/router.tsx";

enableMSW().then(() => {
  createRoot(document.getElementById("root")!).render(
    <ThemeProvider>
      <Router />
      <ToastContainer position="bottom-right" className="w-full" />
    </ThemeProvider>,
  );
}); // Comente ou remova esta linha também
