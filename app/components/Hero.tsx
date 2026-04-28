import Image from "next/image";
import { WaIcon } from "./Navbar";
import { WA_LINK, WA_LABEL } from "../lib/constants";

const stats = [
  { n: "2",    l: "ترخيص معتمد" },
  { n: "MT5 + cTrader", l: "منصتا التداول" },
  { n: "+9",  l: "وسيلة إيداع وسحب" },
  { n: "24/7", l: "دعم متواصل" },
];

export default function Hero() {
  return (
    <section
      className="pt-16"
      style={{ background: "linear-gradient(180deg, #1a0808 0%, #111111 60%)" }}
    >
      <div className="max-w-5xl mx-auto px-5 py-20 flex flex-col items-center text-center">

        {/* Logo mark */}
        <div className="mb-8">
          <Image
            src="/logo-v-white.png"
            alt="Fiper"
            width={1500}
            height={1800}
            priority
            style={{ height: "90px", width: "auto" }}
          />
        </div>

        {/* Tag */}
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-white/60 uppercase mb-6 border border-white/10 px-4 py-2 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-wa" />
          وسيط مالي مرخص · تابع لمجموعة الدار القطرية
        </div>

        {/* Headline — brand slogan */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5 max-w-2xl">
          صُنعت من متداولين{" "}
          <span style={{ color: "#E63939" }}>للمتداولين</span>
        </h1>

        {/* Sub */}
        <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl mb-10">
          Fiper وسيط مالي مرخص من FSC، يوفر بيئة تداول شفافة عبر منصتي
          MT5 وcTrader، مع أدوات تحليل متقدمة ودعم متخصص على مدار الساعة.
        </p>

        {/* CTA */}
        <div className="relative mb-14">
          <span className="absolute inset-0 rounded-2xl bg-wa pulse-ring pointer-events-none" />
          <span className="absolute inset-0 rounded-2xl bg-wa pulse-ring-2 pointer-events-none" />
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center gap-3 bg-wa hover:bg-wa-hover text-white font-black text-lg px-10 py-4 rounded-2xl transition-colors"
          >
            <WaIcon size={22} />
            {WA_LABEL}
          </a>
        </div>

        {/* Stats — factual platform attributes only */}
        <div className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={i}
              className="py-5 text-center border-l border-white/10 last:border-l-0 first:border-l-0"
            >
              <div className="text-2xl sm:text-3xl font-black" style={{ color: "#E63939" }}>
                {s.n}
              </div>
              <div className="text-xs sm:text-sm text-white/50 mt-1">{s.l}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
