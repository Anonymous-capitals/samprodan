import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { COMPANY_INFO } from "@/types";

export const metadata: Metadata = {
  title: "Contact & Book",
  description: "Call or WhatsApp Sampradan to book handcrafted Bengali wedding essentials. Located in Kalna, Purba Bardhaman, West Bengal.",
};

export default function ContactPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2A1518]">Book Your Wedding Essentials</h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Call or message us — we&apos;ll help you pick and book the perfect mukut, topor, and wedding items for your big day.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <a href={`tel:+91${COMPANY_INFO.phone}`} className="card p-6 flex items-center gap-4 hover:border-[#C9A227]/40 block transition-all">
            <span className="w-12 h-12 rounded-xl bg-[#F7EDE8] flex items-center justify-center text-[#8C6A1F] text-xl" aria-hidden>📞</span>
            <div>
              <p className="text-sm text-gray-500">Call / WhatsApp</p>
              <p className="font-semibold text-[#2A1518] text-lg">+91 {COMPANY_INFO.phone}</p>
            </div>
          </a>

          <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="card p-6 flex items-center gap-4 hover:border-[#25D366]/40 block transition-all">
            <span className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-xl" aria-hidden>💬</span>
            <div>
              <p className="text-sm text-gray-500">Fastest reply</p>
              <p className="font-semibold text-[#2A1518] text-lg">Chat on WhatsApp</p>
            </div>
          </a>

          <div className="card p-6 flex items-start gap-4">
            <span className="w-12 h-12 rounded-xl bg-[#F7EDE8] flex items-center justify-center text-xl" aria-hidden>📍</span>
            <div>
              <p className="text-sm text-gray-500">Visit our store</p>
              <p className="font-semibold text-[#2A1518]">{COMPANY_INFO.location}</p>
              <p className="text-sm text-gray-500 mt-1">{COMPANY_INFO.address}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <a href={COMPANY_INFO.facebook} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 !py-3">Facebook</a>
            <a href={COMPANY_INFO.instagram} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 !py-3">Instagram</a>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
