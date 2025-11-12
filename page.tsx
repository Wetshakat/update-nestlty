"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
// import FeaturesSection from "@/components/features-section"
// import CTASection from "@/components/cta-section"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      {!isAuthenticated ? (
        <>
          <HeroSection setIsAuthenticated={setIsAuthenticated} />
          {/* <FeaturesSection /> */}
          {/* <CTASection setIsAuthenticated={setIsAuthenticated} /> */}
        </>
      ) : (
        <div className="pt-20">
          <main className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-foreground mb-8">Welcome to Nestly</h1>
            <p className="text-lg text-muted-foreground mb-12">
              Discover amazing local guides and experiences around the world.
            </p>
          </main>
        </div>
      )}
    </div>
  )
}
