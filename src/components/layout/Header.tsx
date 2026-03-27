"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  Zap, 
  ChevronDown,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigation = [
  {
    name: "Solutions",
    href: "#solutions",
    submenu: [
      { name: "For Founders", href: "/solutions/founders", description: "ROI-focused automation" },
      { name: "For Sales Teams", href: "/solutions/sales", description: "Streamline collections" },
      { name: "For Admins", href: "/solutions/admins", description: "Secure integrations" },
    ]
  },
  {
    name: "Integrations",
    href: "#integrations",
    submenu: [
      { name: "Busy ERP", href: "/integrations/busy-erp", description: "Seamless accounting sync" },
      { name: "WhatsApp", href: "/integrations/whatsapp", description: "Instant notifications" },
      { name: "Google Sheets", href: "/integrations/google-sheets", description: "Auto-export reports" },
    ]
  },
  { name: "Pricing", href: "#pricing" },
  { name: "Blog", href: "#blog" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Global">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2 group">
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-lime flex items-center justify-center">
                  <Zap className="w-5 h-5 text-background" />
                </div>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan to-lime opacity-50 blur-md group-hover:opacity-75 transition-opacity" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Busy<span className="text-cyan">Notify</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              item.submenu ? (
                <DropdownMenu key={item.name}>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                      {item.name}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56 bg-card border-border">
                    {item.submenu.map((subItem) => (
                      <DropdownMenuItem key={subItem.name} asChild>
                        <Link href={subItem.href} className="flex flex-col items-start p-3">
                          <span className="font-medium text-foreground">{subItem.name}</span>
                          <span className="text-xs text-muted-foreground">{subItem.description}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-4">
            <Link href="#demo" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Request Demo
            </Link>
            <Button className="relative overflow-hidden group">
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Start Free Trial
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan to-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-x-0 top-16 bg-background border-b border-border"
          >
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <div className="space-y-2">
                      <span className="text-sm font-medium text-muted-foreground">{item.name}</span>
                      <div className="pl-4 space-y-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block py-2 text-sm text-foreground hover:text-cyan transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-2 text-sm font-medium text-foreground hover:text-cyan transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 space-y-3 border-t border-border">
                <Button className="w-full">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Free Trial
                </Button>
              </div>
            </div>
            <button
              type="button"
              className="absolute top-4 right-4 p-2.5 text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
