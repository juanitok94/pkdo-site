import Link from "next/link";

export function SiteFooter({ maxWidth = 880 }: { maxWidth?: number }) {
  return (
    <footer className="border-t border-[#e0d8cc]" style={{ background: "#f5f0e8" }}>
      <div className="mx-auto px-5 py-8 flex flex-col gap-3 items-center" style={{ maxWidth }}>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#3d3530] opacity-70">
          <Link href="/products" className="hover:text-[#bf5a38]">Products</Link>
          <Link href="/loyalty" className="hover:text-[#bf5a38]">Loyalty</Link>
          <Link href="/products#analytics" className="hover:text-[#bf5a38]">Analytics</Link>
          <Link href="/products#maps" className="hover:text-[#bf5a38]">Map apps</Link>
          <Link href="/work" className="hover:text-[#bf5a38]">Work</Link>
          <Link href="/#about" className="hover:text-[#bf5a38]">About</Link>
        </div>
        <p className="text-xs text-[#1a1410] opacity-45 text-center">
          &copy; 2026 Peachy Kean DevOps LLC &middot; Asheville, NC &middot;{" "}
          <a
            href="mailto:john@peachykeandev.com"
            className="hover:text-[#bf5a38] hover:opacity-100 transition-colors"
          >
            john@peachykeandev.com
          </a>
        </p>
      </div>
    </footer>
  );
}
