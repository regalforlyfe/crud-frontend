import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import { GoogleReCaptchaProvider } from "@google-recaptcha/react";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <GoogleReCaptchaProvider
      type="v3"
      siteKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
      language="id"
    >
    </GoogleReCaptchaProvider> */}
    <App />
  </StrictMode>
);
