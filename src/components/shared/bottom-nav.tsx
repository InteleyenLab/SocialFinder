"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusCircle, Trophy, User } from "lucide-react";
import { useAppStore } from "@/stores/app-store";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: Home, color: "text-sf-blue" },
  { href: "/explorar", label: "Explorar", icon: Search, color: "text-sf-blue" },
  { href: "/registro", label: "Registrar", icon: PlusCircle, color: "text-sf-teal", highlight: true },
  { href: "/premios", label: "Premios", icon: Trophy, color: "text-amber-500" },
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
            const isHighlight = item.highlight;

            return (
              <Link
                key={item.href}
                href={resolvedHref}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 w-16 h-full relative transition-colors duration-200",
                  active
                    ? isHighlight
                      ? "text-sf-teal"
                      : item.color === "text-amber-500"
                        ? "text-amber-500"
                        : "text-sf-blue"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
              >
                <div className="relative">
                  {isHighlight ? (
                    <div
                      className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center -mt-1",
                        active
                          ? "bg-sf-teal text-white shadow-md shadow-sf-teal/30"
                          : "bg-sf-teal/10 text-sf-teal"
                      )}
                    >
                      <item.icon className="h-4 w-4" strokeWidth={2.5} />
                    </div>
                  ) : (
                    <item.icon
                      className={cn(
                        "h-5 w-5 transition-transform duration-200",
                        active && "scale-110"
                      )}
                      strokeWidth={active ? 2.5 : 2}
                    />
                  )}
                  {isHighlight && !active && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-sf-teal animate-pulse" />
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] leading-tight font-medium transition-colors duration-200",
                    active && isHighlight ? "text-sf-teal" : "",
                    active && item.color === "text-amber-500" ? "text-amber-500" : ""
                  )}
                >
                  {item.label}
                </span>
                {active && !isHighlight && (
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full",
                      item.color === "text-amber-500" ? "bg-amber-500" : "bg-sf-blue"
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
