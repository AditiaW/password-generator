'use client'

import { PasswordGenerator } from '@/components/password-generator'
import { ThemeToggle } from '@/components/theme-toggle'

export default function Page() {
  return (
    <main className="min-h-screen bg-linear-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">
              AW
            </div>
            <h1 className="text-2xl font-bold text-foreground hidden sm:block">Pass Generator</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] py-12 px-4">
        <div className="max-w-2xl w-full">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Generate Strong Passwords
            </h2>
            <p className="text-lg text-muted-foreground">
              Create secure, customizable passwords for all your accounts. Simple, fast, and secure.
            </p>
          </div>

          {/* Generator Component */}
          <PasswordGenerator />

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-card border border-border text-center">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-semibold text-foreground mb-2">Secure</h3>
              <p className="text-sm text-muted-foreground">
                Passwords generated locally in your browser
              </p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border text-center">
              <div className="text-3xl mb-2">⚙️</div>
              <h3 className="font-semibold text-foreground mb-2">Customizable</h3>
              <p className="text-sm text-muted-foreground">
                Choose length and character types
              </p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border text-center">
              <div className="text-3xl mb-2">📋</div>
              <h3 className="font-semibold text-foreground mb-2">Easy Copy</h3>
              <p className="text-sm text-muted-foreground">
                Copy password with one click
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-sm">
          <p>Pass Generator © 2026. Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  )
}
