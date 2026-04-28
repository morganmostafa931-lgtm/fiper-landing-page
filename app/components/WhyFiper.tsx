const pillars = [
  {
    icon: "🛡️",
    title: "ترخيصان معتمدان",
    body: "Fiper FX منظمة من لجنة الخدمات المالية (FSC) برقم 23201759GB، وFiper Markets LLC مسجلة في TFIZ برقم TFZ/201223/01.",
  },
  {
    icon: "🖥️",
    title: "منصتا MT5 وcTrader",
    body: "وصول إلى MetaTrader 5 وcTrader، من أكثر منصات التداول العالمية موثوقية، متاحتان على الحاسوب والجوال.",
  },
  {
    icon: "📊",
    title: "AutoChartist وCentral Trading",
    body: "الجمع بين AutoChartist للتنبؤ بنماذج السوق، وCentral Trading للتحليل الفني والأساسي — بشكل مدمج داخل المنصة.",
  },
  {
    icon: "🔄",
    title: "نسخ الصفقات المباشر",
    body: "نسخ صفقات مباشر بين المتداولين دون وسيط ثالث، مع الاطلاع الكامل على سجلات الأداء التاريخية قبل أي قرار.",
  },
  {
    icon: "💳",
    title: "بطاقة Fiper",
    body: "منتج مالي مدمج يتيح إدارة الأرباح والسحب بسهولة، دون الحاجة إلى إجراءات تحويل بنكي معقدة.",
  },
  {
    icon: "💬",
    title: "دعم متعدد القنوات",
    body: "دعم 24/7 عبر واتساب ولايف شات وتليغرام وبريد إلكتروني. فريق خبراء ماليين لتقديم الإرشاد في الوقت المناسب.",
  },
];

export default function WhyFiper() {
  return (
    <section className="bg-white py-20 px-5">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-widest text-brand uppercase mb-3">ما تحصل عليه</p>
          <h2 className="text-3xl sm:text-4xl font-black text-ink mb-4">
            منصة مبنية على الشفافية
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-lg mx-auto leading-relaxed">
            وسيط مالي تابع لمجموعة الدار القطرية — مرخص، شفاف، ومصمم خصيصاً لخدمة المتداول العربي.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="border border-border rounded-xl p-6 hover:border-brand hover:shadow-sm transition-all duration-200"
            >
              <div className="text-3xl mb-4">{p.icon}</div>
              <h3 className="text-lg font-bold text-ink mb-2">{p.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* External ratings strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-border">
          <span className="text-xs text-muted">تقييمات خارجية مستقلة:</span>
          {[
            "WikiFX: أفضل من 71% من وسطاء العالم",
            "TrustPilot: تقييم مثبت ومراجَع",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-ink/70">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C32828" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
