"use client";

import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { BARBERSHOP_INFO } from '../data/barbershop';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#assinatura', label: 'Assinatura' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#localizacao', label: 'Localização' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F3ECE2]/10 bg-[#0C0908]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#topo"
          className="font-display text-2xl font-bold tracking-tight text-[#F3ECE2] transition-colors hover:text-[#D49548] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0908]"
        >
          {BARBERSHOP_INFO.brandName}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F3ECE2]/75"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-150 hover:text-[#F3ECE2] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D49548] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#D49548] px-4 py-2 text-sm font-semibold text-[#0C0908] transition-all duration-150 hover:bg-[#E1A861] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0908]"
          >
            Agendar Horário
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#F3ECE2]/15 text-[#F3ECE2] transition-colors hover:border-[#D49548]/50 md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#F3ECE2]/10 bg-[#120D0B] px-4 py-4 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#F3ECE2]/5 px-2 text-base font-medium text-[#F3ECE2]/85 transition-colors hover:text-[#D49548]"
                >
                  <span>{link.label}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={handleCtaClick}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#D49548] px-4 py-2.5 text-sm font-semibold text-[#0C0908] transition-colors hover:bg-[#E1A861] cursor-pointer"
              >
                Agendar Horário
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
