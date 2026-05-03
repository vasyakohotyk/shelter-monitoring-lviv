"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Map, Settings, Bell, BarChart3, Navigation, Menu, X, ShieldAlert, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface LvivAlertStatus {
  isUnderAlert: boolean;
  isDemo: boolean;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [alertStatus, setAlertStatus] = useState<LvivAlertStatus | null>(null);

  useEffect(() => {
    const fetchAlertStatus = async () => {
      try {
        const res = await fetch("/api/alerts/lviv");
        const data = await res.json();
        if (data.success) {
          setAlertStatus({
            isUnderAlert: data.isUnderAlert,
            isDemo: data.isDemo,
          });
        }
      } catch (error) {
        console.error("Failed to fetch alert status:", error);
      }
    };

    fetchAlertStatus();
    const interval = setInterval(fetchAlertStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { href: "/", label: "Карта", icon: Map },
    { href: "/nearby", label: "Поблизу", icon: Navigation },
    { href: "/alerts", label: "Тривоги", icon: Bell },
    { href: "/analytics", label: "Аналітика", icon: BarChart3 },
    { href: "/admin", label: "Адмін", icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <p className="font-semibold text-sm leading-tight">Укриття Львова</p>
              <p className="text-xs text-muted-foreground">Моніторинг безпечних місць</p>
            </div>
          </Link>

          {/* Alert Status Indicator */}
          {alertStatus && (
            <Link
              href="/alerts"
              className={cn(
                "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                alertStatus.isUnderAlert
                  ? "bg-destructive/10 text-destructive border border-destructive/30 animate-pulse"
                  : "bg-green-500/10 text-green-600 border border-green-500/30"
              )}
            >
              {alertStatus.isUnderAlert ? (
                <>
                  <ShieldAlert className="h-4 w-4" />
                  <span>ТРИВОГА</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Відбій</span>
                </>
              )}
            </Link>
          )}

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Alert + Menu */}
          <div className="flex items-center gap-2 md:hidden">
            {alertStatus && (
              <Link
                href="/alerts"
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full",
                  alertStatus.isUnderAlert
                    ? "bg-destructive/20 text-destructive animate-pulse"
                    : "bg-green-500/20 text-green-600"
                )}
              >
                {alertStatus.isUnderAlert ? (
                  <ShieldAlert className="h-4 w-4" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
              </Link>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
