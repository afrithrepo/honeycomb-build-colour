import { MessageCircle } from "lucide-react";
import { whatsappLink, type whatsappMessages } from "@/config/site";

export function WhatsAppButton({ kind, className, label = "WhatsApp" }: { kind: keyof typeof whatsappMessages; className: string; label?: string }) {
  return (
    <a href={whatsappLink(kind)} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 ${className}`}>
      <MessageCircle className="h-4 w-4" /> {label}
    </a>
  );
}
