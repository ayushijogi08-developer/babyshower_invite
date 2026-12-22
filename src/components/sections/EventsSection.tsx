import { CalendarPlus, Cake, Clock, Flower2, Gamepad2, Gift, MapPin, MessageCircleHeart, Shirt, Utensils } from 'lucide-react';
import { gsap } from 'gsap';
import { useLayoutEffect, useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import type { CalendarInfo, EventIcon } from '../../data/invite';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ASSET } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

const ICONS: Record<EventIcon, typeof Flower2> = {
  welcome: Flower2,
  godh: Gift,
  games: Gamepad2,
  cake: Cake,
  dinner: Utensils,
};

const TONES = ['bg-blush', 'bg-sky', 'bg-mint', 'bg-butter', 'bg-lilac'];

const toICS = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');

function downloadIcs(c: CalendarInfo): void {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Baby Shower Invite//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@babyshower-invite`,
    `DTSTAMP:${toICS(new Date().toISOString())}`,
    `DTSTART:${toICS(c.start)}`,
    `DTEND:${toICS(c.end)}`,
    `SUMMARY:${esc(c.title)}`,
    `DESCRIPTION:${esc(c.details)}`,
    `LOCATION:${esc(c.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'baby-shower.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function googleUrl(c: CalendarInfo): string {
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: c.title,
    dates: `${toICS(c.start)}/${toICS(c.end)}`,
    details: c.details,
    location: c.location,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export default function EventsSection() {
  const { t } = useInvite();
  const e = t.events;
  const ref = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLSpanElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  useScrollReveal(ref);

  useLayoutEffect(() => {
    const rail = railRef.current;
    const list = listRef.current;
    if (!rail || !list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const tween = gsap.fromTo(
      rail,
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 75%', end: 'bottom 70%', scrub: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const whatsapp = `https://wa.me/${t.rsvp.phone}?text=${encodeURIComponent(t.rsvp.message)}`;

  return (
    <div ref={ref}>
      <section className="section wash-mint">
      <Art src={ASSET.bgEvents} className={BG_CLASS} imgClassName={BG_IMG} />

      <div className="relative z-10 w-full max-w-[360px] text-center">
        <div data-reveal className="paper-card px-5 py-6" style={{ visibility: 'hidden' }}>
          <h2 className="gold-text caps font-heading text-xl font-semibold">{e.heading}</h2>
          <GoldDivider className="my-2" />
          <p className="font-body text-lg italic text-mauve">{e.subheading}</p>
        </div>

        <ol ref={listRef} className="relative mt-8 space-y-6 text-left">
          <span
            ref={railRef}
            aria-hidden="true"
            className="absolute bottom-6 left-[27px] top-6 w-px origin-top border-l-2 border-dotted border-gold"
          />
          {e.items.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.id} className="relative flex items-start gap-3">
                <span
                  data-reveal
                  className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-gold ${TONES[i % TONES.length]} text-cocoa shadow-[0_4px_12px_rgba(201,138,146,0.25)]`}
                  style={{ visibility: 'hidden' }}
                >
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div
                  data-reveal-x={i % 2 === 0 ? '1' : '-1'}
                  data-delay="0.12"
                  className="paper-card min-h-[96px] flex-1 px-4 py-3"
                  style={{ visibility: 'hidden' }}
                >
                  <p className="flex items-center gap-1.5 font-heading text-xs font-semibold text-goldDark">
                    <Clock size={13} aria-hidden="true" />
                    {item.time}
                  </p>
                  <h3 className="mt-0.5 font-heading text-base font-semibold leading-snug text-cocoa">{item.title}</h3>
                  <p className="mt-1 text-[1.02rem] leading-snug text-mauve">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>

    <section className="section wash-lilac">
      <Art src={ASSET.bgEvents} className={BG_CLASS} imgClassName={BG_IMG} />
      <div className="relative z-10 w-full max-w-[360px] text-center">

        <div data-reveal className="paper-card px-5 py-7" style={{ visibility: 'hidden' }}>
          <h3 className="gold-text caps font-heading text-lg font-semibold">{e.venueTitle}</h3>
          <p className="mt-2 flex items-center justify-center gap-1.5 font-heading text-base font-semibold text-cocoa">
            <MapPin size={16} className="text-deepRose" aria-hidden="true" />
            {e.venueName}
          </p>
          <p className="mt-1 text-[1.05rem] leading-snug text-mauve">{e.address}</p>

          <GoldDivider className="my-4" />

          <p className="flex items-center justify-center gap-1.5 font-heading text-sm font-semibold text-cocoa">
            <Shirt size={16} className="text-deepRose" aria-hidden="true" />
            {e.dressCodeTitle}
          </p>
          <p className="mt-1 text-[1.05rem] text-mauve">{e.dressCode}</p>
          <ul className="mt-3 flex justify-center gap-4">
            {e.swatches.map((s) => (
              <li key={s.name} className="flex flex-col items-center gap-1">
                <span className="h-9 w-9 rounded-full border border-gold" style={{ backgroundColor: s.color }} />
                <span className="text-xs text-mauve">{s.name}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <a href={e.mapUrl} target="_blank" rel="noopener noreferrer" className="pill-button">
              <MapPin size={16} aria-hidden="true" />
              {e.openMap}
            </a>
            <button type="button" className="pill-button" onClick={() => downloadIcs(e.calendar)}>
              <CalendarPlus size={16} aria-hidden="true" />
              {e.addToCalendar}
            </button>
            <a
              href={googleUrl(e.calendar)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-goldDark underline underline-offset-4"
            >
              {e.googleCalendar}
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="pill-button pill-primary">
              <MessageCircleHeart size={16} aria-hidden="true" />
              {e.rsvp}
            </a>
            <p className="text-base italic text-mauve">{e.rsvpBy}</p>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
