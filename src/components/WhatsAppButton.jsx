import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/siteData';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 py-3.5 pl-4 pr-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/40 transition-all duration-300 hover:bg-emerald-600 hover:shadow-xl hover:shadow-emerald-500/50 sm:pl-4 sm:pr-5"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/30" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
