"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { BadgeCheck } from "lucide-react";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function CustomerReviews() {
  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Testimonials"
          subtitle="Verified notes from shoppers who chose calm, considered living."
          centered
        />
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {testimonials.map((t, index) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.28) }}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                {t.avatar ? (
                  <div className="relative h-11 w-11 overflow-hidden rounded-full bg-muted">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="44px" />
                  </div>
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {initials(t.name)}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                  <BadgeCheck className="h-3 w-3" />
                  Verified Purchase
                </span>
              </div>

              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                &ldquo;{t.text}&rdquo;
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
