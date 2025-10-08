import { ThemeProvider } from "@/components/theme-provider";
import { AppRoutes } from "./routes/routes.tsx";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";
import { Toaster } from "./components/ui/toaster.tsx";
import * as Sentry from "@sentry/react"
import '@/i18n.ts'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

Sentry.init({
  dsn: "https://a87d1890b11f6217db961ff974e5e4bf@o4509035017469952.ingest.us.sentry.io/4509202295226368",
  sendDefaultPii: true,
  integrations: [
    Sentry.replayIntegration()
  ],
  environment: import.meta.env.ENVIRONMENT,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
})

const queryClient = new QueryClient()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AppRoutes />
      <Toaster />
    </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>
);
