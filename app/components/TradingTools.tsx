const tools = [
  {
    label: "AutoChartist",
    title: "تنبؤ بنماذج السوق",
    desc: "أداة متقدمة للتعرف التلقائي على نماذج الرسوم البيانية وإشارات السوق المحتملة. تساعدك على متابعة تحركات الأسعار بشكل منظّم ومستند إلى بيانات.",
    points: [
      "تحليل تلقائي للنماذج البيانية",
      "تنبيهات فورية عند ظهور إشارات",
      "متاحة على MT5 وcTrader",
    ],
  },
  {
    label: "Central Trading",
    title: "تحليل فني وأساسي",
    desc: "منصة تحليلات متكاملة تقدّم تحليلاً فنياً وأساسياً دقيقاً لأسواق الفوركس، يُعدّه فريق من خبراء ماليين متخصصين.",
    points: [
      "تحليل فني يومي للأسواق",
      "تحليل أساسي للأحداث الاقتصادية",
      "مقدَّم من خبراء ماليين متخصصين",
    ],
  },
  {
    label: "Copy Trading",
    title: "نسخ الصفقات المباشر",
    desc: "نسخ صفقات بين المتداولين بشكل مباشر دون وسيط ثالث. يمكنك مراجعة سجلات الأداء التاريخية الكاملة لكل متداول قبل اتخاذ أي قرار.",
    points: [
      "مباشر بدون وسيط ثالث",
      "سجلات أداء تاريخية قابلة للمراجعة",
      "تحديد نسبة المخاطرة يدوياً",
    ],
  },
];

export default function TradingTools() {
  return (
    <section className="bg-surface py-20 px-5">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-brand uppercase mb-3">أدوات المنصة</p>
          <h2 className="text-3xl sm:text-4xl font-black text-ink mb-4">
            أدوات تحليل احترافية مدمجة
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-lg mx-auto leading-relaxed">
            Fiper تجمع بين أقوى أدوات التحليل العالمية في منصة واحدة — AutoChartist وCentral Trading ونسخ الصفقات المباشر.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tools.map((t) => (
            <div key={t.title} className="bg-white rounded-xl overflow-hidden border border-border">
              <div
                className="h-1"
                style={{ background: "linear-gradient(90deg,#951212,#C32828,#E63939)" }}
              />
              <div className="p-6">
                <span className="text-xs font-bold tracking-widest text-brand uppercase">
                  {t.label}
                </span>
                <h3 className="text-xl font-bold text-ink mt-2 mb-3">{t.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">{t.desc}</p>
                <ul className="space-y-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-ink/70">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#C32828"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
