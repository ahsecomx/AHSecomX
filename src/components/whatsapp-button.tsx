"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/923017029453"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AHSecomX on WhatsApp"
    >
      <MessageCircle size={23} aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
