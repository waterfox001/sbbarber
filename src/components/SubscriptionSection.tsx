"use client";

import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { BARBERSHOP_INFO, SUBSCRIPTION_PLANS } from '../data/barbershop';

interface SubscriptionSectionProps {
  onSelectSubscription: (planName: string) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function SubscriptionSection({
  onSelectSubscription,
}: SubscriptionSectionProps) {
  const [activeId, setActiveId] = useState<'corte' | 'barba' | 'completo'>(
    'completo',
  );

  const activePlan =
    SUBSCRIPTION_PLANS.find((plan) => plan.id === activeId) ??
    SUBSCRIPTION_PLANS[2];

  return (
    <section
      id="assinatura"
      className="border-b border-[#F3ECE2]/10 bg-[#110D0B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left narrative + segmented control */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#D49548]">
              Clube de Assinatura · CashBarber
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3ECE2] sm:text-4xl">
              Visual sempre em dia sem pagar por visita.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F3ECE2]/75 sm:text-base">
              A Sávio Barbearia trabalha com assinatura mensal integrada ao{' '}
              <span className="font-medium text-[#F3ECE2]">CashBarber</span>.
              Ideal para quem gosta de manter corte e barba alinhados toda
              semana com previsibilidade no mês.
            </p>

            {/* Interactive plan selector tabs */}
            <div
              role="tablist"
              aria-label="Modalidades do Clube de Assinatura"
              className="mt-8 flex flex-col gap-2 rounded-xl border border-[#F3ECE2]/10 bg-[#0C0908] p-2"
            >
              {SUBSCRIPTION_PLANS.map((plan) => {
                const isActive = plan.id === activeId;
                return (
                  <button
                    key={plan.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(plan.id)}
                    className={`relative flex min-h-[48px] items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548] ${
                      isActive
                        ? 'text-[#0C0908]'
                        : 'text-[#F3ECE2]/75 hover:text-[#F3ECE2]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="subscription-active-tab"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-[#D49548]"
                      />
                    )}
                    <span className="relative z-10 font-semibold whitespace-nowrap">
                      {plan.name}
                    </span>
                    <span
                      className={`relative z-10 font-mono text-xs ${
                        isActive ? 'text-[#0C0908]/80' : 'text-[#F3ECE2]/45'
                      }`}
                    >
                      {plan.id === 'completo' ? 'Mais completo' : 'Mensal'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right interactive plan detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activePlan.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="rounded-xl border border-[#F3ECE2]/12 bg-[#16110E] p-6 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3ECE2]/10 pb-6">
                  <div>
                    <p className="font-mono text-xs text-[#D49548]">
                      {activePlan.cadence}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F3ECE2]">
                      {activePlan.name}
                    </h3>
                  </div>
                  <a
                    href={BARBERSHOP_INFO.cashbarberUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#F3ECE2]/15 px-3.5 py-2 text-xs font-medium text-[#F3ECE2]/85 transition-colors hover:border-[#D49548] hover:text-[#D49548] whitespace-nowrap shrink-0"
                  >
                    <span>Portal CashBarber</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#F3ECE2]/80">
                  {activePlan.tagline}
                </p>

                <ul className="mt-6 space-y-3">
                  {activePlan.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F3ECE2]/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D49548]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Avulso vs Assinante comparison */}
                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#F3ECE2]/10 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-[#F3ECE2]/50">
                      Modelo avulso tradicional
                    </p>
                    <p className="mt-1 text-sm text-[#F3ECE2]/75">
                      {activePlan.comparisonSingle}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#D49548]">
                      Com o plano de assinatura
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F3ECE2]">
                      {activePlan.comparisonMember}
                    </p>
                  </div>
                </div>

                {/* Single primary CTA inside card */}
                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#F3ECE2]/10 pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectSubscription(activePlan.name)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#D49548] px-5 py-2.5 text-sm font-semibold text-[#0C0908] transition-all duration-150 hover:bg-[#E1A861] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE2]"
                  >
                    <span>Consultar Valores e Assinar</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#F3ECE2]/55">
                    Indicado para: {activePlan.idealFor}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
