// Testimonials focus on platform experience — no profit claims.
const items = [
  {
    name: "م. السعيد",
    role: "مستخدم · السعودية",
    text: "أداة AutoChartist وفّرت عليّ وقتاً كبيراً في رصد نماذج السوق. الدعم العربي المتاح 24/7 يرد بوضوح ودون تأخير.",
  },
  {
    name: "ف. الزهراء",
    role: "مستخدمة · الإمارات",
    text: "ما يُميّز Fiper هو وضوح المعلومات وشفافية سجلات المتداولين قبل نسخ أي صفقة. تجربة محترمة ومنظّمة.",
  },
  {
    name: "أ. العلي",
    role: "مستخدم · مصر",
    text: "انتقلت إلى cTrader بعد توصية الفريق — الأداء أسرع وواجهة التداول أوضح. الدعم الفني كان متجاوباً في كل مرحلة.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-3">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#C32828">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-surface py-20 px-5">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-brand uppercase mb-3">آراء المستخدمين</p>
          <h2 className="text-3xl sm:text-4xl font-black text-ink mb-4">
            تجارب حقيقية مع المنصة
          </h2>
          <p className="text-muted text-base max-w-md mx-auto">
            ما يقوله المستخدمون عن أدوات Fiper وتجربة الدعم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((t) => (
            <div key={t.name} className="bg-white rounded-xl p-6 border border-border">
              <Stars />
              <p className="text-sm text-muted leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ background: "linear-gradient(135deg,#951212,#C32828)" }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
