"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { classNames } from "@/lib/utils";

const slides = [
  {
    title: "Her Day, Her Mukut",
    subtitle: "Handcrafted crowns for the Bengali bride — tradition in every detail.",
    cta: "Shop Mukut",
    href: "/collections/mukut",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&h=700&fit=crop&auto=format&q=80",
  },
  {
    title: "Vivaah Essentials",
    subtitle: "Topor, Gachkouto, Punya Kulo & more — everything for your wedding.",
    cta: "Explore Collection",
    href: "/collections/vivaah-essentials",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&h=700&fit=crop&auto=format&q=80",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[420px] md:h-[560px] overflow-hidden" aria-label="Featured collections">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={classNames(
            "absolute inset-0 transition-opacity duration-1000",
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
          aria-hidden={i !== current}
        >
          <Image src={slide.image} alt="" fill priority={i === 0} className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A2E]/80 via-[#1A1A2E]/40 to-transparent" />
          <div className="relative h-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <p className="text-[#D4A574] font-medium tracking-widest uppercase text-sm mb-3">॥ সম্প্রদান ॥</p>
            <h1 className="text-4xl md:text-6xl font-bold text-white max-w-xl leading-tight">{slide.title}</h1>
            <p className="text-white/90 mt-4 max-w-md text-lg">{slide.subtitle}</p>
            <div className="mt-8">
              <Link href={slide.href} className="btn-primary">{slide.cta}</Link>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={classNames(
              "w-3 h-3 rounded-full transition-all",
              i === current ? "bg-[#D4A574] w-8" : "bg-white/50 hover:bg-white"
            )}
          />
        ))}
      </div>
    </section>
  );
}
