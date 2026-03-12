import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/Home";
import NameInput from "./pages/NameInput";
import Dashboard from "./pages/Dashboard";
import DiscoverMyself from "./pages/DiscoverMyself";
import QuizResults from "./pages/QuizResults";
import RealityCheck from "./pages/RealityCheck";
import SkillGapResults from "./pages/SkillGapResults";
import CareerMentor from "./pages/CareerMentor";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/start" element={<NameInput />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/discover" element={<DiscoverMyself />} />
          <Route path="/discover/results" element={<QuizResults />} />
          <Route path="/reality-check" element={<RealityCheck />} />
          <Route path="/reality-check/results" element={<SkillGapResults />} />
          <Route path="/mentor" element={<CareerMentor />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
