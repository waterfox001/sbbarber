"use client";

import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import { BARBERSHOP_INFO } from '../data/barbershop';

interface BookingAndLocationProps {
  preselectedService: string;
}

const SERVICE_OPTIONS = [
  'Corte Masculino',
  'Barba na Navalha',
  'Corte + Barba',
  'Plano de Assinatura',
  'Assinatura Corte',
  'Assinatura Barba',
  'Assinatura Corte + Barba',
];

const TIME_WINDOWS = [
  'Hoje (até 19:00)',
  'Amanhã · Manhã',
  'Amanhã · Tarde',
  'Fim de semana',
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function BookingAndLocation({
  preselectedService,
}: BookingAndLocationProps) {
  const [service, setService] = useState('Corte + Barba');
  const [barber, setBarber] = useState<string>('Sem preferência');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
      setError('');
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = clientName.trim();
    if (trimmed.length < 2) {
      setError('Informe seu nome para prepararmos o atendimento.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = [
    `Olá, Sávio Barbearia! Meu nome é ${clientName.trim() || 'Cliente'}.`,
    `Gostaria de agendar: ${service}.`,
    `Barbeiro: ${barber}.`,
    `Preferência de horário: ${timeWindow}.`,
    notes.trim() ? `Observação: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `${BARBERSHOP_INFO.whatsappUrl}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BARBERSHOP_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section
      id="agendar"
      className="border-b border-[#F3ECE2]/10 bg-[#110D0B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Interactive Quick Booking Form */}
          <div className="flex flex-col justify-between rounded-xl border border-[#F3ECE2]/12 bg-[#16110E] p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D49548]">
                Agendamento Rápido
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3ECE2] sm:text-4xl">
                Reserve sua cadeira em Messejana.
              </h2>
              <p className="mt-2 text-sm text-[#F3ECE2]/70">
                Monte seu pedido de horário para enviar direto no WhatsApp ou
                acesse sua agenda pelo CashBarber.
              </p>

              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Service picker */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-medium text-[#F3ECE2]/75"
                    >
                      Serviço ou plano
                    </label>
                    <select
                      id="booking-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#F3ECE2]/15 bg-[#0C0908] px-3.5 py-2.5 text-sm text-[#F3ECE2] transition-colors focus:border-[#D49548] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Barber selector */}
                  <div>
                    <span className="block text-xs font-medium text-[#F3ECE2]/75">
                      Profissional de preferência
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {BARBERSHOP_INFO.barbers.map((option) => {
                        const active = barber === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setBarber(option)}
                            className={`min-h-[42px] rounded-md border px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548] ${
                              active
                                ? 'border-[#D49548] bg-[#D49548] text-[#0C0908]'
                                : 'border-[#F3ECE2]/15 bg-[#0C0908] text-[#F3ECE2]/80 hover:border-[#F3ECE2]/35'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time window selector */}
                  <div>
                    <span className="block text-xs font-medium text-[#F3ECE2]/75">
                      Melhor turno
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {TIME_WINDOWS.map((slot) => {
                        const active = timeWindow === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeWindow(slot)}
                            className={`min-h-[42px] rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548] ${
                              active
                                ? 'border-[#D49548] bg-[#D49548]/15 text-[#F3ECE2]'
                                : 'border-[#F3ECE2]/15 bg-[#0C0908] text-[#F3ECE2]/75 hover:border-[#F3ECE2]/35'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name input */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#F3ECE2]/75"
                    >
                      Seu nome
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Ex.: Rafael Freitas"
                      aria-invalid={Boolean(error)}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#F3ECE2]/15 bg-[#0C0908] px-3.5 py-2.5 text-sm text-[#F3ECE2] placeholder:text-[#F3ECE2]/35 transition-colors focus:border-[#D49548] focus:outline-none"
                    />
                    {error && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F59E0B]">
                        {error}
                      </p>
                    )}
                  </div>

                  {/* Optional note */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#F3ECE2]/75"
                    >
                      Observação (opcional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex.: Degradê baixo, dúvida sobre assinatura"
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-[#F3ECE2]/15 bg-[#0C0908] px-3.5 py-2.5 text-sm text-[#F3ECE2] placeholder:text-[#F3ECE2]/35 transition-colors focus:border-[#D49548] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#D49548] px-5 py-3 text-sm font-semibold text-[#0C0908] transition-all duration-150 hover:bg-[#E1A861] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3ECE2]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Preparar Agendamento no WhatsApp</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="mt-7 rounded-lg border border-[#D49548]/40 bg-[#0C0908] p-6"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#D49548]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Solicitação pronta para envio</span>
                  </div>

                  <dl className="mt-4 space-y-2 border-t border-[#F3ECE2]/10 pt-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#F3ECE2]/55">Cliente</dt>
                      <dd className="font-medium text-[#F3ECE2]">{clientName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#F3ECE2]/55">Serviço</dt>
                      <dd className="font-medium text-[#F3ECE2]">{service}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#F3ECE2]/55">Profissional</dt>
                      <dd className="font-medium text-[#F3ECE2]">{barber}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#F3ECE2]/55">Turno</dt>
                      <dd className="font-medium text-[#F3ECE2]">{timeWindow}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#D49548] px-4 py-2.5 text-sm font-semibold text-[#0C0908] transition-colors hover:bg-[#E1A861] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Abrir WhatsApp Agora</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-md border border-[#F3ECE2]/15 px-4 py-2.5 text-xs font-medium text-[#F3ECE2]/80 transition-colors hover:border-[#F3ECE2]/35 hover:text-[#F3ECE2] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Editar</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3ECE2]/10 pt-5 text-xs text-[#F3ECE2]/60">
              <span>Prefere agendar direto pelo sistema?</span>
              <a
                href={BARBERSHOP_INFO.cashbarberUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#D49548] hover:text-[#F3ECE2]"
              >
                <span>Acessar cashbarber.com.br</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Location, Interactive Map Schematic & Channels */}
          <div
            id="localizacao"
            className="flex flex-col justify-between rounded-xl border border-[#F3ECE2]/12 bg-[#16110E] p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D49548]">
                Localização &amp; Contato
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3ECE2] sm:text-4xl">
                Av. Frei Cirilo, 4000 — Lj 05
              </h2>
              <p className="mt-2 text-sm text-[#F3ECE2]/70">
                {BARBERSHOP_INFO.address}
              </p>

              {/* Architectural Messejana Vector Schematic */}
              <div className="relative mt-6 overflow-hidden rounded-lg border border-[#F3ECE2]/10 bg-[#0C0908] p-5">
                <svg
                  viewBox="0 0 460 190"
                  role="img"
                  aria-label="Mapa esquemático da Sávio Barbearia na Av. Frei Cirilo, 4000 em Messejana"
                  className="h-44 w-full"
                >
                  {/* Subtle street grid */}
                  <g stroke="rgba(243,236,226,0.08)" strokeWidth="1">
                    <line x1="0" y1="45" x2="460" y2="45" />
                    <line x1="0" y1="145" x2="460" y2="145" />
                    <line x1="95" y1="0" x2="95" y2="190" />
                    <line x1="365" y1="0" x2="365" y2="190" />
                  </g>

                  {/* Av. Frei Cirilo diagonal/horizontal avenue */}
                  <path
                    d="M 10 118 Q 230 96 450 74"
                    fill="none"
                    stroke="rgba(212,149,72,0.55)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 10 118 Q 230 96 450 74"
                    fill="none"
                    stroke="#0C0908"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />

                  {/* Avenue label */}
                  <text
                    x="28"
                    y="102"
                    fill="rgba(243,236,226,0.55)"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    transform="rotate(-5 28 102)"
                  >
                    AV. FREI CIRILO · MESSEJANA
                  </text>

                  {/* Location Marker Pin */}
                  <g transform="translate(245, 93)">
                    <motion.circle
                      cx="0"
                      cy="0"
                      r="20"
                      fill="rgba(212,149,72,0.18)"
                      animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0.15, 0.55] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <circle cx="0" cy="0" r="8" fill="#D49548" />
                    <circle cx="0" cy="0" r="3" fill="#0C0908" />
                  </g>

                  {/* Callout label */}
                  <g transform="translate(264, 52)">
                    <rect
                      x="0"
                      y="0"
                      width="156"
                      height="32"
                      rx="4"
                      fill="#16110E"
                      stroke="rgba(212,149,72,0.45)"
                      strokeWidth="1"
                    />
                    <text
                      x="10"
                      y="14"
                      fill="#F3ECE2"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Sávio Barbearia · Lj 05
                    </text>
                    <text
                      x="10"
                      y="25"
                      fill="#D49548"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Plus Code: 5GJ3+96
                    </text>
                  </g>
                </svg>
              </div>

              {/* Action row for Google Maps & Copy Address */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BARBERSHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F3ECE2] px-4 py-2.5 text-xs font-semibold text-[#0C0908] transition-colors hover:bg-[#D49548] whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Traçar Rota no Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#F3ECE2]/15 px-4 py-2.5 text-xs font-medium text-[#F3ECE2]/85 transition-colors hover:border-[#D49548] hover:text-[#D49548] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D49548]" aria-hidden="true" />
                      <span>Endereço copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Structured contact details list */}
            <div className="mt-8 divide-y divide-[#F3ECE2]/10 border-t border-[#F3ECE2]/10 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <span className="inline-flex items-center gap-2 text-[#F3ECE2]/60">
                  <Clock className="h-4 w-4 text-[#D49548]" aria-hidden="true" />
                  <span>Horário</span>
                </span>
                <span className="font-mono text-xs tabular-nums text-[#F3ECE2]">
                  Aberto · Fecha às {BARBERSHOP_INFO.closingTime}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <span className="inline-flex items-center gap-2 text-[#F3ECE2]/60">
                  <Phone className="h-4 w-4 text-[#D49548]" aria-hidden="true" />
                  <span>Telefone &amp; WhatsApp</span>
                </span>
                <a
                  href={BARBERSHOP_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tabular-nums text-[#F3ECE2] transition-colors hover:text-[#D49548]"
                >
                  {BARBERSHOP_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <span className="inline-flex items-center gap-2 text-[#F3ECE2]/60">
                  <Instagram className="h-4 w-4 text-[#D49548]" aria-hidden="true" />
                  <span>Instagram</span>
                </span>
                <a
                  href={BARBERSHOP_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#F3ECE2] transition-colors hover:text-[#D49548]"
                >
                  {BARBERSHOP_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
