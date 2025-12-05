import { ThemeToggle } from "./ThemeToggle";
import logoImage from "@assets/logo-for-website-01_1764827011630.jpg";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-shrink-0">
          <img
            src={logoImage}
            alt="Aror University Logo"
            className="h-12 w-auto"
            data-testid="img-logo"
          />
        </div>

        <h1
          className="font-display text-xl md:text-2xl lg:text-3xl font-semibold text-center flex-1 truncate"
          data-testid="text-title"
        >
          Urdu Poetry Meter Assistant
        </h1>

        <div className="flex-shrink-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
