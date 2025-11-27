import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Sidebar, MobileHeader } from "@/components/layout/Sidebar";
import Dashboard from "@/pages/dashboard";
import UsersPage from "@/pages/users";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/users" component={UsersPage} />
      <Route path="/settings" component={() => <div className="p-6"><h1 className="text-2xl font-bold">Settings Placeholder</h1></div>} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex min-h-screen w-full flex-col md:flex-row bg-muted/10">
          <Sidebar className="w-64 shrink-0" />
          <div className="flex flex-col flex-1">
            <MobileHeader />
            <main className="flex-1 p-4 md:p-6 overflow-y-auto">
              <Router />
            </main>
          </div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
