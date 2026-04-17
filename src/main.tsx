import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import { Toaster } from "@/components/ui/sonner";
import '@/index.css'
import { HomePage } from '@/pages/HomePage'
import { GeneratorStudio } from '@/pages/GeneratorStudio'
import { MarketplacePage } from '@/pages/MarketplacePage'
import { LibraryPage } from '@/pages/LibraryPage'
import { WorkbenchPage } from '@/pages/WorkbenchPage'
import { TermsPage } from '@/pages/TermsPage'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/studio",
    element: <GeneratorStudio />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/marketplace",
    element: <MarketplacePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/library",
    element: <LibraryPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/workbench",
    element: <WorkbenchPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/terms",
    element: <TermsPage />,
    errorElement: <RouteErrorBoundary />,
  },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
        <Toaster position="bottom-right" richColors theme="dark" />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)