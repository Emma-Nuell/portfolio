export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-8 border-t border-surface/30">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} McPaul Okoye
        </p>
        {/* <p className="font-mono text-xs text-muted/40">
          Built with React &amp; Three.js
        </p> */}
      </div>
    </footer>
  )
}
