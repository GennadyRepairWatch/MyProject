import { Phone } from "lucide-react";

// Плавающая кнопка «Позвонить» — видна только на телефонах.
const CallButton = () => (
  <a
    href="tel:+380970754094"
    aria-label="Позвонить мастеру"
    className="md:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl shadow-black/50 text-sm font-bold uppercase tracking-wider"
  >
    <Phone size={18} />
    Позвонить
  </a>
);

export default CallButton;
