"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Users, Briefcase, BarChart3, Shield } from "lucide-react"

export function LandingHero() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/udaan-nepal-logo.png" alt="UDAAN NEPAL" width={40} height={40} className="h-10 w-auto" />
            <div>
              <h1 className="text-xl font-bold text-primary">UDAAN NEPAL</h1>
              <p className="text-xs text-muted-foreground">Your Job Your Right</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-foreground hover:text-primary transition-colors">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-foreground mb-6 text-balance">
              Manage Your Manpower Agency with Ease
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              UDAAN NEPAL is a comprehensive SaaS platform designed to help recruitment agencies streamline operations,
              manage agents, track applicants, and make data-driven decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 font-semibold"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/login"
                className="border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/10 transition-colors font-semibold"
              >
                Sign In
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/udaan-nepal-logo.png"
              alt="UDAAN NEPAL Logo"
              width={300}
              height={300}
              className="w-full max-w-sm"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Powerful Features for Modern Recruitment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <Briefcase className="w-12 h-12 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-2 text-foreground">Job Management</h4>
              <p className="text-muted-foreground">Create, manage, and track job postings with ease</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-2 text-foreground">Agent Management</h4>
              <p className="text-muted-foreground">Organize and manage your team of recruitment agents</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <BarChart3 className="w-12 h-12 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-2 text-foreground">Analytics & Reports</h4>
              <p className="text-muted-foreground">Get insights with comprehensive analytics and reports</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <Shield className="w-12 h-12 text-primary mb-4" />
              <h4 className="text-lg font-semibold mb-2 text-foreground">Role-Based Access</h4>
              <p className="text-muted-foreground">Control permissions with granular role-based access</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-6 text-foreground">Ready to Transform Your Recruitment Process?</h3>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of recruitment agencies using UDAAN NEPAL to streamline their operations.
          </p>
          <Link
            href="/signup"
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2 font-semibold"
          >
            Start Your Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2025 UDAAN NEPAL. All rights reserved. Your Job Your Right.</p>
        </div>
      </footer>
    </div>
  )
}
