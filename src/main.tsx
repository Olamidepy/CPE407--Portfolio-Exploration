import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App";

// A password recovery link from Supabase lands as "#access_token=...&type=recovery", which the
// hash router cannot read. Keep the tokens for the admin panel and open its Account page.
if (/^#access_token=.*type=recovery/.test(window.location.hash)) {
  sessionStorage.setItem("adesoba-recovery", window.location.hash.slice(1));
  window.location.replace(`${window.location.pathname}#/admin/account`);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
