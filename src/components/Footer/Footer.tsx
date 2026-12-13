import Link from "next/link";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";

const TelegramIcon = ({ size = 18, color = "currentColor" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 2 11 13" />
    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
  </svg>
);

const ViberIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6.5 2 3 4.8 3 10.5c0 3.3 1.2 5.6 3.5 6.9V21l3.2-2.6c.7.1 1.5.1 2.3.1 5.5 0 9-2.8 9-8S17.5 2 12 2Z" />
    <path d="M9.2 7.5c.4-.3.9-.2 1.1.2l.6 1.2c.2.4.1.8-.2 1.1l-.4.3c.4 1 1.3 1.9 2.3 2.3l.3-.4c.3-.3.7-.4 1.1-.2l1.2.6c.4.2.5.7.2 1.1-.6.8-1.5 1.1-2.4.8-2-.7-3.6-2.3-4.3-4.3-.3-.9 0-1.8.5-2.7Z" />
  </svg>
);

const Footer = () => (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex flex-col mb-6">
              <span className="text-2xl font-serif font-bold tracking-widest text-white uppercase leading-none">ChronoMaster</span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-amber-500 font-semibold">Elite Service</span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-6">
              Профессиональное обслуживание швейцарских часов премиум-класса. Возвращаем точность и блеск вашим любимым механизмам с 2004 года.
            </p>
            <div className="flex space-x-4">
              <Link href="https://www.instagram.com/kharkov_watchrepair" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                <Instagram color="white" size={18} />
              </Link>
              <Link href="https://t.me/GennadiyB1981" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                <TelegramIcon color="white" size={18} />
              </Link>
              <a href="viber://chat?number=%2B380970754094" aria-label="Viber" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all">
                <ViberIcon color="white" size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Навигация</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="/#services" className="hover:text-amber-500">Услуги</Link></li>
              <li><Link href="/portfolio" className="hover:text-amber-500">Портфолио</Link></li>
              <li><Link href="/prices" className="hover:text-amber-500">Прайс-лист</Link></li>
              <li><Link href="/#contacts" className="hover:text-amber-500">Контакты</Link></li>
            </ul>
          </div>
  
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Контакты</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-500 w-5 h-5 shrink-0" />
                <span>Полтавский Шлях, <br />Харьков, Украина, 31 офисный центр, офис 311</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-amber-500 w-5 h-5 shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+380970754094" className="hover:text-amber-500">+380 (97) 075-40-94</a>
                  <a href="tel:+380957398614" className="hover:text-amber-500">+380 (95) 739-86-14</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="text-amber-500 w-5 h-5 shrink-0" />
                <span>Пн–Пт: 12:00 – 18:00<br />Сб–Вс: выходной</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs gap-4">
          <p>© {new Date().getFullYear()} ChronoMaster Elite. Все права защищены.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-amber-500">Политика конфиденциальности</Link>
            <Link href="/privacy#terms" className="hover:text-amber-500">Условия сервиса</Link>
          </div>
        </div>
      </div>
    </footer>
  );

  export default Footer;   