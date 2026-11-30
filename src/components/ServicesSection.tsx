"use client";

import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { BARBERSHOP_INFO, SERVICES } from '../data/barbershop';

interface ServicesSectionProps {
  onSelectService: (bookingLabel: string) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="border-b border-[#F3ECE2]/10 bg-[#0C0908] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3ECE2]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D49548]">
              Serviços &amp; Especialidades
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3ECE2] sm:text-4xl max-w-xl">
              Capricho artesanal da tesoura à navalha.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F3ECE2]/70">
            Atendimento focado no detalhe com {BARBERSHOP_INFO.barbers[1]} e{' '}
            {BARBERSHOP_INFO.barbers[2]}. Escolha o serviço abaixo para já
            preparar seu agendamento.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isMarquee = service.featured;
            return (
              <motion.article
                key={service.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className={`group relative flex flex-col justify-between rounded-xl border p-6 sm:p-8 transition-colors duration-200 ${
                  isMarquee
                    ? 'lg:col-span-2 border-[#D49548]/30 bg-[#15100E] hover:border-[#D49548]/60'
                    : service.id === 'assinatura'
                      ? 'lg:col-span-2 border-[#F3ECE2]/12 bg-[#140F0D] hover:border-[#D49548]/50'
                      : 'border-[#F3ECE2]/12 bg-[#120E0C] hover:border-[#F3ECE2]/30'
                }`}
              >
                {/* Decorative precision straight-razor architectural SVG on featured card */}
                {isMarquee && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 120"
                    className="pointer-events-none absolute right-6 top-6 hidden h-24 w-44 text-[#D49548]/20 transition-transform duration-300 group-hover:translate-x-1 sm:block"
                  >
                    <path
                      d="M16 96 L128 24 L204 20 L138 48 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <circle
                      cx="128"
                      cy="36"
                      r="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <line
                      x1="12"
                      y1="104"
                      x2="196"
                      y2="104"
                      stroke="currentColor"
                      strokeWidth="0.75"
                      strokeDasharray="4 6"
                    />
                  </svg>
                )}

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#D49548]">
                      {service.number}
                    </span>
                    <span className="text-xs text-[#F3ECE2]/55">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F3ECE2] sm:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F3ECE2]/75 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#F3ECE2]/10 pt-5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#F3ECE2]/80"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D49548]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#F3ECE2]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.bookingLabel)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#D49548] transition-colors hover:text-[#F3ECE2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548]"
                  >
                    <span>Agendar {service.bookingLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean 3-column atmospheric principles strip (no cards-within-cards, subtle hairline dividers) */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F3ECE2]/10 pt-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-[#F3ECE2]">
              Música boa &amp; ambiente leve
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#F3ECE2]/65">
              Clima descontraído citado em dezenas de avaliações: lugar para
              relaxar, trocar ideia e sair renovado.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#F3ECE2]">
              Preço justo com padrão constante
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#F3ECE2]/65">
              Custo-benefício elogiado por clientes antigos e assinantes que
              frequentam desde 2019.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#F3ECE2]">
              Respeito e acolhimento real
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#F3ECE2]/65">
              {BARBERSHOP_INFO.inclusiveNote}. Todo cliente é recebido com
              atenção, capricho e conforto na cadeira.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
