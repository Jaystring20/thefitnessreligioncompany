import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import Challenge from "./pages/Challenge";
import About from "./pages/About";
import AboutFitnessReligion from "./pages/AboutFitnessReligion";
import Sponsors from "./pages/Sponsors";
import Leaderboard from "./pages/Leaderboard";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import CommunityHub from "./pages/CommunityHub";
import CommunityHubDetail from "./pages/CommunityHubDetail";
import Auth from "./pages/Auth";
import Events from "./pages/Events";
import BritMiniMarathon from "./pages/BritMiniMarathon";
import FitnessOpenDay from "./pages/FitnessOpenDay";
import FREEMiniSeries from "./pages/FREEMiniSeries";
import NotFound from "./pages/NotFound";
import ProjectReport from "./pages/ProjectReport";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRegistrations from "./pages/admin/AdminRegistrations";
import AdminHubs from "./pages/admin/AdminHubs";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminContacts from "./pages/admin/AdminContacts";
import AdminContent from "./pages/admin/AdminContent";
import AdminLogin from "./pages/AdminLogin";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/events" element={<Layout><Events /></Layout>} />
          <Route path="/events/brit-mini-marathon" element={<Layout><BritMiniMarathon /></Layout>} />
          <Route path="/events/fitness-open-day" element={<Layout><FitnessOpenDay /></Layout>} />
          <Route path="/events/free-mini-series" element={<Layout><FREEMiniSeries /></Layout>} />
          <Route path="/challenge" element={<Layout><Challenge /></Layout>} />
          <Route path="/about" element={<Layout><AboutFitnessReligion /></Layout>} />
          <Route path="/about-moove" element={<Layout><About /></Layout>} />
          <Route path="/sponsors" element={<Layout><Sponsors /></Layout>} />
          <Route path="/leaderboard" element={<Layout><Leaderboard /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
          <Route path="/community" element={<Layout><CommunityHub /></Layout>} />
          <Route path="/community/:slug" element={<Layout><CommunityHubDetail /></Layout>} />
          <Route path="/auth" element={<Layout><Auth /></Layout>} />
          <Route path="/admin-login" element={<Layout><AdminLogin /></Layout>} />
          <Route path="/admin" element={<Layout><AdminDashboard /></Layout>} />
          <Route path="/admin/registrations" element={<Layout><AdminRegistrations /></Layout>} />
          <Route path="/admin/hubs" element={<Layout><AdminHubs /></Layout>} />
          <Route path="/admin/users" element={<Layout><AdminUsers /></Layout>} />
          <Route path="/admin/contacts" element={<Layout><AdminContacts /></Layout>} />
          <Route path="/admin/content" element={<Layout><AdminContent /></Layout>} />
          <Route path="/project-report" element={<Layout><ProjectReport /></Layout>} />
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
