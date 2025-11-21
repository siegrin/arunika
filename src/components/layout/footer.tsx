'use client';
import { Instagram } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#2d1b18] text-[#D7CCC8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="sm:col-span-2">
          <h3 className="text-3xl font-serif text-[#C86B46] mb-4">Arunika</h3>
          <p className="max-w-xs text-sm leading-relaxed opacity-80">
            Where Cultures are Rewoven. <br />
            IPB University, Bogor, Indonesia.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/collection" className="hover:text-[#C86B46] cursor-pointer transition-colors">
                Shop Collection
              </Link>
            </li>
            <li>
              <Link href="/story" className="hover:text-[#C86B46] cursor-pointer transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#C86B46] cursor-pointer transition-colors">
                About Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Connect</h4>
          <div className="flex gap-4">
            <a href="#" aria-label="Instagram" className="hover:text-[#C86B46] cursor-pointer transition-colors">
              <Instagram />
            </a>
            <a href="#" aria-label="TikTok" className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-[10px] font-bold hover:bg-[#C86B46] cursor-pointer transition-colors">
              TT
            </a>
          </div>
          <div className="mt-6">
            <p className="text-xs opacity-60">Coming Soon:</p>
            <p className="font-bold text-[#5F6F3A]">
              The Legend of Malin Kundang
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-xs opacity-50">
        &copy; {new Date().getFullYear()} Arunika Official. All Rights Reserved.
      </div>
    </footer>
  );
}
