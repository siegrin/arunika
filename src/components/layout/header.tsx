
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'The Legend', href: '/story' },
    { name: 'Collection', href: '/collection' },
    { name: 'About Us', href: '/about' },
  ];

  const menuVariants = {
    closed: { opacity: 0, height: 0 },
    open: { 
      opacity: 1, 
      height: 'auto',
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
      }
    },
  };

  const menuItemVariants = {
    closed: { y: -20, opacity: 0 },
    open: { y: 0, opacity: 1 },
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-[#D7CCC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Area */}
          <Link href="/" className="flex items-center cursor-pointer">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Image
                src="/arunika-logo-horizontal-transparent.png"
                alt="Arunika Logo"
                width={150}
                height={50}
                className="h-auto"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-4 lg:space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium transition-colors duration-200 relative',
                  pathname === link.href
                    ? 'text-[#C86B46]'
                    : 'text-[#3E2723] hover:text-[#C86B46]'
                )}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C86B46]"
                    layoutId="underline"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
              </Link>
            ))}
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 text-[#3E2723] hover:text-[#C86B46]">
              <ShoppingBag size={24} />
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 text-[#3E2723] hover:text-[#C86B46]">
              <ShoppingBag size={24} />
            </motion.button>
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="ml-2 text-[#3E2723]"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={isOpen ? 'x' : 'menu'}
                  initial={{ rotate: isOpen ? -90 : 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: isOpen ? 90 : -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isOpen ? <X size={28} /> : <Menu size={28} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden bg-[#F5F2EA] absolute w-full border-b border-[#D7CCC8] overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <motion.div key={link.href} variants={menuItemVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-left px-3 py-4 text-base font-medium text-[#3E2723] hover:bg-[#D7CCC8] rounded-md"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
