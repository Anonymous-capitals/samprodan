"use client";

import { useState } from "react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/types";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // ponytail: no backend — booking enquiries go straight to WhatsApp
    const text = `Namaskar Sampradan! Booking enquiry:\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <form onSubmit={submit} className="card p-8 space-y-5" aria-label="Booking enquiry form">
      <h2 className="text-xl font-semibold text-[#2A1518]">Send a Booking Enquiry</h2>
      <Input label="Your Name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Enter your name" />
      <Input label="Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="Your phone number" />
      <Textarea
        label="What are you looking for?"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        placeholder="e.g. Bridal mukut + groom's topor for a wedding on 12th December..."
      />
      <Button type="submit" variant="whatsapp" size="lg" className="w-full">
        Send via WhatsApp
      </Button>
      <p className="text-xs text-gray-400 text-center">Your enquiry opens in WhatsApp — no account needed.</p>
    </form>
  );
}