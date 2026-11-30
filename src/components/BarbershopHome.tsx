"use client";

import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { BookingAndLocation } from "./BookingAndLocation";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { ReviewsSection } from "./ReviewsSection";
import { ServicesSection } from "./ServicesSection";
import { SubscriptionSection } from "./SubscriptionSection";

export function BarbershopHome() {
  const [preselectedService, setPreselectedService] = useState("Corte + Barba");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const scrollToBooking = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    const target = document.getElementById("agendar");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0C0908] text-[#F3ECE2]">
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "left" }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[#D49548]"
        />

        <Navbar onBookClick={() => scrollToBooking()} />

        <main>
          <Hero onBookClick={() => scrollToBooking()} />

          <ServicesSection
            onSelectService={(bookingLabel) => scrollToBooking(bookingLabel)}
          />

          <SubscriptionSection
            onSelectSubscription={(planName) => scrollToBooking(planName)}
          />

          <ReviewsSection />

          <BookingAndLocation preselectedService={preselectedService} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
