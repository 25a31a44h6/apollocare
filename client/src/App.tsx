import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import HomePage from "./pages/HomePage";
import Doctors from "./pages/Doctors";
import AppointmentPage from "./pages/Appointment";
import { ReportsPage, PaymentsPage, LoginPage, RegisterPage } from "./pages/OtherPages";
import { AdminLoginPage, AdminPanelPage } from "./pages/Admin";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={HomePage} />
      <Route path={"/doctors"} component={Doctors} />
      <Route path={"/appointment"} component={AppointmentPage} />
      <Route path={"/reports"} component={ReportsPage} />
      <Route path={"/payments"} component={PaymentsPage} />
      <Route path={"/login"} component={LoginPage} />
      <Route path={"/register"} component={RegisterPage} />
      <Route path={"/admin/login"} component={AdminLoginPage} />
      <Route path={"/admin"} component={AdminPanelPage} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
