import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Scale, Menu, X, LogOut, MessageSquare } from "lucide-react";
import { authService } from "@/lib/auth";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAuthenticated = authService.isAuthenticated();
  const user = authService.getUser();

  const handleLogout = () => {
    authService.logout();
    setLocation("/");
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about-constitution", label: "Constitution" },
    { href: "/about-us", label: "About Us" },
    { href: "/about-project", label: "About Project" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 rounded-md px-3 py-2 -ml-3 transition-all duration-200 hover:scale-105 hover:bg-accent/20 active:scale-95" 
            data-testid="link-home-logo"
          >
            <Scale className="w-6 h-6 text-primary transition-transform duration-200 group-hover:rotate-12" />
            <span className="font-bold text-lg hover:text-primary transition-colors duration-200">AI Legal Advisor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:scale-105 hover:bg-accent/20 hover:text-primary ${
                  location === link.href
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground/80"
                }`}
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Button
                  variant="default"
                  size="default"
                  className="gap-2 transition-transform duration-200 hover:scale-105"
                  onClick={() => setLocation("/chat")}
                  data-testid="button-chat-nav"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  onClick={handleLogout}
                  className="gap-2 transition-transform duration-200 hover:scale-105 hover:bg-destructive/10 hover:text-destructive"
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </>
            ) : (
              <Button 
                variant="default" 
                size="default" 
                onClick={() => setLocation("/login")}
                className="transition-transform duration-200 hover:scale-105"
                data-testid="button-login-nav"
              >
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md transition-all duration-200 hover:bg-accent/20 hover:scale-110 active:scale-95"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t animate-fadeIn">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`block px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-accent/20 hover:translate-x-1 ${
                  location === link.href
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground/80"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 space-y-2">
              {isAuthenticated ? (
                <>
                  <Button
                    variant="default"
                    size="default"
                    className="w-full gap-2 transition-transform duration-200 hover:scale-105"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setLocation("/chat");
                    }}
                    data-testid="button-chat-mobile"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chat
                  </Button>
                  <Button
                    variant="outline"
                    size="default"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full gap-2 transition-transform duration-200 hover:scale-105 hover:bg-destructive/10 hover:text-destructive"
                    data-testid="button-logout-mobile"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <Button
                  variant="default"
                  size="default"
                  className="w-full transition-transform duration-200 hover:scale-105"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLocation("/login");
                  }}
                  data-testid="button-login-mobile"
                >
                  Login
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
