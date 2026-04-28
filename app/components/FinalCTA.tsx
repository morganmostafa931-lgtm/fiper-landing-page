import { WaIcon } from "./Navbar";
import { WA_LINK, WA_LABEL } from "../lib/constants";

export default function FinalCTA() {
  return (
    <section
      className="py-20 px-5"
      style={{ background: "linear-gradient(135deg,#6B0D0D 0%,#C32828 60%,#E63939 100%)" }}
    >
      <div className="max-w-2xl mx-auto text-center">

        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
          هل لديك أسئلة حول Fiper أو خدماتها؟
        </h2>
        <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed">
          فريقنا من المستشارين الماليين متاح على مدار الساعة عبر واتساب ولايف شات وتليغرام.
          إجابات واضحة وصادقة — بدون ضغط أو التزام.
        </p>

        <div className="flex justify-center">
          <div className="relative">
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
        </div>

        <p className="text-white/55 text-sm mt-6">
          استشارة مجانية · بدون التزام · إجابات واضحة
        </p>

      </div>
    </section>
  );
}
