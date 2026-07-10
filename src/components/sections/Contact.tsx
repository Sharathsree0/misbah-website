'use client';

import { MapPin, Mail, Phone, Clock, ArrowRight } from 'lucide-react';


const FONT_DISPLAY = "'Fraunces', 'Iowan Old Style', Georgia, serif";
const FONT_BODY = "'IBM Plex Sans', 'Inter', sans-serif";
const FONT_MONO = "'IBM Plex Mono', 'SF Mono', monospace";

const C = {
  paper: '#F6F1E4',
  paperDeep: '#EFE7D3',
  ink: '#1C2530',
  inkSoft: '#4A5568',
  brass: '#9C7A32',
  stamp: '#7A2E22',
  line: '#DCD1B4',
};

const DETAILS = [
  { icon: MapPin, label: 'Address', value: 'Business Bay, Office 402, Dubai, UAE' },
  { icon: Mail, label: 'Email', value: 'sales@misbahtrading.com' },
  { icon: Phone, label: 'Phone', value: '+971 4 XXX XXXX' }, // placeholder — swap in your real line
];

export default function Contact() {
  return (
    <section
      style={{ backgroundColor: C.paper }}
      className="relative overflow-hidden lg:flex lg:h-screen lg:min-h-screen"
    >
      {/* faint route-line texture, matches About */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        <path
          d="M0,140 C220,220 300,80 500,160 C680,230 780,120 960,190 C1060,225 1120,170 1200,190"
          fill="none"
          stroke={C.brass}
          strokeWidth="2"
        />
      </svg>

      {/* LEFT — heading, details, hours: enough weight to fill the height on its own */}
      <div
        className="relative flex flex-col justify-center py-20 lg:h-screen lg:w-1/2 lg:py-0"
        style={{ paddingLeft: 'clamp(1.5rem, 6vw, 6rem)', paddingRight: 'clamp(1.5rem, 5vw, 4rem)' }}
      >
        <span
          className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em]"
          style={{ fontFamily: FONT_MONO, color: C.brass }}
        >
          <span className="h-px w-8" style={{ backgroundColor: C.brass }} />
          Contact Us
        </span>

        <h2
          className="mb-6 text-4xl leading-[1.15] sm:text-5xl lg:text-[3.4rem]"
          style={{ fontFamily: FONT_DISPLAY, color: C.ink }}
        >
          Get in <span style={{ color: C.stamp }}>touch.</span>
        </h2>

        <p
          className="mb-12 max-w-md text-base leading-relaxed sm:text-[17px]"
          style={{ fontFamily: FONT_BODY, color: C.inkSoft }}
        >
          Interested in becoming a distributor or have a question about our
          premium brands? Our team is ready to assist you.
        </p>

        <div className="max-w-md divide-y border-t" style={{ borderColor: C.line }}>
          {DETAILS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-5 py-5" style={{ borderColor: C.line }}>
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center border"
                style={{ borderColor: C.brass, color: C.brass }}
              >
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <div>
                <p
                  className="text-[10px] font-medium uppercase tracking-widest"
                  style={{ fontFamily: FONT_MONO, color: C.brass }}
                >
                  {label}
                </p>
                <p className="mt-0.5" style={{ fontFamily: FONT_BODY, color: C.ink }}>
                  {value}
                </p>
              </div>
            </div>
          ))}

          <div className="flex items-center gap-5 py-5" style={{ borderColor: C.line }}>
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center border"
              style={{ borderColor: C.brass, color: C.brass }}
            >
              <Clock size={18} strokeWidth={1.75} />
            </span>
            <div>
              <p
                className="text-[10px] font-medium uppercase tracking-widest"
                style={{ fontFamily: FONT_MONO, color: C.brass }}
              >
                Office Hours
              </p>
              <p className="mt-0.5" style={{ fontFamily: FONT_BODY, color: C.ink }}>
                Mon – Fri, 9:00 – 18:00 (GST)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — full-height image with the form floated on it as a document card */}
      <div className="relative h-[70vh] w-full overflow-hidden lg:h-screen lg:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80"
          alt="Misbah office, Business Bay, Dubai"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(28,37,48,0.75), rgba(28,37,48,0.25) 55%, rgba(28,37,48,0.1) 100%)',
          }}
        />

        {/* Form — floating document card, anchored to the bottom of the image */}
        <form
          className="absolute inset-x-6 bottom-6 border p-7 sm:inset-x-10 sm:bottom-10 sm:p-9 lg:inset-x-12 lg:bottom-12"
          style={{ backgroundColor: 'rgba(239,231,211,0.97)', borderColor: C.line }}
          onSubmit={(e) => e.preventDefault()}
        >
          <p
            className="mb-6 text-[11px] font-medium uppercase tracking-[0.25em]"
            style={{ fontFamily: FONT_MONO, color: C.brass }}
          >
            Send an Inquiry
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="name" name="name" label="Name" placeholder="Your name" />
            <Field id="email" name="email" type="email" label="Email" placeholder="you@company.com" />
          </div>

          <Field
            id="message"
            name="message"
            label="Message"
            placeholder="Tell us what you're looking for"
            textarea
            className="mt-5"
          />

          <button
            type="submit"
            className="mt-7 flex w-full items-center justify-center gap-2 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors"
            style={{ backgroundColor: C.ink, fontFamily: FONT_BODY }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.stamp)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.ink)}
          >
            Send Message <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}


function Field({
  id,
  name,
  label,
  placeholder,
  type = 'text',
  textarea = false,
  className = '',
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  className?: string;
}) {
  const sharedStyle: React.CSSProperties = {
    fontFamily: FONT_BODY,
    color: C.ink,
    borderColor: C.line,
    backgroundColor: 'transparent',
  };

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[10px] font-medium uppercase tracking-widest"
        style={{ fontFamily: FONT_MONO, color: C.brass }}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          rows={3}
          required
          className="w-full resize-none border-0 border-b bg-transparent px-0 py-2 outline-none transition-colors placeholder:text-gray-400 focus:border-[#7A2E22]"
          style={sharedStyle}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          required
          className="w-full border-0 border-b bg-transparent px-0 py-2 outline-none transition-colors placeholder:text-gray-400 focus:border-[#7A2E22]"
          style={sharedStyle}
        />
      )}
    </div>
  );
}