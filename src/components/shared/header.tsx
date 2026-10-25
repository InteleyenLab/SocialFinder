"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, useRef, useEffect } from "react";
import {
  Search, Menu, X, Sun, Moon, LogOut, LayoutDashboard, Shield,
  ChevronDown, Home, CreditCard, Trophy, TrendingUp, Gem, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/explorar", label: "Explorar", icon: Search },
  { href: "/premios", label: "Premios", icon: Trophy },
  { href: "/cofre", label: "COFRE", icon: CreditCard, highlight: true },
  { href: "/planes", label: "Planes", icon: Gem },
  { href: "/invertir", label: "Invertir", icon: TrendingUp },
  { href: "/nosotros", label: "Nosotros", icon: Info },
];

const emptySubscribe = () => () => {};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  // Track client-side mounting without useEffect
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { user, isLoggedIn, logout } = useAppStore();
  const { theme, setTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl hero-gradient flex items-center justify-center shadow-md shadow-sf-blue/20 group-hover:shadow-lg group-hover:shadow-sf-blue/30 transition-shadow duration-300">
              <span className="text-white font-extrabold text-sm tracking-tight">SF</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-tight">
                SOCIAL <span className="text-sf-blue">FINDER</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-8">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    active
                      ? link.highlight
                        ? "text-sf-teal bg-teal-50 dark:bg-teal-950/30"
                        : "text-sf-blue bg-blue-50 dark:bg-blue-950/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent",
                    link.highlight && !active && "text-sf-teal/80 hover:text-sf-teal"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    {link.label}
                    {link.highlight && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-sf-teal animate-pulse" />
                    )}
                  </span>
                  {active && (
                    <span
                      className={cn(
                        "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full w-6",
                        link.highlight ? "bg-sf-teal" : "bg-sf-blue"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Functional Search Bar */}
            <div className="hidden sm:flex items-center relative">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const q = headerSearch.trim();
                  if (q) {
                    router.push(`/explorar?q=${encodeURIComponent(q)}`);
                  } else {
                    router.push('/explorar');
                  }
                  setHeaderSearch('');
                }}
                className="flex items-center"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Buscar negocios..."
                    value={headerSearch}
                    onChange={(e) => setHeaderSearch(e.target.value)}
                    className="h-9 w-48 md:w-64 rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sf-blue/30 focus:border-sf-blue/50 transition-all duration-200"
                  />
                </div>
              </form>
            </div>

            {/* Theme Toggle */}
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="shrink-0 hover:bg-accent transition-colors"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Cambiar tema</span>
              </Button>
            )}

            {/* User Menu */}
            {isLoggedIn && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 hover:border-sf-blue/30 transition-colors">
                    <div className="w-6 h-6 rounded-full hero-gradient flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="hidden md:inline max-w-24 truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDown className="h-3 w-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="gap-2 cursor-pointer">
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/explorar" className="gap-2 cursor-pointer">
                      <Search className="h-4 w-4" /> Explorar negocios
                    </Link>
                  </DropdownMenuItem>
                  {user.role === 'admin' && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin-demo" className="gap-2 cursor-pointer">
                          <Shield className="h-4 w-4" /> Admin Demo
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="gap-2 text-red-600 cursor-pointer focus:text-red-600">
                    <LogOut className="h-4 w-4" /> Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="hover:bg-accent">
                    Ingresar
                  </Button>
                </Link>
                <Link href="/registro">
                  <Button
                    size="sm"
                    className="bg-sf-blue hover:bg-sf-blue/90 shadow-sm shadow-sf-blue/20 transition-all"
                  >
                    Registrarse
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden shrink-0"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav Panel */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border/60 py-3 space-y-1 animate-in slide-in-from-top-2 duration-200">
            {/* Mobile Search */}
            <Link
              href="/explorar"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              <Search className="h-4 w-4" />
              Explorar negocios
            </Link>

            <div className="h-px bg-border/60 my-1" />

            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? link.highlight
                        ? "text-sf-teal bg-teal-50 dark:bg-teal-950/30"
                        : "text-sf-blue bg-blue-50 dark:bg-blue-950/30"
                      : link.highlight
                        ? "text-sf-teal/80 hover:text-sf-teal hover:bg-teal-50/50 dark:hover:bg-teal-950/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                  {link.highlight && (
                    <span className="ml-auto inline-block w-2 h-2 rounded-full bg-sf-teal animate-pulse" />
                  )}
                </Link>
              );
            })}

            <div className="h-px bg-border/60 my-1" />

            {isLoggedIn && user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                {user.role === 'admin' && (
                  <Link
                    href="/admin-demo"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                  >
                    <Shield className="h-4 w-4" />
                    Admin Demo
                  </Link>
                )}
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Cerrar sesión
                </button>
              </>
            ) : (
              <div className="flex gap-2 px-3 pt-1">
                <Link href="/login" onClick={() => setMobileOpen(false)} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">Ingresar</Button>
                </Link>
                <Link href="/registro" onClick={() => setMobileOpen(false)} className="flex-1">
                  <Button size="sm" className="w-full bg-sf-blue hover:bg-sf-blue/90">Registrarse</Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
