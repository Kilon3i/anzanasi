"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { MessageCircle, Phone, X, Headset } from "lucide-react"
import { CONTACT_PHONE, getWhatsAppUrl } from "@/lib/contact"

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  if (pathname === "/demos/pos" || pathname === "/demos/dashboard") return null

  const whatsappUrl = getWhatsAppUrl("Hello Anzanasi, I'd like to discuss a project.")
  const phoneUrl = `tel:${CONTACT_PHONE}`

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 select-none">
      {/* Expanded Action Options */}
      <div
        className={`flex flex-col items-end gap-3 transition-all duration-300 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Direct Phone Call Option */}
        <a
          href={phoneUrl}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Call Anzanasi directly"
        >
          <span className="bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg border border-gray-100 transition-transform duration-200 group-hover:scale-105">
            Call Us
          </span>
          <div className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg transition-transform duration-200 group-hover:scale-110 active:scale-95">
            <Phone className="w-5 h-5 fill-current" />
          </div>
        </a>

        {/* WhatsApp Chat Option */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Chat with Anzanasi on WhatsApp"
        >
          <span className="bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg border border-gray-100 transition-transform duration-200 group-hover:scale-105">
            WhatsApp
          </span>
          <div className="flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full shadow-lg transition-transform duration-200 group-hover:scale-110 active:scale-95">
            <MessageCircle className="w-6 h-6 fill-current" />
          </div>
        </a>
      </div>

      {/* Main Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-300 active:scale-95 focus:outline-none ${
          isOpen
            ? "bg-gray-900 text-white rotate-90"
            : "bg-[#25D366] text-white hover:bg-[#128C7E] hover:scale-105"
        }`}
        aria-expanded={isOpen}
        aria-label="Contact options"
      >
        {isOpen ? (
          <X className="w-7 h-7 transition-transform duration-200" />
        ) : (
          <>
            <Headset className="w-7 h-7" />
            {/* Notification pulse badge */}
            <span className="absolute top-0 right-0 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500 border-2 border-white"></span>
            </span>
          </>
        )}
      </button>
    </div>
  )
}
