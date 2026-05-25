"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, CreditCard, LayoutDashboard, User } from "lucide-react";
import { useAppStore } from "@/stores/app-store";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: Home, color: "text-sf-blue" },
  { href: "/buscar", label: "Buscar", icon: Search, color: "text-sf-blue" },
  { href: "/cofre", label: "COFRE", icon: CreditCard, color: "text-sf-teal", highlight: true },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, color: "text-sf-blue" },
  { href: "/login", label: "Perfil", icon: User, color: "text-sf-blue", authHref: "/dashboard" },
];

export function BottomNav() {
  const pathname = usePathname();
  const { isLoggedIn } = useAppStore();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      aria-label="Navegación móvil"
    >
      <div className="h-16 bg-background/80 backdrop-blur-xl border-t border-border/60">
        <div className="flex items-center justify-around h-full px-2">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            // If logged in, "Perfil" goes to dashboard instead of login
            const resolvedHref =
              item.authHref && isLoggedIn ? item.authHref : item.href;
            const isCofre = item.highlight;

            return (
              <Link
                key={item.href}
                href={resolvedHref}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 w-16 h-full relative transition-colors duration-200",
                  active
                    ? isCofre
                      ? "text-sf-teal"
                      : "text-sf-blue"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
              >
                <div className="relative">
                  <item.icon
                    className={cn(
                      "h-5 w-5 transition-transform duration-200",
                      active && "scale-110"
                    )}
                    strokeWidth={active ? 2.5 : 2}
                  />
                  {isCofre && !active && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-sf-teal animate-pulse" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] leading-tight font-medium transition-colors duration-200",
                    active && isCofre ? "text-sf-teal" : ""
                  )}
                >
                  {item.label}
                </span>
                {active && (
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full",
                      isCofre ? "bg-sf-teal" : "bg-sf-blue"
                    )}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
