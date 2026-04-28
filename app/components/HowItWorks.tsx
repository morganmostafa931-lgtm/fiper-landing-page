import { WaIcon } from "./Navbar";
import { WA_LINK, WA_LABEL } from "../lib/constants";

const steps = [
  {
    n: "01",
    title: "تواصل معنا عبر واتساب",
    body: "تواصل معنا عبر واتساب أو لايف شات أو تليغرام. سيشرح لك فريقنا آلية المنصة ويجيب على استفساراتك بدون أي ضغط أو التزام.",
  },
  {
    n: "02",
    title: "افتح حسابك",
    body: "أكمل تسجيل حسابك وأودع بالطريقة التي تناسبك: بطاقة بنكية، تحويل، عملات مشفرة، أو أيٍّ من الوسائل الإلكترونية المتاحة.",
  },
  {
    n: "03",
    title: "ابدأ التداول",
    body: "اختر منصتك — MT5 أو cTrader — وتعرّف على أدوات AutoChartist وCentral Trading ونسخ الصفقات وبطاقة Fiper.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-white py-20 px-5">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest text-brand uppercase mb-3">خطوات البدء</p>
          <h2 className="text-3xl sm:text-4xl font-black text-ink mb-4">
            كيف تبدأ مع Fiper
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            ثلاث خطوات واضحة للانطلاق بالطريقة الصحيحة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {steps.map((s, i) => (
            <div key={s.n} className="flex flex-col items-center text-center relative">
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-7 right-[-50%] w-full h-px"
                  style={{
                    background: "linear-gradient(90deg, #C32828 0%, #E5E5E5 100%)",
                  }}
                />
              )}
              <div
                className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-lg mb-5 shadow-md"
                style={{ background: "linear-gradient(135deg,#951212,#C32828)" }}
              >
                {s.n}
              </div>
              <h3 className="text-lg font-bold text-ink mb-2">{s.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-wa hover:bg-wa-hover text-white font-bold px-8 py-3.5 rounded-full transition-colors"
          >
            <WaIcon size={18} />
            {WA_LABEL}
          </a>
        </div>

      </div>
    </section>
  );
}
