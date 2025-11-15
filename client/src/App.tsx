import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import MartialArts from "@/pages/MartialArts";
import Membership from "@/pages/Membership";
import Timetable from "@/pages/Timetable";
import Instructors from "@/pages/Instructors";
import Account from "@/pages/Account";
import Community from "@/pages/Community";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/martial-arts" component={MartialArts} />
      <Route path="/membership" component={Membership} />
      <Route path="/timetable" component={Timetable} />
      <Route path="/instructors" component={Instructors} />
      <Route path="/account" component={Account} />
      <Route path="/community" component={Community} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
