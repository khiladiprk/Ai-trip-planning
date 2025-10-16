import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/components/contexts/ThemeContext';
import { AuthProvider } from '@/components/contexts/AuthContext';
import { TripProvider } from '@/components/contexts/TripContext';
import Index from '@/components/pages/Index';
import Auth from '@/components/pages/Auth';
import Dashboard from '@/components/pages/Dashboard';
import ItineraryGenerator from '@/components/pages/ItineraryGenerator';
import BudgetPlanner from '@/components/pages/BudgetPlanner';
import BookTravel from '@/components/pages/BookTravel';
import CurrencyConverter from '@/components/pages/CurrencyConverter';
import Recommendations from '@/components/Recommendations';
import NotFound from '@/components/pages/NotFound';
import Settings from '@/components/pages/Settings';
import Contact from '@/components/pages/Contact';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <AuthProvider>
          <TripProvider>
            <Toaster />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/itinerary" element={<ItineraryGenerator />} />
                <Route path="/budget" element={<BudgetPlanner />} />
                <Route path="/book" element={<BookTravel />} />
                <Route path="/currency" element={<CurrencyConverter />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TripProvider>
        </AuthProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;