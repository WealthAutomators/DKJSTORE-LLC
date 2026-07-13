"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { announcementText, navigationLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeaderSearchBar } from "@/components/navbar/header-search-bar";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-primary text-center text-xs font-medium text-white sm:text-sm">
        <Container className="flex items-center justify-center gap-2 py-2.5">
          <p>{announcementText}</p>
        </Container>
      </div>

      {/* Main header */}
      <div
        className={cn(
          "border-b border-border/60 transition-all duration-300",
          scrolled
            ? "bg-white/90 shadow-[0_8px_30px_rgba(46,46,46,0.08)] backdrop-blur-xl"
            : "bg-white/95 backdrop-blur-md"
        )}
      >
        <Container>
          <div className="flex h-16 items-center gap-3 lg:h-[72px] lg:gap-6">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 shrink-0 lg:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={240}
                height={44}
                priority
                className="h-8 w-auto sm:h-9 lg:h-10"
              />
            </Link>

            <div className="relative mx-auto hidden min-w-0 flex-1 lg:block lg:max-w-xl xl:max-w-2xl">
              <HeaderSearchBar />
            </div>

            <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="hidden h-9 w-9 sm:inline-flex"
              >
                <Link href="/profile" aria-label="Account">
                  <User className="h-[18px] w-[18px]" />
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative pb-3 lg:hidden">
            <HeaderSearchBar />
          </div>
        </Container>

        {/* Desktop navigation */}
        <nav
          className={cn(
            "hidden border-t border-border/40 transition-all duration-300 lg:block",
            scrolled && "bg-white/40 backdrop-blur-xl"
          )}
        >
          <Container>
            <ul className="flex items-center justify-center gap-8 xl:gap-10">
              {navigationLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative inline-flex h-11 items-center text-[13px] font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary",
                      pathname === link.href && "text-primary"
                    )}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-secondary" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="border-t border-border bg-white/95 backdrop-blur-xl lg:hidden">
            <Container className="py-4">
              <ul className="space-y-0.5">
                {navigationLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="block rounded-lg px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}
