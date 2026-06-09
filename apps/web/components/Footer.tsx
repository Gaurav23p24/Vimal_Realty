import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white font-semibold text-lg">Vimal Realty</span>
          <nav className="flex gap-6 text-sm">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/properties" className="hover:text-white transition-colors">Properties</Link>
            <Link href="/about-us" className="hover:text-white transition-colors">About Us</Link>
          </nav>
          <p className="text-sm">&copy; {new Date().getFullYear()} Vimal Realty. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
