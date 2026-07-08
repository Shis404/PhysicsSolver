/**
 * Header Component
 * Design Philosophy: Minimalist Laboratory
 * Features: Logo, title, and navigation
 */

export default function Header() {
  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663734861782/QisDmnzBBxYnjZMcxN6ztL/physics-logo-U3QwLrneFchYApn3HPtY2T.webp"
              alt="Physics Calculator Logo"
              className="w-10 h-10"
            />
          </div>

          {/* Title */}
          <div>
            <h1 className="text-2xl font-bold text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Physics Calculator
            </h1>
            <p className="text-sm text-muted-foreground">
              Solve complex physics problems with precision
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
