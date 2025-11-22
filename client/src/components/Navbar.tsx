import { Link } from "wouter";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Learning Path", href: "/learning-path" },
    { label: "Challenges", href: "/challenges" },
    { label: "My Courses", href: "/my-courses" },
    { label: "Achievements", href: "/achievements" },
    { label: "Buddy", href: "/buddy" },
    { label: "Lexicon", href: "/lexicon" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" data-testid="link-home">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2 -ml-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                <span className="text-2xl font-bold">MLera</span>
              </div>
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-1" data-testid="nav-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover-elevate active-elevate-2 rounded-md transition-colors"
                  data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="rounded-lg"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" data-testid="icon-moon" />
              ) : (
                <Sun className="h-5 w-5" data-testid="icon-sun" />
              )}
            </Button>
            <Avatar className="h-10 w-10" data-testid="avatar-user">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=MLera" alt="User avatar" />
              <AvatarFallback data-testid="avatar-fallback">ML</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </nav>
  );
}
