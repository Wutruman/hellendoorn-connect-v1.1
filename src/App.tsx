import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Gemeente from "./pages/Gemeente";
import Prikbord from "./pages/Prikbord";
import Sport from "./pages/Sport";
import Hobby from "./pages/Hobby";
import Evenementen from "./pages/Evenementen";
import Bedrijven from "./pages/Bedrijven";
import Search from "./pages/Search";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/gemeente" element={<Gemeente />} />
          <Route path="/prikbord" element={<Prikbord />} />
          <Route path="/sport" element={<Sport />} />
          <Route path="/hobby" element={<Hobby />} />
          <Route path="/evenementen" element={<Evenementen />} />
          <Route path="/bedrijven" element={<Bedrijven />} />
          <Route path="/search" element={<Search />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
