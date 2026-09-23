"use client";

import {
  Code2,
  Gauge,
  Layout,
  Plug,
  Smartphone,
  TabletSmartphone,
  Wrench,
  Cloud,
  Apple,
} from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

const icons = [
  Smartphone,
  TabletSmartphone,
  Apple,
  Code2,
  Cloud,
  Plug,
  Gauge,
  Layout,
  Wrench,
];

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="How I can help your mobile product"
            description="From greenfield React Native apps to integrations, UI, performance, and maintenance."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={service.title} delay={(i % 3) * 60}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="surface-card h-full p-6 hover:shadow-[0_0_40px_rgba(56,189,248,0.12)]"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
