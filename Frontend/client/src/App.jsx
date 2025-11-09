import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";

// Pages
import HomePage from "@/pages/Home";
import LoginPage from "@/pages/Login";
import ChatPage from "@/pages/Chat";
import AboutConstitutionPage from "@/pages/AboutConstitution";
import DownloadConstitutionPage from "@/pages/DownloadConstitutionPage"; // ✅ New Page
import AboutUsPage from "@/pages/AboutUs";
import AboutProjectPage from "@/pages/AboutProject";
import NotFound from "@/pages/not-found";

// Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/about-constitution" component={AboutConstitutionPage} />
          {/* ✅ New route for the Constitution Download page */}
          <Route
            path="/about-constitution/download"
            component={DownloadConstitutionPage}
          />
          <Route path="/about-us" component={AboutUsPage} />
          <Route path="/about-project" component={AboutProjectPage} />
          <Route path="/chat">
            {() => (
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            )}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div data-theme={theme}>
          <Router />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
