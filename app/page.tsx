import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Figma Design System
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              A modern landing page showcasing design tokens synced from Figma.
              Build consistent user interfaces with precision and style.
            </p>
          </div>

          {/* Button Showcase with Figma Tokens */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            {/* Primary button with Figma tokens applied */}
            <Button 
              className="
                bg-[hsl(var(--figma-primary))] 
                text-[hsl(var(--figma-primary-foreground))]
                hover:bg-[hsl(var(--figma-primary))]/90
                h-[var(--figma-height-9)]
                px-[var(--figma-spacing-4)]
                py-[var(--figma-spacing-2)]
                gap-[var(--figma-spacing-2)]
                rounded-[var(--figma-radius-none)]
                text-[length:var(--figma-text-sm)]
                font-[var(--figma-font-weight-medium)]
                leading-[var(--figma-line-height-sm)]
              "
              size="default"
            >
              Get Started
            </Button>

            {/* Secondary button with Figma tokens */}
            <Button 
              className="
                bg-[hsl(var(--figma-secondary))] 
                text-[hsl(var(--figma-primary-foreground))]
                hover:bg-[hsl(var(--figma-secondary))]/90
                h-[var(--figma-height-9)]
                px-[var(--figma-spacing-4)]
                py-[var(--figma-spacing-2)]
                gap-[var(--figma-spacing-2)]
                rounded-[var(--figma-radius-none)]
                text-[length:var(--figma-text-sm)]
                font-[var(--figma-font-weight-medium)]
                leading-[var(--figma-line-height-sm)]
                border-[length:var(--figma-border-width)]
                shadow-[var(--figma-shadow-xs)]
              "
              size="default"
            >
              Learn More
            </Button>

            {/* Interactive button with Figma tokens */}
            <Button 
              className="
                bg-[hsl(var(--figma-interactive))] 
                text-[hsl(var(--figma-primary-foreground))]
                hover:bg-[hsl(var(--figma-interactive))]/90
                h-[var(--figma-height-9)]
                px-[var(--figma-spacing-4)]
                py-[var(--figma-spacing-2)]
                gap-[var(--figma-spacing-2)]
                rounded-[var(--figma-radius-none)]
                text-[length:var(--figma-text-sm)]
                font-[var(--figma-font-weight-medium)]
                leading-[var(--figma-line-height-sm)]
              "
              size="default"
            >
              View Docs
            </Button>

            {/* Destructive button with Figma tokens */}
            <Button 
              className="
                bg-[hsl(var(--figma-destructive))] 
                text-[hsl(var(--figma-destructive-foreground))]
                hover:bg-[hsl(var(--figma-destructive))]/90
                h-[var(--figma-height-9)]
                px-[var(--figma-spacing-4)]
                py-[var(--figma-spacing-2)]
                gap-[var(--figma-spacing-2)]
                rounded-[var(--figma-radius-none)]
                text-[length:var(--figma-text-sm)]
                font-[var(--figma-font-weight-medium)]
                leading-[var(--figma-line-height-sm)]
              "
              size="default"
            >
              Destructive
            </Button>

            {/* Outline button with icon and Figma tokens */}
            <Button 
              className="
                bg-[hsl(var(--figma-secondary))] 
                text-[hsl(var(--figma-primary-foreground))]
                hover:bg-[hsl(var(--figma-secondary))]/90
                h-[var(--figma-height-10)]
                px-[var(--figma-spacing-6)]
                py-[var(--figma-spacing-2)]
                gap-[var(--figma-spacing-2)]
                rounded-[var(--figma-radius-none)]
                text-[length:var(--figma-text-sm)]
                font-[var(--figma-font-weight-medium)]
                leading-[var(--figma-line-height-sm)]
                border-[length:var(--figma-border-width)]
                shadow-[var(--figma-shadow-xs)]
              "
              size="default"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="w-[var(--figma-width-4)] opacity-[var(--figma-opacity-50)]">
                <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              With Icon
            </Button>
          </div>

          {/* Token Info Display */}
          <div className="pt-12">
            <div className="inline-flex items-center rounded-lg border bg-card px-4 py-2 text-sm">
              <span className="font-medium">Figma Tokens Active:</span>
              <span className="ml-2 text-muted-foreground">
                Colors, Spacing, Typography
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Design System Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3 text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="font-semibold">Design Tokens</h3>
              <p className="text-sm text-muted-foreground">
                Synchronized color, spacing, and typography tokens from Figma
              </p>
            </div>
            <div className="space-y-3 text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold">Fast Sync</h3>
              <p className="text-sm text-muted-foreground">
                Automatic synchronization with your Figma design files
              </p>
            </div>
            <div className="space-y-3 text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="font-semibold">Component Library</h3>
              <p className="text-sm text-muted-foreground">
                Pre-built components with consistent styling
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>Built with Next.js, Tailwind CSS, and Figma MCP Connect</p>
        </div>
      </footer>
    </div>
  );
}
