"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Zap } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 shadow-lg shadow-black/5">
      <div className="container mx-auto flex h-12 sm:h-14 lg:h-16 items-center justify-between px-4 sm:px-6 lg:px-8 my-2 sm:my-2.5 lg:my-3 max-w-7xl relative before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-r before:from-accent/5 before:to-primary/5 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100 before:rounded-xl sm:before:rounded-2xl lg:before:rounded-3xl after:absolute after:inset-0 after:-z-10 after:rounded-full after:blur-xl after:bg-accent/10 after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100 rounded-xl sm:rounded-2xl lg:rounded-3xl transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.1),0_0_30px_rgba(99,102,241,0.05)] hover:shadow-[0_0_25px_rgba(99,102,241,0.3),0_0_50px_rgba(99,102,241,0.15),0_0_75px_rgba(99,102,241,0.1)]">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/50">
            <Zap className="h-4 w-4 text-accent-foreground transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <span className="text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-accent">
            FlowMate
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
          >
            Features
          </Link>
          <Link
            href="#testimonials"
            className="text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
          >
            Testimonials
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
          >
            Pricing
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
          >
            About
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/signin">
            <Button
              variant="ghost"
              size="sm"
              className="transition-all duration-300 hover:scale-105 hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:drop-shadow-[0_0_10px_rgba(99,102,241,0.4)]"
            >
              Sign In
            </Button>
          </Link>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(99,102,241,0.5),0_0_50px_rgba(99,102,241,0.3)] hover:drop-shadow-[0_0_15px_rgba(99,102,241,0.6)]"
          >
            Get Started
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden shadow-lg">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              href="#features"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#testimonials"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </Link>
            <Link
              href="#pricing"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="#about"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <div className="mt-4 flex flex-col gap-3">
              <Link href="/signin">
                <Button variant="ghost" size="sm" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
