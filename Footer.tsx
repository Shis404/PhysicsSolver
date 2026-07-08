/**
 * Footer Component
 * Design Philosophy: Minimalist Laboratory
 * Features: Copyright watermark
 */

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Physics Calculator
            </p>
            <p className="text-lg font-semibold text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Made By Snehashis
            </p>
          </div>
          <div className="w-16 h-px bg-border"></div>
          <p className="text-xs text-muted-foreground text-center max-w-md">
            A precision tool for solving complex physics problems with clarity and accuracy
          </p>
        </div>
      </div>
    </footer>
  );
}
