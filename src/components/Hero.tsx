"use client";

import { ArrowRight, ExternalLink, MapPin, Scissors, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BARBERSHOP_INFO } from '../data/barbershop';

interface HeroProps {
  onBookClick: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function Hero({ onBookClick }: HeroProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[#F3ECE2]/10 bg-[#0C0908] bg-barber-grid"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#D49548]/10 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition & conversion */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#D49548]"
            >
              <span>Messejana, Fortaleza</span>
              <span aria-hidden="true" className="text-[#F3ECE2]/30">
                ·
              </span>
              <span>Av. Frei Cirilo, 4000</span>
              <span aria-hidden="true" className="text-[#F3ECE2]/30">
                ·
              </span>
              <span className="tabular-nums text-[#F3ECE2]/85">
                Nota 5,0 em 495 avaliações
              </span>
            </motion.div>

            <motion.h1
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-[#F3ECE2] max-w-2xl"
            >
              Corte preciso, música boa e assinatura mensal em Messejana.
            </motion.h1>

            <motion.p
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#F3ECE2]/75 sm:text-lg"
            >
              Na Sávio Barbearia, cada atendimento combina técnica apurada na
              navalha, preço justo e um espaço onde você se sente em casa —
              com planos recorrentes pelo CashBarber e clientes fiéis desde 2019.
            </motion.p>

            {/* Primary CTA + clean secondary anchor */}
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#D49548] px-6 py-3 text-sm font-semibold text-[#0C0908] transition-all duration-150 hover:bg-[#E1A861] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0908]"
              >
                <span>Agendar Meu Horário</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={BARBERSHOP_INFO.cashbarberUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F3ECE2]/85 transition-colors hover:text-[#D49548] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548]"
              >
                <span>Conhecer Assinatura CashBarber</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Unboxed local trust line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F3ECE2]/10 pt-5 text-xs text-[#F3ECE2]/60">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D49548]" aria-hidden="true" />
                <span>Lj 05 · Galeria na Av. Frei Cirilo</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Atendimento até 19:00</span>
              <span aria-hidden="true">·</span>
              <span>{BARBERSHOP_INFO.inclusiveNote}</span>
            </div>
          </div>

          {/* Right column: Team & Studio Hero Photography */}
          <motion.div
            initial={{ scale: 0.98 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="group relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-xl border border-[#F3ECE2]/15 bg-[#140F0D] sm:min-h-[500px] lg:min-h-[520px]">
              {!logoError ? (
                <motion.img
                  src={BARBERSHOP_INFO.teamPhotoPath}
                  alt="Equipe da Sávio Barbearia em Messejana reunida em frente à logomarca oficial"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  initial={{ scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_28%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#140F0D] p-8 text-center">
                  <Scissors className="mb-3 h-10 w-10 text-[#D49548]" />
                  <span className="font-display text-2xl font-bold text-[#F3ECE2]">
                    SÁVIO BARBEARIA
                  </span>
                  <span className="mt-1 font-mono text-xs text-[#D49548]">
                    {BARBERSHOP_INFO.phoneDisplay}
                  </span>
                </div>
              )}

              {/* Measured bottom contrast scrim (>= 4.5:1 legibility without obscuring faces) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0908]/95 via-[#0C0908]/25 to-transparent"
              />

              {/* Bottom editorial caption with subtle emblem avatar */}
              <div className="relative z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-center gap-3.5">
                  <img
                    src={BARBERSHOP_INFO.logoPath}
                    alt="Selo Sávio Barbearia"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="h-11 w-11 shrink-0 rounded-full border border-[#D49548]/60 object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F3ECE2]">
                      Sávio &amp; Equipe
                    </p>
                    <p className="text-xs text-[#F3ECE2]/75">
                      Av. Frei Cirilo, 4000 · Messejana
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#F3ECE2]/90">
                  <Star
                    className="h-3.5 w-3.5 fill-[#D49548] text-[#D49548]"
                    aria-hidden="true"
                  />
                  <span className="font-mono font-medium tabular-nums">
                    5,0
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column craft & proof strip below hero split */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-[#F3ECE2]/10 rounded-xl border border-[#F3ECE2]/10 bg-[#140F0D] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#F3ECE2] sm:text-3xl">
              5,0
            </p>
            <p className="mt-1 text-xs text-[#F3ECE2]/60">
              Nota máxima no Google
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#F3ECE2] sm:text-3xl">
              495
            </p>
            <p className="mt-1 text-xs text-[#F3ECE2]/60">
              Avaliações reais de clientes
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#F3ECE2] sm:text-3xl">
              +6 anos
            </p>
            <p className="mt-1 text-xs text-[#F3ECE2]/60">
              Clientes fiéis desde 2019
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl font-medium tabular-nums text-[#D49548] sm:text-3xl">
              19:00
            </p>
            <p className="mt-1 text-xs text-[#F3ECE2]/60">
              Horário de fechamento diário
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
