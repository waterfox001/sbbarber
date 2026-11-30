import { BARBERSHOP_INFO } from '../data/barbershop';

export function Footer() {
  return (
    <footer className="bg-[#0C0908] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F3ECE2]/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-[#F3ECE2]">
              {BARBERSHOP_INFO.fullTitle}
            </p>
            <p className="mt-1.5 text-xs text-[#F3ECE2]/60">
              {BARBERSHOP_INFO.address} · {BARBERSHOP_INFO.inclusiveNote}
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#F3ECE2]/70"
          >
            <a
              href="#servicos"
              className="transition-colors hover:text-[#D49548]"
            >
              Serviços
            </a>
            <a
              href="#assinatura"
              className="transition-colors hover:text-[#D49548]"
            >
              Assinatura
            </a>
            <a
              href="#avaliacoes"
              className="transition-colors hover:text-[#D49548]"
            >
              Avaliações
            </a>
            <a
              href={BARBERSHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#D49548]"
            >
              Instagram
            </a>
            <a
              href={BARBERSHOP_INFO.cashbarberUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#D49548]"
            >
              CashBarber
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#F3ECE2]/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BARBERSHOP_INFO.brandName} · Messejana,
            Fortaleza - CE
          </p>
          <p className="font-mono tabular-nums">
            Plus Code {BARBERSHOP_INFO.plusCode} · {BARBERSHOP_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
