import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import leads from "./api/leads.js";

/* Runs the Vercel function in development so the forms can be tested locally. */
const devApi = {
  name: "dev-api",
  configureServer: (server) => {
    server.middlewares.use("/api/leads", (req, res) => leads(req, res));
  },
};

export default defineConfig(({ mode }) => {
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), ["RESEND_", "LEADS_"]))) {
    process.env[key] ??= value;
  }
  return {
    plugins: [react(), devApi],
    server: { port: Number(process.env.PORT) || 5178, host: true },
  };
});
