"use client";

import { ExternalLink, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  BARBERSHOP_INFO,
  GOOGLE_SUMMARY_QUOTES,
  REAL_REVIEWS,
  REVIEW_TOPICS,
} from '../data/barbershop';

type TopicFilter = (typeof REVIEW_TOPICS)[number]['id'];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ReviewsSection() {
  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>('all');

  const filteredReviews = useMemo(() => {
    if (selectedTopic === 'all') {
      return REAL_REVIEWS;
    }
    return REAL_REVIEWS.filter((review) =>
      review.topics.includes(selectedTopic),
    );
  }, [selectedTopic]);

  return (
    <section
      id="avaliacoes"
      className="border-b border-[#F3ECE2]/10 bg-[#0C0908] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top split: Rating proof + Google summary quotes */}
        <div className="grid grid-cols-1 items-start gap-10 border-b border-[#F3ECE2]/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#D49548]">
              Prova Social · Google Maps
            </p>
            <div className="mt-3 flex items-baseline gap-4">
              <span className="font-display text-6xl font-bold tabular-nums text-[#F3ECE2] sm:text-7xl">
                {BARBERSHOP_INFO.rating}
              </span>
              <div>
                <div className="flex items-center gap-1 text-[#D49548]">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-[#D49548] text-[#D49548]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-sm tabular-nums text-[#F3ECE2]/75">
                  Baseado em {BARBERSHOP_INFO.reviewCount} avaliações reais
                </p>
              </div>
            </div>

            {/* Clean animated rating breakdown bars */}
            <div className="mt-6 space-y-2">
              {[
                { stars: 5, width: '98%' },
                { stars: 4, width: '2%' },
                { stars: 3, width: '0%' },
                { stars: 2, width: '0%' },
                { stars: 1, width: '0%' },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-3 font-mono tabular-nums text-[#F3ECE2]/60">
                    {row.stars}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F3ECE2]/10">
                    <div
                      style={{ width: row.width }}
                      className="h-full rounded-full bg-[#D49548]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <a
              href={BARBERSHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#D49548] transition-colors hover:text-[#F3ECE2]"
            >
              <span>Ver todas as 495 avaliações no Google</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Resumo de avaliações do Google */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#F3ECE2]/55">
              Destaques citados pelos clientes
            </p>
            <div className="mt-4 divide-y divide-[#F3ECE2]/10 rounded-xl border border-[#F3ECE2]/10 bg-[#130E0C]">
              {GOOGLE_SUMMARY_QUOTES.map((quote) => (
                <div key={quote} className="flex items-start gap-4 p-5">
                  <Quote
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D49548]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[#F3ECE2]/85 sm:text-base">
                    “{quote}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Topic Filter Bar matching Google Maps counts */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#F3ECE2]">
            Depoimentos recentes
          </h3>
          <div
            role="group"
            aria-label="Filtrar avaliações por tema"
            className="flex flex-wrap items-center gap-2"
          >
            {REVIEW_TOPICS.map((topic) => {
              const active = selectedTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D49548] ${
                    active
                      ? 'border-[#D49548] bg-[#D49548] text-[#0C0908]'
                      : 'border-[#F3ECE2]/15 bg-[#140F0D] text-[#F3ECE2]/75 hover:border-[#F3ECE2]/35 hover:text-[#F3ECE2]'
                  }`}
                >
                  {topic.label} · {topic.count}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real attributed reviews grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {filteredReviews.map((review) => (
              <motion.article
                layout
                key={review.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="flex flex-col justify-between rounded-xl border border-[#F3ECE2]/12 bg-[#140F0D] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#D49548]">
                      {[0, 1, 2, 3, 4].map((index) => (
                        <Star
                          key={index}
                          className="h-3.5 w-3.5 fill-[#D49548] text-[#D49548]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#F3ECE2]/50">
                      {review.timeAgo}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#F3ECE2]/85">
                    “{review.text}”
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F3ECE2]/10 pt-4">
                  <p className="text-sm font-semibold text-[#F3ECE2]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#F3ECE2]/55">
                    {review.meta}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
